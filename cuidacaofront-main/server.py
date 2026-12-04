import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import sys
from datetime import datetime, timedelta, timezone
from email.parser import BytesParser
from email.policy import default
from getpass import getpass
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

import database
from database import (
    DATABASE_PATH,
    database_connection,
    initialize_database,
    list_locations,
)


ROOT = Path(__file__).resolve().parent
UPLOAD_ROOT = Path(os.environ.get("CUIDACAO_UPLOAD_DIR", ROOT / "data" / "uploads"))
SESSION_TTL = timedelta(hours=12)
MAX_JSON_BODY = 64 * 1024
MAX_REPORT_BODY = 5 * 1024 * 1024 + 128 * 1024
MAX_PHOTO_SIZE = 5 * 1024 * 1024
REPORT_STATUSES = {
    "recebida": "Recebida",
    "em_analise": "Em análise",
    "encaminhada": "Encaminhada à equipe responsável",
    "em_atendimento": "Em atendimento",
    "concluida": "Concluída",
}
INCIDENT_TYPES = {
    "ambiental": {
        "Descarte irregular de resíduos sólidos ou entulho",
        "Queimada urbana ou foco de incêndio em vegetação",
        "Lançamento de efluentes em rios, canais ou praias",
        "Supressão ou poda predatória de vegetação nativa",
    },
    "animal": {
        "Abandono de animal em via pública ou imóvel desocupado",
        "Maus-tratos físicos ou privação de água e alimento",
        "Animal ferido em via pública necessitando de resgate",
        "Confinamento inadequado ou insalubridade severa",
    },
}
PHOTO_SIGNATURES = {
    "image/jpeg": (b"\xff\xd8\xff", ".jpg"),
    "image/png": (b"\x89PNG\r\n\x1a\n", ".png"),
    "image/webp": (b"RIFF", ".webp"),
}
PUBLIC_FILES = {
    "/",
    "/index.html",
    "/script.js",
    "/style.css",
    "/admin.html",
    "/admin.js",
}


def utc_now():
    return datetime.now(timezone.utc).isoformat(timespec="seconds")


def hash_token(value):
    return hashlib.sha256(value.encode("utf-8")).hexdigest()


def hash_password(password, salt=None):
    salt = salt or secrets.token_bytes(16)
    derived = hashlib.scrypt(
        password.encode("utf-8"),
        salt=salt,
        n=2**14,
        r=8,
        p=1,
        dklen=64,
    )
    return f"scrypt${salt.hex()}${derived.hex()}"


def verify_password(password, encoded):
    try:
        algorithm, salt_hex, digest_hex = encoded.split("$", 2)
        if algorithm != "scrypt":
            return False
        expected = bytes.fromhex(digest_hex)
        actual = hashlib.scrypt(
            password.encode("utf-8"),
            salt=bytes.fromhex(salt_hex),
            n=2**14,
            r=8,
            p=1,
            dklen=len(expected),
        )
    except (ValueError, TypeError):
        return False
    return hmac.compare_digest(actual, expected)


def normalized_email(value):
    return value.strip().casefold()


def valid_email(value):
    return len(value) <= 254 and re.fullmatch(r"[^@\s]+@[^@\s]+\.[^@\s]+", value) is not None


def safe_photo_type(data):
    for content_type, (signature, extension) in PHOTO_SIGNATURES.items():
        if data.startswith(signature):
            if content_type != "image/webp" or (len(data) >= 12 and data[8:12] == b"WEBP"):
                return content_type, extension
    return None, None


class CuidacaoRequestHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "same-origin")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; img-src 'self' data: blob: https:; "
            "style-src 'self' 'unsafe-inline' https://unpkg.com https://fonts.googleapis.com; "
            "script-src 'self' 'unsafe-inline' https://unpkg.com; "
            "font-src 'self' https://fonts.gstatic.com; "
            "connect-src 'self' https://viacep.com.br; "
            "frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
        )
        super().end_headers()

    def send_json(self, status_code, payload, headers=()):
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status_code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        for name, value in headers:
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def error_json(self, status_code, message):
        self.send_json(status_code, {"status": "error", "message": message})

    def read_body(self, limit):
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            self.error_json(400, "Tamanho da requisição inválido.")
            return None
        if length < 0:
            self.error_json(400, "Tamanho da requisição inválido.")
            return None
        if length > limit:
            self.error_json(413, "A requisição excede o limite permitido.")
            return None
        return self.rfile.read(length)

    def read_json(self):
        body = self.read_body(MAX_JSON_BODY)
        if body is None:
            return None
        try:
            payload = json.loads(body.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            self.error_json(400, "O corpo JSON da requisição é inválido.")
            return None
        if not isinstance(payload, dict):
            self.error_json(400, "O corpo da requisição deve ser um objeto JSON.")
            return None
        return payload

    def cookie_value(self, name):
        cookie = SimpleCookie()
        try:
            cookie.load(self.headers.get("Cookie", ""))
        except (ValueError, TypeError):
            return None
        morsel = cookie.get(name)
        return morsel.value if morsel else None

    def secure_cookie(self):
        configured = os.environ.get("COOKIE_SECURE")
        if configured is not None:
            return configured == "1"
        return urlsplit(os.environ.get("PUBLIC_ORIGIN", "")).scheme == "https"

    def cookie_headers(self, session_token, csrf_token, clear=False):
        secure = "; Secure" if self.secure_cookie() else ""
        max_age = "0" if clear else str(int(SESSION_TTL.total_seconds()))
        session_value = "" if clear else session_token
        csrf_value = "" if clear else csrf_token
        return (
            (
                "Set-Cookie",
                f"cuidacao_session={session_value}; Path=/; HttpOnly; SameSite=Strict; Max-Age={max_age}{secure}",
            ),
            (
                "Set-Cookie",
                f"cuidacao_csrf={csrf_value}; Path=/; SameSite=Strict; Max-Age={max_age}{secure}",
            ),
        )

    def require_same_origin(self):
        if self.headers.get("Sec-Fetch-Site", "").lower() == "cross-site":
            self.error_json(403, "Requisição de outra origem não permitida.")
            return False
        origin = self.headers.get("Origin")
        if not origin:
            return True
        public_origin = os.environ.get("PUBLIC_ORIGIN", "").rstrip("/")
        if public_origin:
            expected = public_origin
        else:
            proto = "https" if self.secure_cookie() else "http"
            expected = f"{proto}://{self.headers.get('Host', '')}"
        if origin.rstrip("/") != expected:
            self.error_json(403, "Requisição de outra origem não permitida.")
            return False
        return True

    def current_session(self):
        token = self.cookie_value("cuidacao_session")
        if not token:
            return None
        now = utc_now()
        with database_connection(DATABASE_PATH) as connection:
            row = connection.execute(
                """
                SELECT s.token_hash, s.csrf_hash, s.expires_at,
                       u.id, u.name, u.email, u.neighborhood, u.role
                FROM sessions s JOIN users u ON u.id = s.user_id
                WHERE s.token_hash = ? AND s.expires_at > ?
                """,
                (hash_token(token), now),
            ).fetchone()
            connection.execute("DELETE FROM sessions WHERE expires_at <= ?", (now,))
        return dict(row) if row else None

    def require_session(self, roles=None):
        session = self.current_session()
        if not session:
            self.error_json(401, "Entre na sua conta para continuar.")
            return None
        if roles and session["role"] not in roles:
            self.error_json(403, "Você não tem permissão para esta operação.")
            return None
        return session

    def require_csrf(self, session):
        if not self.require_same_origin():
            return False
        cookie_token = self.cookie_value("cuidacao_csrf")
        header_token = self.headers.get("X-CSRF-Token", "")
        if (
            not cookie_token
            or not header_token
            or not hmac.compare_digest(cookie_token, header_token)
            or not hmac.compare_digest(hash_token(header_token), session["csrf_hash"])
        ):
            self.error_json(403, "Token de segurança inválido. Atualize a página e tente novamente.")
            return False
        return True

    def user_payload(self, session):
        return {
            "id": session["id"],
            "name": session["name"],
            "email": session["email"],
            "neighborhood": session["neighborhood"],
            "role": session["role"],
        }

    def create_session(self, user_id):
        raw_token = secrets.token_urlsafe(32)
        csrf_token = secrets.token_urlsafe(32)
        created_at = utc_now()
        expires_at = (datetime.now(timezone.utc) + SESSION_TTL).isoformat(timespec="seconds")
        with database_connection(DATABASE_PATH) as connection:
            connection.execute(
                "INSERT INTO sessions(token_hash, user_id, csrf_hash, created_at, expires_at) VALUES (?, ?, ?, ?, ?)",
                (hash_token(raw_token), user_id, hash_token(csrf_token), created_at, expires_at),
            )
            user = connection.execute(
                "SELECT id, name, email, neighborhood, role FROM users WHERE id = ?",
                (user_id,),
            ).fetchone()
        return raw_token, csrf_token, dict(user)

    def login_bucket_key(self, email):
        remote = self.client_address[0] if self.client_address else ""
        return hash_token(f"{remote}\0{email}")

    def login_is_limited(self, bucket_key):
        now = utc_now()
        with database_connection(DATABASE_PATH) as connection:
            row = connection.execute(
                "SELECT locked_until FROM login_attempts WHERE bucket_key = ?",
                (bucket_key,),
            ).fetchone()
        return bool(row and row["locked_until"] and row["locked_until"] > now)

    def record_login_failure(self, bucket_key):
        now = datetime.now(timezone.utc)
        now_text = now.isoformat(timespec="seconds")
        with database_connection(DATABASE_PATH) as connection:
            row = connection.execute(
                "SELECT failures, window_started_at FROM login_attempts WHERE bucket_key = ?",
                (bucket_key,),
            ).fetchone()
            if not row or datetime.fromisoformat(row["window_started_at"]) < now - timedelta(minutes=15):
                failures = 1
                window_started_at = now_text
            else:
                failures = row["failures"] + 1
                window_started_at = row["window_started_at"]
            locked_until = (
                (now + timedelta(minutes=15)).isoformat(timespec="seconds")
                if failures >= 5
                else None
            )
            connection.execute(
                """
                INSERT INTO login_attempts(bucket_key, failures, window_started_at, locked_until)
                VALUES (?, ?, ?, ?)
                ON CONFLICT(bucket_key) DO UPDATE SET
                  failures = excluded.failures,
                  window_started_at = excluded.window_started_at,
                  locked_until = excluded.locked_until
                """,
                (bucket_key, failures, window_started_at, locked_until),
            )

    def clear_login_failures(self, bucket_key):
        with database_connection(DATABASE_PATH) as connection:
            connection.execute("DELETE FROM login_attempts WHERE bucket_key = ?", (bucket_key,))

    def parse_multipart_report(self):
        body = self.read_body(MAX_REPORT_BODY)
        if body is None:
            return None
        content_type = self.headers.get("Content-Type", "")
        if not content_type.lower().startswith("multipart/form-data;"):
            self.error_json(415, "Envie a denúncia como formulário multipart.")
            return None
        message = BytesParser(policy=default).parsebytes(
            f"Content-Type: {content_type}\r\nMIME-Version: 1.0\r\n\r\n".encode("ascii")
            + body
        )
        if not message.is_multipart():
            self.error_json(400, "Formulário de denúncia inválido.")
            return None
        fields = {}
        photo = None
        for part in message.iter_parts():
            name = part.get_param("name", header="content-disposition")
            if not name:
                continue
            if part.get_filename() is not None:
                if photo is not None:
                    self.error_json(400, "Envie no máximo uma fotografia.")
                    return None
                data = part.get_payload(decode=True) or b""
                if not data:
                    continue
                if len(data) > MAX_PHOTO_SIZE:
                    self.error_json(413, "A fotografia deve ter no máximo 5 MB.")
                    return None
                detected_type, extension = safe_photo_type(data)
                if not detected_type:
                    self.error_json(415, "Formato de imagem inválido. Use JPEG, PNG ou WebP.")
                    return None
                photo = (data, detected_type, extension)
            else:
                data = part.get_payload(decode=True) or b""
                try:
                    fields[name] = data.decode("utf-8")
                except UnicodeDecodeError:
                    self.error_json(400, "Os campos do formulário devem usar UTF-8.")
                    return None
        return fields, photo

    def report_payload(self, connection, report):
        history = connection.execute(
            """
            SELECT h.previous_status, h.new_status, h.changed_at, u.name AS changed_by
            FROM report_status_history h
            LEFT JOIN users u ON u.id = h.changed_by_user_id
            WHERE h.report_id = ? ORDER BY h.id
            """,
            (report["id"],),
        ).fetchall()
        photos = connection.execute(
            "SELECT id, content_type, file_size FROM report_photos WHERE report_id = ?",
            (report["id"],),
        ).fetchall()
        result = dict(report)
        result["status_label"] = REPORT_STATUSES[result["status"]]
        result["history"] = [
            {
                **dict(item),
                "previous_status_label": REPORT_STATUSES.get(item["previous_status"]) if item["previous_status"] else None,
                "new_status_label": REPORT_STATUSES[item["new_status"]],
            }
            for item in history
        ]
        result["photos"] = [
            {
                **dict(photo),
                "url": f"/api/v1/reports/{report['protocol']}/photos/{photo['id']}",
            }
            for photo in photos
        ]
        return result

    def get_report_by_protocol(self, connection, protocol, user):
        if user["role"] == "admin":
            return connection.execute(
                "SELECT * FROM reports WHERE protocol = ?",
                (protocol,),
            ).fetchone()
        return connection.execute(
            "SELECT * FROM reports WHERE protocol = ? AND user_id = ?",
            (protocol, user["id"]),
        ).fetchone()

    def handle_register(self):
        if not self.require_same_origin():
            return
        payload = self.read_json()
        if payload is None:
            return
        name = str(payload.get("name", "")).strip()
        email = normalized_email(str(payload.get("email", "")))
        neighborhood = str(payload.get("neighborhood", "")).strip()
        password = payload.get("password", "")
        if not 2 <= len(name) <= 120:
            self.error_json(400, "Informe um nome com 2 a 120 caracteres.")
            return
        if not valid_email(email):
            self.error_json(400, "Informe um e-mail válido.")
            return
        if len(neighborhood) > 100:
            self.error_json(400, "O bairro deve ter no máximo 100 caracteres.")
            return
        if not isinstance(password, str) or not 12 <= len(password) <= 128:
            self.error_json(400, "A senha deve ter entre 12 e 128 caracteres.")
            return
        user_id = secrets.token_hex(16)
        try:
            with database_connection(DATABASE_PATH) as connection:
                connection.execute(
                    """
                    INSERT INTO users(id, name, email, neighborhood, password_hash, role, created_at)
                    VALUES (?, ?, ?, ?, ?, 'citizen', ?)
                    """,
                    (user_id, name, email, neighborhood, hash_password(password), utc_now()),
                )
        except sqlite3.IntegrityError:
            self.error_json(409, "Já existe uma conta com este e-mail.")
            return
        token, csrf_token, user = self.create_session(user_id)
        self.send_json(
            201,
            {"status": "success", "user": user, "csrfToken": csrf_token},
            self.cookie_headers(token, csrf_token),
        )

    def handle_login(self):
        if not self.require_same_origin():
            return
        payload = self.read_json()
        if payload is None:
            return
        email = normalized_email(str(payload.get("email", "")))
        password = payload.get("password", "")
        if not valid_email(email) or not isinstance(password, str) or len(password) > 128:
            self.error_json(400, "Informe um e-mail e uma senha válidos.")
            return
        bucket_key = self.login_bucket_key(email)
        if self.login_is_limited(bucket_key):
            self.error_json(429, "Muitas tentativas. Aguarde 15 minutos e tente novamente.")
            return
        with database_connection(DATABASE_PATH) as connection:
            user = connection.execute(
                "SELECT id, password_hash FROM users WHERE email = ? COLLATE NOCASE",
                (email,),
            ).fetchone()
        if not user or not verify_password(password, user["password_hash"]):
            self.record_login_failure(bucket_key)
            self.error_json(401, "E-mail ou senha incorretos.")
            return
        self.clear_login_failures(bucket_key)
        token, csrf_token, user_payload = self.create_session(user["id"])
        self.send_json(
            200,
            {"status": "success", "user": user_payload, "csrfToken": csrf_token},
            self.cookie_headers(token, csrf_token),
        )

    def handle_create_report(self, session):
        if not self.require_csrf(session):
            return
        parsed = self.parse_multipart_report()
        if parsed is None:
            return
        fields, photo = parsed
        category = fields.get("category", "")
        incident_type = fields.get("incident_type", "").strip()
        location = fields.get("location", "").strip()
        description = fields.get("description", "").strip()
        if category not in INCIDENT_TYPES:
            self.error_json(400, "Selecione uma categoria válida.")
            return
        if incident_type not in INCIDENT_TYPES[category]:
            self.error_json(400, "Selecione um tipo de ocorrência válido para a categoria.")
            return
        if not 3 <= len(location) <= 300:
            self.error_json(400, "O local deve ter de 3 a 300 caracteres.")
            return
        if not 10 <= len(description) <= 2000:
            self.error_json(400, "A descrição deve ter de 10 a 2000 caracteres.")
            return

        created_at = utc_now()
        protocol = f"DEN-{datetime.now(timezone.utc).year}-{secrets.token_hex(5).upper()}"
        photo_id = secrets.token_hex(16) if photo else None
        storage_key = secrets.token_hex(24) + photo[2] if photo else None
        photo_path = UPLOAD_ROOT / storage_key if storage_key else None
        if photo_path:
            UPLOAD_ROOT.mkdir(parents=True, exist_ok=True)
            try:
                with photo_path.open("xb") as uploaded_file:
                    uploaded_file.write(photo[0])
                photo_path.chmod(0o600)
            except OSError:
                self.log_error("Não foi possível armazenar a fotografia da denúncia")
                self.error_json(500, "Não foi possível armazenar a fotografia.")
                return

        try:
            with database_connection(DATABASE_PATH) as connection:
                cursor = connection.execute(
                    """
                    INSERT INTO reports(protocol, user_id, category, incident_type, location, description, created_at, status)
                    VALUES (?, ?, ?, ?, ?, ?, ?, 'recebida')
                    """,
                    (protocol, session["id"], category, incident_type, location, description, created_at),
                )
                report_id = cursor.lastrowid
                connection.execute(
                    """
                    INSERT INTO report_status_history(report_id, previous_status, new_status, changed_by_user_id, changed_at)
                    VALUES (?, NULL, 'recebida', ?, ?)
                    """,
                    (report_id, session["id"], created_at),
                )
                if photo:
                    connection.execute(
                        """
                        INSERT INTO report_photos(id, report_id, storage_key, content_type, file_size, created_at)
                        VALUES (?, ?, ?, ?, ?, ?)
                        """,
                        (photo_id, report_id, storage_key, photo[1], len(photo[0]), created_at),
                    )
                connection.execute(
                    """
                    INSERT INTO notifications(user_id, report_id, kind, message, created_at)
                    VALUES (?, ?, 'report_received', ?, ?)
                    """,
                    (session["id"], report_id, f"Denúncia {protocol} recebida.", created_at),
                )
                report = connection.execute("SELECT * FROM reports WHERE id = ?", (report_id,)).fetchone()
                result = self.report_payload(connection, report)
        except sqlite3.IntegrityError:
            if photo_path:
                photo_path.unlink(missing_ok=True)
            self.error_json(400, "Não foi possível registrar os dados informados.")
            return
        except sqlite3.Error:
            if photo_path:
                photo_path.unlink(missing_ok=True)
            self.log_error("Falha ao salvar denúncia no SQLite")
            self.error_json(500, "Não foi possível registrar a denúncia.")
            return
        self.send_json(201, {"status": "success", "data": result})

    def handle_status_update(self, protocol, session):
        if not self.require_csrf(session):
            return
        payload = self.read_json()
        if payload is None:
            return
        if set(payload) != {"status"} or payload.get("status") not in REPORT_STATUSES:
            self.error_json(400, "Envie somente um status válido.")
            return
        new_status = payload["status"]
        changed_at = utc_now()
        with database_connection(DATABASE_PATH) as connection:
            report = connection.execute(
                "SELECT * FROM reports WHERE protocol = ?",
                (protocol,),
            ).fetchone()
            if not report:
                self.error_json(404, "Denúncia não encontrada.")
                return
            previous_status = report["status"]
            if previous_status == new_status:
                self.error_json(409, "A denúncia já está nesse status.")
                return
            connection.execute(
                "UPDATE reports SET status = ? WHERE id = ?",
                (new_status, report["id"]),
            )
            connection.execute(
                """
                INSERT INTO report_status_history(report_id, previous_status, new_status, changed_by_user_id, changed_at)
                VALUES (?, ?, ?, ?, ?)
                """,
                (report["id"], previous_status, new_status, session["id"], changed_at),
            )
            connection.execute(
                """
                INSERT INTO notifications(user_id, report_id, kind, message, created_at)
                VALUES (?, ?, 'report_status', ?, ?)
                """,
                (
                    report["user_id"],
                    report["id"],
                    f"O protocolo {protocol} foi atualizado para: {REPORT_STATUSES[new_status]}.",
                    changed_at,
                ),
            )
            updated = connection.execute("SELECT * FROM reports WHERE id = ?", (report["id"],)).fetchone()
            result = self.report_payload(connection, updated)
        self.send_json(200, {"status": "success", "data": result})

    def do_GET(self):
        path = unquote(urlsplit(self.path).path)
        if path == "/api/v1/locations":
            try:
                locations = list_locations(DATABASE_PATH)
            except (sqlite3.Error, json.JSONDecodeError):
                self.log_error("Falha ao consultar o banco SQLite do mapa")
                self.error_json(500, "Não foi possível carregar os locais.")
                return
            self.send_json(200, {"status": "success", "count": len(locations), "data": locations})
            return
        if path == "/api/v1/auth/me":
            session = self.current_session()
            if not session:
                self.error_json(401, "Sessão não encontrada ou expirada.")
                return
            self.send_json(200, {"status": "success", "user": self.user_payload(session)})
            return
        if path.startswith("/api/v1/reports"):
            session = self.require_session()
            if not session:
                return
            photo_match = re.fullmatch(r"/api/v1/reports/([A-Z0-9-]+)/photos/([a-f0-9]{32})", path)
            if photo_match:
                protocol, photo_id = photo_match.groups()
                with database_connection(DATABASE_PATH) as connection:
                    report = self.get_report_by_protocol(connection, protocol, session)
                    if not report:
                        self.error_json(404, "Denúncia não encontrada.")
                        return
                    photo = connection.execute(
                        "SELECT storage_key, content_type, file_size FROM report_photos WHERE id = ? AND report_id = ?",
                        (photo_id, report["id"]),
                    ).fetchone()
                if not photo:
                    self.error_json(404, "Fotografia não encontrada.")
                    return
                photo_path = (UPLOAD_ROOT / photo["storage_key"]).resolve()
                if UPLOAD_ROOT.resolve() not in photo_path.parents or not photo_path.is_file():
                    self.error_json(404, "Fotografia não encontrada.")
                    return
                body = photo_path.read_bytes()
                self.send_response(200)
                self.send_header("Content-Type", photo["content_type"])
                self.send_header("Content-Length", str(len(body)))
                self.send_header("Cache-Control", "private, no-store")
                self.send_header("Content-Disposition", "inline")
                self.end_headers()
                self.wfile.write(body)
                return
            protocol_match = re.fullmatch(r"/api/v1/reports/([A-Z0-9-]+)", path)
            with database_connection(DATABASE_PATH) as connection:
                if protocol_match:
                    report = self.get_report_by_protocol(connection, protocol_match.group(1), session)
                    if not report:
                        self.error_json(404, "Denúncia não encontrada.")
                        return
                    self.send_json(
                        200,
                        {"status": "success", "data": self.report_payload(connection, report)},
                    )
                    return
                if path != "/api/v1/reports":
                    self.error_json(404, "Endpoint não encontrado.")
                    return
                if session["role"] == "admin":
                    query = parse_qs(urlsplit(self.path).query)
                    clauses = []
                    params = []
                    if query.get("status", [""])[0] in REPORT_STATUSES:
                        clauses.append("status = ?")
                        params.append(query["status"][0])
                    if query.get("category", [""])[0] in INCIDENT_TYPES:
                        clauses.append("category = ?")
                        params.append(query["category"][0])
                    if query.get("search", [""])[0].strip():
                        search = "%" + query["search"][0].strip()[:100] + "%"
                        clauses.append("(protocol LIKE ? OR location LIKE ?)")
                        params.extend((search, search))
                    if query.get("neighborhood", [""])[0].strip():
                        neighborhood = "%" + query["neighborhood"][0].strip()[:100] + "%"
                        clauses.append("location LIKE ?")
                        params.append(neighborhood)
                    where = " WHERE " + " AND ".join(clauses) if clauses else ""
                    reports = connection.execute(
                        f"SELECT * FROM reports{where} ORDER BY created_at DESC LIMIT 500",
                        params,
                    ).fetchall()
                else:
                    reports = connection.execute(
                        "SELECT * FROM reports WHERE user_id = ? ORDER BY created_at DESC",
                        (session["id"],),
                    ).fetchall()
                result = [self.report_payload(connection, report) for report in reports]
            self.send_json(200, {"status": "success", "count": len(result), "data": result})
            return
        if path == "/api/v1/notifications":
            session = self.require_session()
            if not session:
                return
            with database_connection(DATABASE_PATH) as connection:
                notifications = connection.execute(
                    """
                    SELECT id, report_id, kind, message, created_at, read_at
                    FROM notifications WHERE user_id = ? ORDER BY created_at DESC LIMIT 100
                    """,
                    (session["id"],),
                ).fetchall()
            self.send_json(200, {"status": "success", "data": [dict(row) for row in notifications]})
            return
        if path.startswith("/api/"):
            self.error_json(404, "Endpoint não encontrado.")
            return
        if path in PUBLIC_FILES:
            super().do_GET()
            return
        self.send_error(404, "Arquivo não encontrado.")

    def do_POST(self):
        path = unquote(urlsplit(self.path).path)
        if path == "/api/v1/auth/register":
            self.handle_register()
            return
        if path == "/api/v1/auth/login":
            self.handle_login()
            return
        if path == "/api/v1/auth/logout":
            session = self.require_session()
            if not session or not self.require_csrf(session):
                return
            with database_connection(DATABASE_PATH) as connection:
                connection.execute("DELETE FROM sessions WHERE token_hash = ?", (session["token_hash"],))
            self.send_json(
                200,
                {"status": "success"},
                self.cookie_headers("", "", clear=True),
            )
            return
        if path == "/api/v1/reports":
            session = self.require_session()
            if session:
                self.handle_create_report(session)
            return
        notification_match = re.fullmatch(r"/api/v1/notifications/(\d+)/read", path)
        if path == "/api/v1/notifications/read-all" or notification_match:
            session = self.require_session()
            if not session or not self.require_csrf(session):
                return
            with database_connection(DATABASE_PATH) as connection:
                if notification_match:
                    connection.execute(
                        "UPDATE notifications SET read_at = ? WHERE id = ? AND user_id = ? AND read_at IS NULL",
                        (utc_now(), int(notification_match.group(1)), session["id"]),
                    )
                else:
                    connection.execute(
                        "UPDATE notifications SET read_at = ? WHERE user_id = ? AND read_at IS NULL",
                        (utc_now(), session["id"]),
                    )
            self.send_json(200, {"status": "success"})
            return
        if path.startswith("/api/"):
            self.error_json(404, "Endpoint não encontrado.")
            return
        self.send_error(404, "Arquivo não encontrado.")

    def do_PATCH(self):
        path = unquote(urlsplit(self.path).path)
        match = re.fullmatch(r"/api/v1/admin/reports/([A-Z0-9-]+)/status", path)
        if not match:
            self.error_json(404, "Endpoint não encontrado.")
            return
        session = self.require_session(roles={"admin"})
        if session:
            self.handle_status_update(match.group(1), session)

    def do_HEAD(self):
        path = urlsplit(self.path).path
        if path in PUBLIC_FILES:
            super().do_HEAD()
            return
        self.send_error(404, "Arquivo não encontrado.")


def create_admin(email, password):
    email = normalized_email(email)
    if not valid_email(email):
        raise ValueError("Informe um e-mail válido.")
    if not 12 <= len(password) <= 128:
        raise ValueError("A senha deve ter entre 12 e 128 caracteres.")
    with database.database_connection(DATABASE_PATH) as connection:
        connection.execute(
            """
            INSERT INTO users(id, name, email, neighborhood, password_hash, role, created_at)
            VALUES (?, ?, ?, '', ?, 'admin', ?)
            """,
            (secrets.token_hex(16), "Administrador", email, hash_password(password), utc_now()),
        )


def main():
    if len(sys.argv) > 1 and sys.argv[1] == "create-admin":
        if len(sys.argv) != 3:
            raise SystemExit("Uso: python3 server.py create-admin <email>")
        initialize_database(DATABASE_PATH)
        password = getpass("Nova senha administrativa (mínimo 12 caracteres): ")
        confirmation = getpass("Confirme a senha: ")
        if password != confirmation:
            raise SystemExit("As senhas não coincidem.")
        try:
            create_admin(sys.argv[2], password)
        except (ValueError, sqlite3.IntegrityError) as error:
            raise SystemExit(str(error)) from error
        print("Conta administrativa criada.")
        return

    initialize_database(DATABASE_PATH)
    UPLOAD_ROOT.mkdir(parents=True, exist_ok=True)
    host = os.environ.get("HOST", "127.0.0.1")
    port = int(os.environ.get("PORT", "8000"))
    http_server = ThreadingHTTPServer((host, port), CuidacaoRequestHandler)
    print(f"cuidAÇÃO disponível em http://{host}:{port}")
    try:
        http_server.serve_forever()
    except KeyboardInterrupt:
        print("\nServidor encerrado.")
    finally:
        http_server.server_close()


if __name__ == "__main__":
    main()
