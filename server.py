import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import sys
import warnings
from io import BytesIO
from datetime import datetime, timedelta, timezone
from email.parser import BytesParser
from email.policy import default
from getpass import getpass
from http.cookies import SimpleCookie
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

from PIL import Image, UnidentifiedImageError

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
VALID_REPORT_CATEGORIES = ("ambiental", "animal", "outros")
DEFAULT_USER_PREFS = {
    "theme": "light",
    "fontIdx": 1,
    "highContrast": False,
    "boldText": False,
    "readingSpacing": False,
    "largeTargets": False,
    "reduceMotion": False,
    "vlibras": False,
    "prefMedAlerts": True,
    "prefOngAlerts": True,
    "favoriteMeds": [],
}


def parse_user_prefs(raw_json):
    prefs = dict(DEFAULT_USER_PREFS)
    if raw_json:
        try:
            loaded = json.loads(raw_json)
            if isinstance(loaded, dict):
                prefs.update(loaded)
        except (ValueError, TypeError):
            pass
    return prefs


def sanitize_user_prefs(payload, current_prefs=None):
    prefs = dict(DEFAULT_USER_PREFS)
    if isinstance(current_prefs, dict):
        prefs.update(current_prefs)
    if "theme" in payload and payload["theme"] in ("light", "dark", "auto"):
        prefs["theme"] = payload["theme"]
    if "fontIdx" in payload:
        try:
            prefs["fontIdx"] = max(0, min(4, int(payload["fontIdx"])))
        except (ValueError, TypeError):
            pass
    for key in (
        "highContrast",
        "boldText",
        "readingSpacing",
        "largeTargets",
        "reduceMotion",
        "vlibras",
        "prefMedAlerts",
        "prefOngAlerts",
    ):
        if key in payload:
            prefs[key] = bool(payload[key])
    if "favoriteMeds" in payload and isinstance(payload["favoriteMeds"], list):
        prefs["favoriteMeds"] = [m for m in payload["favoriteMeds"][:50] if isinstance(m, (int, str))]
    return prefs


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
    "JPEG": ("image/jpeg", ".jpg"),
    "PNG": ("image/png", ".png"),
    "WEBP": ("image/webp", ".webp"),
}
MAX_PHOTO_DIMENSION = 5000
MAX_PHOTO_PIXELS = 16_000_000
REPORT_SUBMISSION_LIMIT = 3
REPORT_SUBMISSION_WINDOW = timedelta(minutes=5)
DEMO_ADMIN_ID = "demo-admin-001"
DEMO_CITIZEN_IDS = ("demo-citizen-001", "demo-citizen-002")
DEMO_USER_PASSWORD = "Cuidacao-demo-2026!"
DEMO_REPORT_PROTOCOLS = (
    "DEMO-PRESENTATION-001",
    "DEMO-PRESENTATION-002",
    "DEMO-PRESENTATION-003",
)
DEMO_PHOTO_KEY = "demo-evidence-001.png"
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


def validate_photo(data):
    if not data:
        raise ValueError("A fotografia está vazia.")
    if len(data) > MAX_PHOTO_SIZE:
        raise ValueError("A fotografia deve ter no máximo 5 MB.")
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("error", Image.DecompressionBombWarning)
            with Image.open(BytesIO(data)) as image:
                image_format = image.format
                width, height = image.size
                if image_format not in PHOTO_SIGNATURES:
                    raise ValueError("Formato não permitido. Use JPEG, PNG ou WebP.")
                if (
                    width < 1
                    or height < 1
                    or width > MAX_PHOTO_DIMENSION
                    or height > MAX_PHOTO_DIMENSION
                    or width * height > MAX_PHOTO_PIXELS
                ):
                    raise ValueError("A imagem excede as dimensões máximas de 5000 × 5000 pixels.")
                image.verify()
            with Image.open(BytesIO(data)) as image:
                image.load()
    except ValueError:
        raise
    except (
        Image.DecompressionBombError,
        Image.DecompressionBombWarning,
        UnidentifiedImageError,
        OSError,
        SyntaxError,
    ) as error:
        raise ValueError("O arquivo não é uma imagem válida ou está corrompido.") from error
    content_type, extension = PHOTO_SIGNATURES[image_format]
    return content_type, extension, width, height


def demo_photo_bytes():
    image = Image.new("RGB", (640, 480), color=(72, 143, 92))
    buffer = BytesIO()
    image.save(buffer, format="PNG")
    return buffer.getvalue()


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
            "script-src 'self' 'unsafe-inline' https://unpkg.com https://vlibras.gov.br; "
            "font-src 'self' https://fonts.gstatic.com https://vlibras.gov.br; "
            "connect-src 'self' https://viacep.com.br https://vlibras.gov.br; "
            "frame-src 'self' https://vlibras.gov.br; "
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
                       u.id, u.name, u.email, u.neighborhood, u.role, u.prefs_json
                FROM sessions s JOIN users u ON u.id = s.user_id
                WHERE s.token_hash = ? AND s.expires_at > ?
                """,
                (hash_token(token), now),
            ).fetchone()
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
            "preferences": parse_user_prefs(session.get("prefs_json")),
        }

    def create_session(self, user_id):
        raw_token = secrets.token_urlsafe(32)
        csrf_token = secrets.token_urlsafe(32)
        created_at = utc_now()
        expires_at = (datetime.now(timezone.utc) + SESSION_TTL).isoformat(timespec="seconds")
        with database_connection(DATABASE_PATH) as connection:
            connection.execute("DELETE FROM sessions WHERE expires_at <= ?", (created_at,))
            connection.execute(
                "INSERT INTO sessions(token_hash, user_id, csrf_hash, created_at, expires_at) VALUES (?, ?, ?, ?, ?)",
                (hash_token(raw_token), user_id, hash_token(csrf_token), created_at, expires_at),
            )
            user = connection.execute(
                "SELECT id, name, email, neighborhood, role, prefs_json FROM users WHERE id = ?",
                (user_id,),
            ).fetchone()
        return raw_token, csrf_token, self.user_payload(dict(user))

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

    def record_report_submission(self, user_id):
        now = datetime.now(timezone.utc)
        now_text = now.isoformat(timespec="seconds")
        window_start = now - REPORT_SUBMISSION_WINDOW
        bucket_key = hash_token(f"report\0{user_id}")
        with database_connection(DATABASE_PATH) as connection:
            connection.execute("BEGIN IMMEDIATE")
            row = connection.execute(
                "SELECT failures, window_started_at, locked_until FROM login_attempts WHERE bucket_key = ?",
                (bucket_key,),
            ).fetchone()
            if row and row["locked_until"] and row["locked_until"] > now_text:
                return False
            if row and datetime.fromisoformat(row["window_started_at"]) > window_start:
                failures = row["failures"] + 1
                started_at = row["window_started_at"]
            else:
                failures = 1
                started_at = now_text
            locked_until = (
                (now + REPORT_SUBMISSION_WINDOW).isoformat(timespec="seconds")
                if failures >= REPORT_SUBMISSION_LIMIT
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
                (bucket_key, failures, started_at, locked_until),
            )
        return True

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
                try:
                    detected_type, extension, _, _ = validate_photo(data)
                except ValueError as error:
                    status = 413 if len(data) > MAX_PHOTO_SIZE else 415
                    self.error_json(status, str(error))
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
        if not isinstance(password, str) or not 8 <= len(password) <= 128:
            self.error_json(400, "A senha deve ter entre 8 e 128 caracteres.")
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
        if category not in VALID_REPORT_CATEGORIES:
            self.error_json(400, "Selecione uma categoria válida.")
            return
        if category == "outros":
            if not 5 <= len(incident_type) <= 160:
                self.error_json(400, "Especifique a ocorrência com 5 a 160 caracteres.")
                return
        elif incident_type not in INCIDENT_TYPES[category]:
            self.error_json(400, "Selecione um tipo de ocorrência válido para a categoria.")
            return

        latitude = None
        longitude = None
        raw_lat = fields.get("latitude", "").strip()
        raw_lng = fields.get("longitude", "").strip()
        if raw_lat or raw_lng:
            try:
                latitude = float(raw_lat)
                longitude = float(raw_lng)
                if not (-90 <= latitude <= 90 and -180 <= longitude <= 180):
                    raise ValueError()
            except ValueError:
                self.error_json(400, "Coordenadas GPS inválidas.")
                return
        else:
            gps_match = re.search(r"Lat:\s*(-?\d+(?:\.\d+)?),\s*Lng:\s*(-?\d+(?:\.\d+)?)", location, re.IGNORECASE)
            if gps_match:
                lat_val, lng_val = float(gps_match.group(1)), float(gps_match.group(2))
                if -90 <= lat_val <= 90 and -180 <= lng_val <= 180:
                    latitude, longitude = lat_val, lng_val
        if not 3 <= len(location) <= 300:
            self.error_json(400, "O local deve ter de 3 a 300 caracteres.")
            return
        if not 10 <= len(description) <= 2000:
            self.error_json(400, "A descrição deve ter de 10 a 2000 caracteres.")
            return
        if photo and len(photo[0]) > MAX_PHOTO_SIZE:
            self.error_json(413, "A fotografia deve ter no máximo 5 MB.")
            return
        if not self.record_report_submission(session["id"]):
            self.error_json(
                429,
                "Limite de denúncias atingido. Aguarde 5 minutos antes de enviar outra.",
            )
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
                    INSERT INTO reports(protocol, user_id, category, incident_type, location, latitude, longitude, description, created_at, status)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'recebida')
                    """,
                    (protocol, session["id"], category, incident_type, location, latitude, longitude, description, created_at),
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
        if path == "/api/v1/auth/preferences":
            session = self.require_session()
            if not session:
                return
            self.send_json(200, {"status": "success", "preferences": parse_user_prefs(session.get("prefs_json"))})
            return
        if path == "/api/v1/community/posts":
            with database_connection(DATABASE_PATH) as connection:
                rows = connection.execute(
                    "SELECT id, user_id, author_name, theme, body, likes_count, created_at FROM community_posts ORDER BY created_at DESC LIMIT 100"
                ).fetchall()
            self.send_json(200, {"status": "success", "count": len(rows), "data": [dict(r) for r in rows]})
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
                    if query.get("category", [""])[0] in VALID_REPORT_CATEGORIES:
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
        if path == "/api/v1/community/posts":
            session = self.require_session()
            if not session or not self.require_csrf(session):
                return
            payload = self.read_json()
            if payload is None:
                return
            theme = str(payload.get("theme", "Ação Comunitária")).strip()
            body = str(payload.get("body", "")).strip()
            if not 2 <= len(theme) <= 80 or not 5 <= len(body) <= 600:
                self.error_json(400, "Informe uma área temática e um comunicado de 5 a 600 caracteres.")
                return
            created_at = utc_now()
            with database_connection(DATABASE_PATH) as connection:
                cur = connection.execute(
                    "INSERT INTO community_posts(user_id, author_name, theme, body, created_at) VALUES (?, ?, ?, ?, ?)",
                    (session["id"], session["name"], theme, body, created_at),
                )
                post = connection.execute(
                    "SELECT id, user_id, author_name, theme, body, likes_count, created_at FROM community_posts WHERE id = ?",
                    (cur.lastrowid,),
                ).fetchone()
            self.send_json(201, {"status": "success", "data": dict(post)})
            return
        if path.startswith("/api/"):
            self.error_json(404, "Endpoint não encontrado.")
            return
        self.send_error(404, "Arquivo não encontrado.")

    def do_PUT(self):
        path = unquote(urlsplit(self.path).path)
        if path == "/api/v1/auth/preferences":
            session = self.require_session()
            if not session or not self.require_csrf(session):
                return
            payload = self.read_json()
            if payload is None:
                return
            current_prefs = parse_user_prefs(session.get("prefs_json"))
            updated_prefs = sanitize_user_prefs(payload, current_prefs)
            with database_connection(DATABASE_PATH) as connection:
                connection.execute(
                    "UPDATE users SET prefs_json = ? WHERE id = ?",
                    (json.dumps(updated_prefs, ensure_ascii=False), session["id"]),
                )
            self.send_json(200, {"status": "success", "preferences": updated_prefs})
            return
        if path == "/api/v1/auth/profile":
            session = self.require_session()
            if not session or not self.require_csrf(session):
                return
            payload = self.read_json()
            if payload is None:
                return
            name = str(payload.get("name", "")).strip()
            neighborhood = str(payload.get("neighborhood", "")).strip()
            if not 2 <= len(name) <= 120 or len(neighborhood) > 100:
                self.error_json(400, "Informe nome (2 a 120 caracteres) e bairro válidos.")
                return
            with database_connection(DATABASE_PATH) as connection:
                connection.execute(
                    "UPDATE users SET name = ?, neighborhood = ? WHERE id = ?",
                    (name, neighborhood, session["id"]),
                )
                row = connection.execute(
                    "SELECT id, name, email, neighborhood, role, prefs_json FROM users WHERE id = ?",
                    (session["id"],),
                ).fetchone()
            self.send_json(200, {"status": "success", "user": self.user_payload(dict(row))})
            return
        self.error_json(404, "Endpoint não encontrado.")

    def do_DELETE(self):
        path = unquote(urlsplit(self.path).path)
        match = re.fullmatch(r"/api/v1/community/posts/(\d+)", path)
        if not match:
            self.error_json(404, "Endpoint não encontrado.")
            return
        session = self.require_session()
        if not session or not self.require_csrf(session):
            return
        post_id = int(match.group(1))
        with database_connection(DATABASE_PATH) as connection:
            post = connection.execute("SELECT id, user_id FROM community_posts WHERE id = ?", (post_id,)).fetchone()
            if not post:
                self.error_json(404, "Publicação não encontrada.")
                return
            if session["role"] != "admin" and post["user_id"] != session["id"]:
                self.error_json(403, "Você não tem permissão para excluir esta publicação.")
                return
            connection.execute("DELETE FROM community_posts WHERE id = ?", (post_id,))
        self.send_json(200, {"status": "success"})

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
    if not isinstance(password, str) or not 8 <= len(password) <= 128:
        raise ValueError("A senha deve ter entre 8 e 128 caracteres.")
    with database.database_connection(DATABASE_PATH) as connection:
        connection.execute(
            """
            INSERT INTO users(id, name, email, neighborhood, password_hash, role, created_at)
            VALUES (?, ?, ?, '', ?, 'admin', ?)
            """,
            (secrets.token_hex(16), "Administrador", email, hash_password(password), utc_now()),
        )


def seed_demo_data():
    initialize_database(DATABASE_PATH)
    demo_users = (
        (DEMO_ADMIN_ID, "Administração demonstrativa", "demo.admin@example.test", "admin"),
        (DEMO_CITIZEN_IDS[0], "Cidadã demonstrativa", "demo.cidadao@example.test", "citizen"),
        (DEMO_CITIZEN_IDS[1], "Cidadão demonstrativo", "demo.cidadao2@example.test", "citizen"),
    )
    now = datetime.now(timezone.utc)
    with database.database_connection(DATABASE_PATH) as connection:
        for user_id, name, email, role in demo_users:
            connection.execute(
                """
                INSERT OR IGNORE INTO users(id, name, email, neighborhood, password_hash, role, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    user_id,
                    name,
                    email,
                    "Demonstração",
                    hash_password(DEMO_USER_PASSWORD),
                    role,
                    now.isoformat(timespec="seconds"),
                ),
            )
            existing = connection.execute(
                "SELECT email, role FROM users WHERE id = ?",
                (user_id,),
            ).fetchone()
            if not existing or existing["email"] != email or existing["role"] != role:
                raise RuntimeError(
                    f"Não foi possível reservar a conta demonstrativa {email}; nenhum dado foi sobrescrito."
                )

        reports = (
            {
                "protocol": DEMO_REPORT_PROTOCOLS[0],
                "user_id": DEMO_CITIZEN_IDS[0],
                "category": "ambiental",
                "incident_type": "Descarte irregular de resíduos sólidos ou entulho",
                "location": "Rua demonstrativa, bairro Paecara",
                "description": "Exemplo demonstrativo de resíduos acumulados em uma calçada.",
                "status": "em_analise",
                "history": ("recebida", "em_analise"),
            },
            {
                "protocol": DEMO_REPORT_PROTOCOLS[1],
                "user_id": DEMO_CITIZEN_IDS[1],
                "category": "animal",
                "incident_type": "Animal ferido em via pública necessitando de resgate",
                "location": "Praça demonstrativa, Vila Maia",
                "description": "Exemplo demonstrativo de solicitação de atendimento a animal ferido.",
                "status": "em_atendimento",
                "history": ("recebida", "em_analise", "encaminhada", "em_atendimento"),
            },
            {
                "protocol": DEMO_REPORT_PROTOCOLS[2],
                "user_id": DEMO_CITIZEN_IDS[0],
                "category": "ambiental",
                "incident_type": "Queimada urbana ou foco de incêndio em vegetação",
                "location": "Área demonstrativa, Vicente de Carvalho",
                "description": "Exemplo demonstrativo de ocorrência ambiental concluída.",
                "status": "concluida",
                "history": ("recebida", "em_analise", "encaminhada", "em_atendimento", "concluida"),
            },
        )
        for index, report in enumerate(reports):
            existing = connection.execute(
                "SELECT id, user_id FROM reports WHERE protocol = ?",
                (report["protocol"],),
            ).fetchone()
            if existing:
                if existing["user_id"] != report["user_id"]:
                    raise RuntimeError(
                        f"O protocolo {report['protocol']} pertence a dados não demonstrativos."
                    )
                continue
            report_created_at = now - timedelta(hours=2 + index)
            created_at = report_created_at.isoformat(timespec="seconds")
            cursor = connection.execute(
                """
                INSERT INTO reports(protocol, user_id, category, incident_type, location, description, created_at, status)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    report["protocol"],
                    report["user_id"],
                    report["category"],
                    report["incident_type"],
                    report["location"],
                    report["description"],
                    created_at,
                    report["status"],
                ),
            )
            previous_status = None
            for status_index, status in enumerate(report["history"]):
                changed_at = (
                    report_created_at + timedelta(minutes=status_index * 10)
                ).isoformat(timespec="seconds")
                connection.execute(
                    """
                    INSERT INTO report_status_history(report_id, previous_status, new_status, changed_by_user_id, changed_at)
                    VALUES (?, ?, ?, ?, ?)
                    """,
                    (
                        cursor.lastrowid,
                        previous_status,
                        status,
                        report["user_id"] if status_index == 0 else DEMO_ADMIN_ID,
                        changed_at,
                    ),
                )
                previous_status = status
            message = f"Denúncia demonstrativa {report['protocol']} — status: {REPORT_STATUSES[report['status']]}."
            connection.execute(
                """
                INSERT INTO notifications(user_id, report_id, kind, message, created_at)
                VALUES (?, ?, 'report_status', ?, ?)
                """,
                (report["user_id"], cursor.lastrowid, message, created_at),
            )

        photo_report = connection.execute(
            "SELECT id FROM reports WHERE protocol = ? AND user_id = ?",
            (DEMO_REPORT_PROTOCOLS[0], DEMO_CITIZEN_IDS[0]),
        ).fetchone()
        if photo_report:
            photo = connection.execute(
                "SELECT id FROM report_photos WHERE report_id = ?",
                (photo_report["id"],),
            ).fetchone()
            if not photo:
                image_data = demo_photo_bytes()
                content_type, extension, _, _ = validate_photo(image_data)
                if extension != ".png":
                    raise RuntimeError("A imagem demonstrativa PNG não passou na validação.")
                UPLOAD_ROOT.mkdir(parents=True, exist_ok=True)
                image_path = UPLOAD_ROOT / DEMO_PHOTO_KEY
                if not image_path.exists():
                    with image_path.open("xb") as image_file:
                        image_file.write(image_data)
                    image_path.chmod(0o600)
                connection.execute(
                    """
                    INSERT INTO report_photos(id, report_id, storage_key, content_type, file_size, created_at)
                    VALUES (?, ?, ?, ?, ?, ?)
                    """,
                    (
                        "d" * 32,
                        photo_report["id"],
                        DEMO_PHOTO_KEY,
                        content_type,
                        len(image_data),
                        now.isoformat(timespec="seconds"),
                    ),
                )


def remove_demo_data():
    if not Path(DATABASE_PATH).exists():
        return
    with database.database_connection(DATABASE_PATH) as connection:
        placeholders = ",".join("?" for _ in DEMO_REPORT_PROTOCOLS)
        report_rows = connection.execute(
            f"""
            SELECT r.id, p.storage_key FROM reports r
            LEFT JOIN report_photos p ON p.report_id = r.id
            WHERE r.protocol IN ({placeholders}) AND r.user_id IN (?, ?)
            """,
            (*DEMO_REPORT_PROTOCOLS, *DEMO_CITIZEN_IDS),
        ).fetchall()
        connection.execute(
            f"DELETE FROM reports WHERE protocol IN ({placeholders}) AND user_id IN (?, ?)",
            (*DEMO_REPORT_PROTOCOLS, *DEMO_CITIZEN_IDS),
        )
        for user_id in (*DEMO_CITIZEN_IDS, DEMO_ADMIN_ID):
            remaining = connection.execute(
                "SELECT 1 FROM reports WHERE user_id = ? LIMIT 1",
                (user_id,),
            ).fetchone()
            if not remaining:
                connection.execute("DELETE FROM users WHERE id = ?", (user_id,))

    for row in report_rows:
        storage_key = row["storage_key"]
        if not storage_key:
            continue
        image_path = (UPLOAD_ROOT / storage_key).resolve()
        if UPLOAD_ROOT.resolve() in image_path.parents:
            with database.database_connection(DATABASE_PATH) as connection:
                still_referenced = connection.execute(
                    "SELECT 1 FROM report_photos WHERE storage_key = ?",
                    (storage_key,),
                ).fetchone()
            if not still_referenced:
                image_path.unlink(missing_ok=True)


def main():
    if len(sys.argv) > 1 and sys.argv[1] == "demo-seed":
        try:
            seed_demo_data()
        except (sqlite3.Error, ValueError, RuntimeError) as error:
            raise SystemExit(f"Não foi possível preparar a demonstração: {error}") from error
        print("Dados demonstrativos preparados; os 48 locais do mapa foram preservados.")
        print("Administrador: demo.admin@example.test")
        print("Cidadã: demo.cidadao@example.test")
        print("Cidadão: demo.cidadao2@example.test")
        print(f"Senha das contas demonstrativas: {DEMO_USER_PASSWORD}")
        return
    if len(sys.argv) > 1 and sys.argv[1] == "demo-cleanup":
        try:
            remove_demo_data()
        except sqlite3.Error as error:
            raise SystemExit(f"Não foi possível remover os dados demonstrativos: {error}") from error
        print("Dados de apresentação removidos; dados reais e locais do mapa foram preservados.")
        return
    if len(sys.argv) > 1 and sys.argv[1] == "create-admin":
        if len(sys.argv) != 3:
            raise SystemExit("Uso: python3 server.py create-admin <email>")
        initialize_database(DATABASE_PATH)
        password = getpass("Nova senha administrativa (mínimo 8 caracteres): ")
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
