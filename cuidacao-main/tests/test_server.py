import gzip
import json
import sqlite3
import tempfile
import threading
import unittest
from http.server import ThreadingHTTPServer
from io import BytesIO
from pathlib import Path
from http.cookiejar import CookieJar
from urllib.error import HTTPError
from urllib.request import HTTPCookieProcessor, Request, build_opener, urlopen
from urllib.parse import quote
from unittest.mock import patch

from PIL import Image

import database
import server


class DatabaseTests(unittest.TestCase):
    def test_seed_is_synchronized_and_locations_are_queryable(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "test.sqlite"
            database.initialize_database(db_path)
            first_result = database.list_locations(db_path)
            self.assertEqual(len(first_result), 48)
            self.assertEqual(sum(location["category_id"] == "cat-3" for location in first_result), 15)
            self.assertTrue(all(isinstance(location["opening_hours"], dict) for location in first_result))
            self.assertTrue(all(isinstance(location["services"], list) for location in first_result))
            pereque_ubsa = next(
                location for location in first_result
                if location["id"] == "loc-pereque-1"
            )
            self.assertEqual(pereque_ubsa["avg_wait_time"], 4.5)
            self.assertEqual(pereque_ubsa["avg_accessibility"], 5)
            self.assertEqual(pereque_ubsa["avg_humanized_care"], 5)
            self.assertEqual(pereque_ubsa["total_reviews"], 2)

            with sqlite3.connect(db_path) as connection:
                connection.execute(
                    "UPDATE map_locations SET name = ? WHERE id = ?",
                    ("Nome atualizado", "loc-pereque-1"),
                )
            database.initialize_database(db_path)

            updated = next(
                location for location in database.list_locations(db_path)
                if location["id"] == "loc-pereque-1"
            )
            self.assertEqual(updated["name"], "USAFA Perequê (Unidade de Saúde da Família do Perequê)")

    def test_upgrades_old_database_and_removes_previous_demo_points(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "old.sqlite"
            with sqlite3.connect(db_path) as connection:
                connection.executescript(
                    """
                    CREATE TABLE map_locations (
                      id TEXT PRIMARY KEY,
                      name TEXT NOT NULL,
                      category TEXT NOT NULL CHECK (category IN ('saude', 'ambiental', 'animal', 'popular')),
                      badge TEXT NOT NULL,
                      color TEXT NOT NULL,
                      latitude REAL NOT NULL,
                      longitude REAL NOT NULL,
                      description TEXT NOT NULL,
                      address TEXT NOT NULL,
                      contact TEXT NOT NULL,
                      hours TEXT NOT NULL
                    );
                    INSERT INTO map_locations VALUES (
                      'ong-saude-litoral', 'Ponto antigo', 'saude', 'ONG',
                      '#159947', -23.99, -46.25, '', '', '', ''
                    );
                    PRAGMA user_version = 1;
                    """
                )

            database.initialize_database(db_path)
            locations = database.list_locations(db_path)
            ids = {location["id"] for location in locations}
            self.assertEqual(len(locations), 48)
            self.assertNotIn("ong-saude-litoral", ids)
            migrated_location = next(
                location for location in locations
                if location["id"] == "loc-pereque-1"
            )
            self.assertEqual(migrated_location["avg_accessibility"], 5)

    def test_mobile_coordinate_migration_preserves_existing_reports(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "legacy.sqlite"
            with sqlite3.connect(db_path) as connection:
                connection.executescript(
                    """
                    CREATE TABLE users (
                      id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL UNIQUE,
                      neighborhood TEXT NOT NULL DEFAULT '', password_hash TEXT NOT NULL,
                      role TEXT NOT NULL DEFAULT 'citizen', created_at TEXT NOT NULL
                    );
                    CREATE TABLE reports (
                      id INTEGER PRIMARY KEY AUTOINCREMENT, protocol TEXT NOT NULL UNIQUE,
                      user_id TEXT NOT NULL REFERENCES users(id), category TEXT NOT NULL,
                      incident_type TEXT NOT NULL, location TEXT NOT NULL, description TEXT NOT NULL,
                      created_at TEXT NOT NULL, status TEXT NOT NULL
                    );
                    INSERT INTO users VALUES ('u1', 'Pessoa', 'pessoa@example.test', '', 'hash', 'citizen', 'agora');
                    INSERT INTO reports(protocol, user_id, category, incident_type, location, description, created_at, status)
                    VALUES ('DEN-ANTIGO', 'u1', 'ambiental', 'Descarte irregular', 'Rua antiga', 'Registro que deve permanecer.', 'agora', 'recebida');
                    """
                )

            database.initialize_database(db_path)

            with sqlite3.connect(db_path) as connection:
                report = connection.execute(
                    "SELECT protocol, location, description, latitude, longitude FROM reports"
                ).fetchone()
                schema_version = connection.execute("PRAGMA user_version").fetchone()[0]
            self.assertEqual(report, ("DEN-ANTIGO", "Rua antiga", "Registro que deve permanecer.", None, None))
            self.assertEqual(schema_version, 4)


class ApiTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.db_path = Path(self.temp_dir.name) / "api.sqlite"
        database.initialize_database(self.db_path)
        self.server = ThreadingHTTPServer(("127.0.0.1", 0), server.CuidacaoRequestHandler)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.base_url = f"http://127.0.0.1:{self.server.server_port}"
        self.database_path_patch = patch.object(server, "DATABASE_PATH", self.db_path)
        self.database_path_patch.start()
        self.upload_path_patch = patch.object(
            server, "UPLOAD_ROOT", Path(self.temp_dir.name) / "uploads"
        )
        self.upload_path_patch.start()
        self.opener = self.make_opener()

    def tearDown(self):
        self.upload_path_patch.stop()
        self.database_path_patch.stop()
        self.server.shutdown()
        self.server.server_close()
        self.thread.join()
        self.temp_dir.cleanup()

    @staticmethod
    def make_opener():
        return build_opener(HTTPCookieProcessor(CookieJar()))

    def request(self, opener, path, method="GET", payload=None, headers=None, body=None, content_type=None):
        request_headers = dict(headers or {})
        if payload is not None:
            body = json.dumps(payload).encode("utf-8")
            request_headers["Content-Type"] = "application/json"
        if content_type:
            request_headers["Content-Type"] = content_type
        request = Request(
            f"{self.base_url}{path}",
            data=body,
            headers=request_headers,
            method=method,
        )
        try:
            with opener.open(request) as response:
                response_body = response.read()
                content = (
                    json.loads(response_body)
                    if "application/json" in response.headers.get("Content-Type", "")
                    else response_body
                )
                return response.status, content, response.headers
        except HTTPError as error:
            body = error.read()
            content = json.loads(body) if "application/json" in error.headers.get("Content-Type", "") else body
            error.close()
            return error.code, content, error.headers

    def register_user(self, opener=None, email="citizen@example.test", name="Pessoa Cidadã"):
        opener = opener or self.opener
        status, payload, _ = self.request(
            opener,
            "/api/v1/auth/register",
            method="POST",
            payload={
                "name": name,
                "email": email,
                "neighborhood": "Perequê",
                "password": "senha-segura-123",
                "privacyConsent": True,
                "adultDeclared": True,
            },
        )
        self.assertEqual(status, 201, payload)
        return payload

    @staticmethod
    def png_image(width=1, height=1):
        image = Image.new("RGB", (width, height), color=(72, 143, 92))
        buffer = BytesIO()
        image.save(buffer, format="PNG")
        return buffer.getvalue()

    @staticmethod
    def multipart_report(photo=None, coordinates=None):
        boundary = "CuidacaoBoundary7MA4YWxkTrZu0gW"
        fields = {
            "category": "ambiental",
            "incident_type": "Descarte irregular de resíduos sólidos ou entulho",
            "location": "Rua de teste, bairro Paecara próximo à praça",
            "description": "Há resíduos acumulados bloqueando a passagem de pedestres.",
        }
        if coordinates:
            fields["latitude"], fields["longitude"] = coordinates
        parts = []
        for name, value in fields.items():
            parts.append(
                f"--{boundary}\r\nContent-Disposition: form-data; name=\"{name}\"\r\n\r\n{value}\r\n".encode()
            )
        if photo is not None:
            parts.append(
                f"--{boundary}\r\nContent-Disposition: form-data; name=\"photo\"; filename=\"ignored.png\"\r\nContent-Type: image/png\r\n\r\n".encode()
                + photo
                + b"\r\n"
            )
        parts.append(f"--{boundary}--\r\n".encode())
        return b"".join(parts), f"multipart/form-data; boundary={boundary}"

    def create_report(self, csrf_token, photo=None, opener=None, headers=None, coordinates=None):
        opener = opener or self.opener
        body, content_type = self.multipart_report(photo, coordinates)
        request_headers = {"X-CSRF-Token": csrf_token, **(headers or {})}
        return self.request(
            opener,
            "/api/v1/reports",
            method="POST",
            body=body,
            content_type=content_type,
            headers=request_headers,
        )

    def test_locations_endpoint_returns_seeded_data(self):
        with urlopen(f"{self.base_url}/api/v1/locations") as response:
            payload = json.load(response)

        self.assertEqual(payload["status"], "success")
        self.assertEqual(payload["count"], 48)
        self.assertTrue(any(item["category_id"] == "cat-6" for item in payload["data"]))
        self.assertTrue(any(item["icon_type"] == "recycle" for item in payload["data"]))
        location = next(item for item in payload["data"] if item["id"] == "loc-pereque-1")
        self.assertEqual(location["avg_wait_time"], 4.5)
        self.assertEqual(location["avg_accessibility"], 5)
        self.assertEqual(location["avg_humanized_care"], 5)

    def test_unknown_api_endpoint_returns_json_404(self):
        with self.assertRaises(HTTPError) as error:
            urlopen(f"{self.base_url}/api/v1/unknown")

        self.assertEqual(error.exception.code, 404)
        payload = json.loads(error.exception.read())
        error.exception.close()
        self.assertEqual(payload["status"], "error")

    def test_mobile_geo_routes_use_local_catalog_and_google_is_explicitly_disabled(self):
        with urlopen(f"{self.base_url}/api/v1/geo/search?q={quote('Perequê')}") as response:
            search = json.load(response)
        self.assertEqual(search["status"], "success")
        self.assertEqual(search["provider"], "catalogo-local")
        self.assertTrue(search["results"])
        self.assertIn("displayName", search["results"][0])

        with urlopen(f"{self.base_url}/api/v1/geo/reverse?lat=-23.9368&lng=-46.1825") as response:
            reverse = json.load(response)
        self.assertEqual(reverse["status"], "success")
        self.assertFalse(reverse["precise"])
        self.assertIn("displayName", reverse)

        with urlopen(f"{self.base_url}/api/v1/auth/google/config") as response:
            google = json.load(response)
        self.assertEqual(google, {
            "status": "success",
            "enabled": False,
            "message": "Login Google não está configurado neste backend.",
        })

    def test_mobile_reviews_are_reported_as_unavailable(self):
        request = Request(
            f"{self.base_url}/api/v1/locations/loc-pereque-1/reviews",
            data=b"{}",
            headers={"Content-Type": "application/json"},
            method="POST",
        )
        with self.assertRaises(HTTPError) as error:
            urlopen(request)
        self.assertEqual(error.exception.code, 501)
        payload = json.loads(error.exception.read())
        error.exception.close()
        self.assertIn("não estão disponíveis", payload["message"])

    def test_homepage_uses_the_site_map_not_an_embedded_project(self):
        with urlopen(self.base_url) as response:
            page = response.read().decode("utf-8")

        self.assertIn('class="app-layout"', page)
        self.assertIn('id="homeNewsList"', page)
        self.assertIn('id="headerProfileBtn"', page)
        self.assertIn('id="a11ySyncStatus"', page)
        self.assertIn('id="mobile-map"', page)
        self.assertIn('id="mapProximityInput"', page)
        self.assertIn('id="mapBairroFilter"', page)
        self.assertIn('id="navAdminUsers"', page)
        self.assertIn('id="screen-admin-usuarios"', page)
        self.assertIn('id="btnMapBaseLayer"', page)
        self.assertIn('href="manifest.json"', page)
        self.assertIn('id="denunciaCepDropdown"', page)
        self.assertIn("Perequê", page)
        self.assertIn('style.css?v=20261202-v8', page)
        self.assertIn('script.js?v=20261202-v8', page)
        self.assertIn('id="registerTermsSheet"', page)
        self.assertNotIn('id="kaue-map-frame"', page)
        self.assertNotIn("Ecossistema Integrado", page)
        self.assertNotIn("mobile-device", page)

    def test_static_assets_headers_cache_and_gzip(self):
        # 1) HTML raiz com e sem gzip
        with urlopen(self.base_url) as raw_resp:
            raw_html = raw_resp.read()
            self.assertEqual(raw_resp.status, 200)
            self.assertEqual(raw_resp.headers.get("Content-Type"), "text/html; charset=utf-8")
            self.assertEqual(raw_resp.headers.get("Cache-Control"), "no-cache")
            self.assertIn("Accept-Encoding", raw_resp.headers.get("Vary", ""))
            self.assertIsNone(raw_resp.headers.get("Content-Encoding"))

        gz_req = Request(self.base_url, headers={"Accept-Encoding": "gzip"})
        with urlopen(gz_req) as gz_resp:
            gz_bytes = gz_resp.read()
            self.assertEqual(gz_resp.status, 200)
            self.assertEqual(gz_resp.headers.get("Content-Encoding"), "gzip")
            self.assertLess(len(gz_bytes), len(raw_html))
            self.assertEqual(gzip.decompress(gz_bytes), raw_html)

        # 2) manifest.json
        with urlopen(f"{self.base_url}/manifest.json") as resp:
            self.assertEqual(resp.status, 200)
            self.assertEqual(resp.headers.get("Content-Type"), "application/json; charset=utf-8")
            self.assertEqual(resp.headers.get("Cache-Control"), "no-cache")
            manifest = json.loads(resp.read().decode("utf-8"))
            self.assertEqual(manifest["display"], "standalone")

        # 3) CSS e JS versionados com gzip + cache 3600s
        for asset, expected_ct in (
            ("/style.css?v=20261202", "text/css; charset=utf-8"),
            ("/script.js?v=20261202", "application/javascript; charset=utf-8"),
        ):
            req = Request(f"{self.base_url}{asset}", headers={"Accept-Encoding": "gzip"})
            with urlopen(req) as resp:
                self.assertEqual(resp.status, 200)
                self.assertEqual(resp.headers.get("Content-Type"), expected_ct)
                self.assertEqual(resp.headers.get("Cache-Control"), "public, max-age=3600")
                self.assertEqual(resp.headers.get("Content-Encoding"), "gzip")
                self.assertGreater(len(gzip.decompress(resp.read())), 1024)

        # 4) Ícone PNG com cache 86400s e sem gzip
        req_icon = Request(f"{self.base_url}/icons/icon-192.png", headers={"Accept-Encoding": "gzip"})
        with urlopen(req_icon) as resp:
            self.assertEqual(resp.status, 200)
            self.assertEqual(resp.headers.get("Content-Type"), "image/png")
            self.assertEqual(resp.headers.get("Cache-Control"), "public, max-age=86400")
            self.assertIsNone(resp.headers.get("Content-Encoding"))
            self.assertTrue(resp.read().startswith(b"\x89PNG"))

        # 5) API > 1KB (/api/v1/locations) comprimida com gzip e Cache-Control no-cache
        req_api = Request(f"{self.base_url}/api/v1/locations", headers={"Accept-Encoding": "gzip"})
        with urlopen(req_api) as resp:
            self.assertEqual(resp.status, 200)
            self.assertEqual(resp.headers.get("Content-Encoding"), "gzip")
            self.assertIn("no-cache", resp.headers.get("Cache-Control", ""))
            payload = json.loads(gzip.decompress(resp.read()).decode("utf-8"))
            self.assertEqual(payload["status"], "success")
            self.assertEqual(payload["count"], 48)

        # 6) Path traversal em /icons/ bloqueado
        with self.assertRaises(HTTPError) as error:
            urlopen(f"{self.base_url}/icons/../server.py")
        self.assertEqual(error.exception.code, 404)
        error.exception.close()

    def test_server_exposes_only_public_files(self):
        for path in (
            "/server.py",
            "/database.py",
            "/data/locations.json",
            "/data/cuidacao.sqlite",
            "/data/uploads/",
        ):
            with self.subTest(path=path):
                with self.assertRaises(HTTPError) as error:
                    urlopen(f"{self.base_url}{path}")

                self.assertEqual(error.exception.code, 404)
                error.exception.close()

    def test_create_admin_cli_and_admin_role(self):
        with patch.object(server.sys, "argv", ["server.py", "create-admin", "admin@example.test"]), patch.object(
            server, "getpass", side_effect=["admin-safe-password-123", "admin-safe-password-123"]
        ):
            server.main()

        admin_opener = self.make_opener()
        status, _, _ = self.request(
            admin_opener,
            "/api/v1/auth/login",
            method="POST",
            payload={"email": "admin@example.test", "password": "admin-safe-password-123"},
        )
        self.assertEqual(status, 200)
        status, _, _ = self.request(admin_opener, "/api/v1/reports")
        self.assertEqual(status, 200)

    def test_admin_assets_are_public_but_admin_api_requires_role(self):
        for path in ("/admin.html", "/admin.js"):
            with self.subTest(path=path):
                with urlopen(f"{self.base_url}{path}") as response:
                    self.assertEqual(response.status, 200)

        status, _, _ = self.request(self.opener, "/api/v1/reports")
        self.assertEqual(status, 401)

    def test_registration_login_session_logout_and_duplicate_account(self):
        registration = self.register_user()
        self.assertEqual(registration["user"]["role"], "citizen")
        self.assertTrue(registration["token"])

        status, profile, _ = self.request(self.opener, "/api/v1/auth/me")
        self.assertEqual(status, 200)
        self.assertEqual(profile["user"]["email"], "citizen@example.test")

        status, duplicate, _ = self.request(
            self.opener,
            "/api/v1/auth/register",
            method="POST",
            payload={
                "name": "Pessoa Cidadã",
                "email": "CITIZEN@example.test",
                "neighborhood": "Perequê",
                "password": "senha-segura-123",
                "privacyConsent": True,
                "adultDeclared": True,
            },
        )
        self.assertEqual(status, 409)

        status, _, _ = self.request(
            self.opener,
            "/api/v1/auth/logout",
            method="POST",
            headers={"X-CSRF-Token": registration["csrfToken"]},
        )
        self.assertEqual(status, 200)
        status, _, _ = self.request(self.opener, "/api/v1/auth/me")
        self.assertEqual(status, 401)

    def test_mobile_bearer_session_cors_and_report_coordinates(self):
        registration = self.register_user()
        mobile_headers = {
            "Authorization": f"Bearer {registration['token']}",
            "Origin": "https://localhost",
            "Sec-Fetch-Site": "cross-site",
        }

        status, profile, response_headers = self.request(
            self.make_opener(),
            "/api/v1/auth/me",
            headers=mobile_headers,
        )
        self.assertEqual(status, 200)
        self.assertEqual(profile["user"]["id"], registration["user"]["id"])
        self.assertEqual(response_headers["Access-Control-Allow-Origin"], "https://localhost")

        status, _, preflight_headers = self.request(
            self.make_opener(),
            "/api/v1/reports",
            method="OPTIONS",
            headers={"Origin": "https://localhost"},
        )
        self.assertEqual(status, 204)
        self.assertIn("Authorization", preflight_headers["Access-Control-Allow-Headers"])

        status, created, _ = self.create_report(
            registration["csrfToken"],
            headers=mobile_headers,
            coordinates=("-23.9368", "-46.1825"),
            opener=self.make_opener(),
        )
        self.assertEqual(status, 201, created)
        self.assertEqual(created["data"]["latitude"], -23.9368)
        self.assertEqual(created["data"]["longitude"], -46.1825)

    def test_registration_accepts_eight_character_password_and_rejects_shorter(self):
        status, response, _ = self.request(
            self.opener,
            "/api/v1/auth/register",
            method="POST",
            payload={
                "name": "Pessoa Cidadã",
                "email": "eight-char@example.test",
                "neighborhood": "Perequê",
                "password": "12345678",
                "privacyConsent": True,
                "adultDeclared": True,
            },
        )
        self.assertEqual(status, 201, response)

        status, response, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/register",
            method="POST",
            payload={
                "name": "Outra Pessoa",
                "email": "short-pass@example.test",
                "neighborhood": "Perequê",
                "password": "12345",
                "privacyConsent": True,
                "adultDeclared": True,
            },
        )
        self.assertEqual(status, 400)
        self.assertIn("6 e 128", response["message"])

    def test_admin_creation_requires_at_least_eight_character_password(self):
        with self.assertRaisesRegex(ValueError, "8 e 128"):
            server.create_admin("short-admin@example.test", "1234567")
        server.create_admin("eight-admin@example.test", "12345678")

    def test_login_rejects_bad_credentials_and_limits_repeated_attempts(self):
        self.register_user()
        invalid_payload = {"email": "citizen@example.test", "password": "wrong-password"}
        for attempt in range(5):
            status, _, _ = self.request(
                self.opener,
                "/api/v1/auth/login",
                method="POST",
                payload=invalid_payload,
            )
            self.assertEqual(status, 401, f"attempt {attempt + 1}")
        status, _, _ = self.request(
            self.opener,
            "/api/v1/auth/login",
            method="POST",
            payload=invalid_payload,
        )
        self.assertEqual(status, 429)

    def test_reports_are_persisted_private_and_photos_are_protected(self):
        registration = self.register_user()
        png = self.png_image()
        status, created, _ = self.create_report(registration["csrfToken"], png)
        self.assertEqual(status, 201, created)
        report = created["data"]
        self.assertRegex(report["protocol"], r"^DEN-\d{4}-[A-F0-9]{10}$")
        self.assertEqual(report["status"], "recebida")
        self.assertEqual(len(report["history"]), 1)
        self.assertEqual(len(report["photos"]), 1)

        status, own_reports, _ = self.request(self.opener, "/api/v1/reports")
        self.assertEqual(status, 200)
        self.assertEqual(own_reports["count"], 1)
        status, image, headers = self.request(self.opener, report["photos"][0]["url"])
        self.assertEqual(status, 200)
        self.assertEqual(headers["Content-Type"], "image/png")
        self.assertEqual(image, png)

        second_opener = self.make_opener()
        second_user = self.register_user(
            second_opener, "second@example.test", "Outra Pessoa"
        )
        status, _, _ = self.request(
            second_opener,
            f"/api/v1/reports/{report['protocol']}",
        )
        self.assertEqual(status, 404)
        status, _, _ = self.request(
            second_opener,
            report["photos"][0]["url"],
        )
        self.assertEqual(status, 404)
        status, second_reports, _ = self.request(second_opener, "/api/v1/reports")
        self.assertEqual(status, 200)
        # Outros moradores veem ocorrências públicas no mapa com máscara LGPD e sem fotos privadas
        self.assertEqual(second_reports["count"], 1)
        self.assertEqual(second_reports["data"][0]["author_email"], "")
        self.assertEqual(second_reports["data"][0]["photos"], [])
        self.assertTrue(second_reports["data"][0]["location_masked"])
        self.assertNotEqual(second_user["user"]["id"], registration["user"]["id"])

        server.create_admin("admin-photo@example.test", "admin-safe-password-123")
        admin_opener = self.make_opener()
        status, _, _ = self.request(
            admin_opener,
            "/api/v1/auth/login",
            method="POST",
            payload={"email": "admin-photo@example.test", "password": "admin-safe-password-123"},
        )
        self.assertEqual(status, 200)
        status, admin_image, _ = self.request(admin_opener, report["photos"][0]["url"])
        self.assertEqual(status, 200)
        self.assertEqual(admin_image, png)

    def test_repeated_reports_are_rate_limited(self):
        registration = self.register_user()
        for attempt in range(server.REPORT_SUBMISSION_LIMIT):
            status, _, _ = self.create_report(registration["csrfToken"])
            self.assertEqual(status, 201, f"submission {attempt + 1}")
        status, payload, _ = self.create_report(registration["csrfToken"])
        self.assertEqual(status, 429)
        self.assertIn("Aguarde 5 minutos", payload["message"])

    def test_report_upload_rejects_invalid_image_and_csrf(self):
        registration = self.register_user()
        status, _, _ = self.create_report(registration["csrfToken"], b"<svg></svg>")
        self.assertEqual(status, 415)

        status, _, _ = self.create_report("invalid-token")
        self.assertEqual(status, 403)

    def test_admin_can_change_only_status_and_generates_history_and_notification(self):
        citizen = self.register_user()
        status, created, _ = self.create_report(citizen["csrfToken"])
        self.assertEqual(status, 201)
        protocol = created["data"]["protocol"]

        server.create_admin("admin@example.test", "admin-safe-password-123")
        admin_opener = self.make_opener()
        status, admin_login, _ = self.request(
            admin_opener,
            "/api/v1/auth/login",
            method="POST",
            payload={
                "email": "admin@example.test",
                "password": "admin-safe-password-123",
            },
        )
        self.assertEqual(status, 200)
        csrf = admin_login["csrfToken"]

        status, _, _ = self.request(
            self.opener,
            f"/api/v1/admin/reports/{protocol}/status",
            method="PATCH",
            payload={"status": "concluida"},
            headers={"X-CSRF-Token": citizen["csrfToken"]},
        )
        self.assertEqual(status, 403)

        status, _, _ = self.request(
            admin_opener,
            f"/api/v1/admin/reports/{protocol}/status",
            method="PATCH",
            payload={"status": "em_analise", "description": "alteração indevida"},
            headers={"X-CSRF-Token": csrf},
        )
        self.assertEqual(status, 400)

        status, updated, _ = self.request(
            admin_opener,
            f"/api/v1/admin/reports/{protocol}/status",
            method="PATCH",
            payload={"status": "em_analise"},
            headers={"X-CSRF-Token": csrf},
        )
        self.assertEqual(status, 200)
        self.assertEqual(updated["data"]["status"], "em_analise")
        self.assertEqual(len(updated["data"]["history"]), 2)

        status, filtered, _ = self.request(
            admin_opener,
            "/api/v1/reports?neighborhood=Paecara",
        )
        self.assertEqual(status, 200)
        self.assertEqual(filtered["count"], 1)
        status, filtered, _ = self.request(
            admin_opener,
            "/api/v1/reports?neighborhood=Ast%C3%BArias",
        )
        self.assertEqual(status, 200)
        self.assertEqual(filtered["count"], 0)

        status, notifications, _ = self.request(self.opener, "/api/v1/notifications")
        self.assertEqual(status, 200)
        self.assertTrue(any("Em análise" in item["message"] for item in notifications["data"]))
        unread = next(item for item in notifications["data"] if item["read_at"] is None)
        status, _, _ = self.request(
            self.opener,
            f"/api/v1/notifications/{unread['id']}/read",
            method="POST",
            headers={"X-CSRF-Token": citizen["csrfToken"]},
        )
        self.assertEqual(status, 200)
        status, notifications, _ = self.request(self.opener, "/api/v1/notifications")
        self.assertEqual(status, 200)
        self.assertTrue(
            next(item for item in notifications["data"] if item["id"] == unread["id"])["read_at"]
        )

    def test_cross_origin_mutation_is_rejected(self):
        status, _, _ = self.request(
            self.opener,
            "/api/v1/auth/register",
            method="POST",
            payload={
                "name": "Pessoa Cidadã",
                "email": "origin@example.test",
                "neighborhood": "Perequê",
                "password": "senha-segura-123",
                "privacyConsent": True,
                "adultDeclared": True,
            },
            headers={"Origin": "https://malicious.example"},
        )
        self.assertEqual(status, 403)

    def test_session_and_reports_survive_server_restart(self):
        registration = self.register_user()
        status, created, _ = self.create_report(registration["csrfToken"])
        self.assertEqual(status, 201)
        protocol = created["data"]["protocol"]

        self.server.shutdown()
        self.server.server_close()
        self.thread.join()
        self.server = ThreadingHTTPServer(("127.0.0.1", 0), server.CuidacaoRequestHandler)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()
        self.base_url = f"http://127.0.0.1:{self.server.server_port}"

        status, profile, _ = self.request(self.opener, "/api/v1/auth/me")
        self.assertEqual(status, 200)
        self.assertEqual(profile["user"]["email"], "citizen@example.test")
        status, reports, _ = self.request(self.opener, "/api/v1/reports")
        self.assertEqual(status, 200)
        self.assertEqual(reports["data"][0]["protocol"], protocol)

    def test_demo_seed_is_idempotent_and_cleanup_preserves_map(self):
        server.seed_demo_data()
        with sqlite3.connect(self.db_path) as connection:
            initial_users = connection.execute(
                "SELECT COUNT(*) FROM users WHERE id LIKE 'demo-%'"
            ).fetchone()[0]
            initial_reports = connection.execute(
                "SELECT COUNT(*) FROM reports WHERE protocol LIKE 'DEMO-PRESENTATION-%'"
            ).fetchone()[0]
            locations = connection.execute("SELECT COUNT(*) FROM map_locations").fetchone()[0]
        self.assertEqual(initial_users, 3)
        self.assertEqual(initial_reports, 3)
        self.assertEqual(locations, 48)
        self.assertTrue((server.UPLOAD_ROOT / server.DEMO_PHOTO_KEY).is_file())

        server.seed_demo_data()
        with sqlite3.connect(self.db_path) as connection:
            self.assertEqual(
                connection.execute(
                    "SELECT COUNT(*) FROM users WHERE id LIKE 'demo-%'"
                ).fetchone()[0],
                initial_users,
            )
            self.assertEqual(
                connection.execute(
                    "SELECT COUNT(*) FROM reports WHERE protocol LIKE 'DEMO-PRESENTATION-%'"
                ).fetchone()[0],
                initial_reports,
            )

        server.remove_demo_data()
        with sqlite3.connect(self.db_path) as connection:
            self.assertEqual(connection.execute("SELECT COUNT(*) FROM map_locations").fetchone()[0], 48)
            self.assertEqual(
                connection.execute(
                    "SELECT COUNT(*) FROM reports WHERE protocol LIKE 'DEMO-PRESENTATION-%'"
                ).fetchone()[0],
                0,
            )
        self.assertFalse((server.UPLOAD_ROOT / server.DEMO_PHOTO_KEY).exists())

    def test_report_edit_and_delete_permissions_author_other_and_admin(self):
        author_opener = self.make_opener()
        author_data = self.register_user(author_opener, email="autor@example.test")
        author_csrf = author_data["csrfToken"]

        other_opener = self.make_opener()
        other_data = self.register_user(other_opener, email="outro@example.test")
        other_csrf = other_data["csrfToken"]

        server.create_admin("admin@cuidacao.org.br", "AdminSeguro2026!")
        admin_opener = self.make_opener()
        status, admin_login, _ = self.request(
            admin_opener,
            "/api/v1/auth/login",
            method="POST",
            payload={"email": "admin@cuidacao.org.br", "password": "AdminSeguro2026!"},
        )
        self.assertEqual(status, 200)
        admin_csrf = admin_login["csrfToken"]

        status, created, _ = self.request(
            author_opener,
            "/api/v1/reports",
            method="POST",
            headers={"X-CSRF-Token": author_csrf},
            payload={
                "category": "ambiental",
                "incident_type": "Descarte irregular de resíduos sólidos ou entulho",
                "location": "11460-100 Avenida Oswaldo Cruz - Parque Estuário, Guarujá/SP",
                "neighborhood": "Parque Estuário",
                "description": "Entulho acumulado na esquina da avenida principal.",
            },
        )
        self.assertEqual(status, 201, created)
        protocol = created["data"]["protocol"]

        # Author can edit via PUT without duplicating protocol
        status, updated, _ = self.request(
            author_opener,
            f"/api/v1/reports/{protocol}",
            method="PUT",
            headers={"X-CSRF-Token": author_csrf},
            payload={
                "description": "Descrição atualizada pelo autor sem duplicar protocolo.",
                "neighborhood": "Perequê",
            },
        )
        self.assertEqual(status, 200, updated)
        self.assertEqual(updated["data"]["protocol"], protocol)
        self.assertEqual(updated["data"]["neighborhood"], "Perequê")

        # Another non-admin user gets 403 on PUT, PATCH, and DELETE
        for verb in ("PUT", "PATCH"):
            status, _, _ = self.request(
                other_opener,
                f"/api/v1/reports/{protocol}",
                method=verb,
                headers={"X-CSRF-Token": other_csrf},
                payload={"description": "Tentativa indevida de edição."},
            )
            self.assertEqual(status, 403)
        status, _, _ = self.request(
            other_opener,
            f"/api/v1/reports/{protocol}",
            method="DELETE",
            headers={"X-CSRF-Token": other_csrf},
        )
        self.assertEqual(status, 403)

        # Admin can edit and delete ANY report
        status, admin_edited, _ = self.request(
            admin_opener,
            f"/api/v1/reports/{protocol}",
            method="PATCH",
            headers={"X-CSRF-Token": admin_csrf},
            payload={"description": "Ajustado pela moderação administrativa.", "status": "em_analise"},
        )
        self.assertEqual(status, 200, admin_edited)
        self.assertEqual(admin_edited["data"]["status"], "em_analise")

        status, _, _ = self.request(
            admin_opener,
            f"/api/v1/reports/{protocol}",
            method="DELETE",
            headers={"X-CSRF-Token": admin_csrf},
        )
        self.assertEqual(status, 200)

    def test_mural_crud_and_permissions_author_other_and_admin(self):
        author_opener = self.make_opener()
        author_data = self.register_user(author_opener, email="muralautor@example.test")
        author_csrf = author_data["csrfToken"]

        other_opener = self.make_opener()
        other_data = self.register_user(other_opener, email="muraloutro@example.test")
        other_csrf = other_data["csrfToken"]

        server.create_admin("admin@cuidacao.org.br", "AdminSeguro2026!")
        admin_opener = self.make_opener()
        status, admin_login, _ = self.request(
            admin_opener,
            "/api/v1/auth/login",
            method="POST",
            payload={"email": "admin@cuidacao.org.br", "password": "AdminSeguro2026!"},
        )
        self.assertEqual(status, 200)
        admin_csrf = admin_login["csrfToken"]

        status, created, _ = self.request(
            author_opener,
            "/api/v1/mural",
            method="POST",
            headers={"X-CSRF-Token": author_csrf},
            payload={
                "tema": "Preservação Ambiental",
                "bairro": "Perequê",
                "texto": "Mutirão de limpeza da praia do Perequê neste sábado às 9h.",
            },
        )
        self.assertEqual(status, 201, created)
        post_id = created["data"]["id"]

        # Author edits own post via PUT without duplicating
        status, edited, _ = self.request(
            author_opener,
            f"/api/v1/mural/{post_id}",
            method="PUT",
            headers={"X-CSRF-Token": author_csrf},
            payload={"texto": "Mutirão atualizado para domingo às 8h30.", "bairro": "Perequê"},
        )
        self.assertEqual(status, 200, edited)
        self.assertEqual(edited["data"]["id"], post_id)
        self.assertIn("domingo", edited["data"]["texto"])

        # Non-author non-admin gets 403 on PUT, PATCH, DELETE
        for verb in ("PUT", "PATCH"):
            status, _, _ = self.request(
                other_opener,
                f"/api/v1/mural/{post_id}",
                method=verb,
                headers={"X-CSRF-Token": other_csrf},
                payload={"texto": "Alteração não autorizada"},
            )
            self.assertEqual(status, 403)
        status, _, _ = self.request(
            other_opener,
            f"/api/v1/mural/{post_id}",
            method="DELETE",
            headers={"X-CSRF-Token": other_csrf},
        )
        self.assertEqual(status, 403)

        # Admin edits and deletes ANY post
        status, admin_edited, _ = self.request(
            admin_opener,
            f"/api/v1/mural/{post_id}",
            method="PATCH",
            headers={"X-CSRF-Token": admin_csrf},
            payload={"texto": "Revisado pela conta Admin."},
        )
        self.assertEqual(status, 200, admin_edited)
        self.assertEqual(admin_edited["data"]["texto"], "Revisado pela conta Admin.")

        status, listed, _ = self.request(admin_opener, "/api/v1/mural")
        self.assertEqual(status, 200)
        self.assertEqual(listed["count"], 1)

        status, _, _ = self.request(
            admin_opener,
            f"/api/v1/mural/{post_id}",
            method="DELETE",
            headers={"X-CSRF-Token": admin_csrf},
        )
        self.assertEqual(status, 200)

    def test_startup_seed_is_idempotent_and_capacitor_origins_login(self):
        database.initialize_database(self.db_path, seed_defaults=True)
        # Running startup seed a second time must be idempotent
        database.initialize_database(self.db_path, seed_defaults=True)

        with sqlite3.connect(self.db_path) as connection:
            morador_count = connection.execute(
                "SELECT COUNT(*) FROM users WHERE email = 'morador@cuidacao.org.br'"
            ).fetchone()[0]
            admin_count = connection.execute(
                "SELECT COUNT(*) FROM users WHERE email = 'admin@cuidacao.org.br' AND role = 'admin'"
            ).fetchone()[0]
            mural_count = connection.execute("SELECT COUNT(*) FROM community_posts").fetchone()[0]
            reports_count = connection.execute("SELECT COUNT(*) FROM reports").fetchone()[0]
        self.assertEqual(morador_count, 1)
        self.assertEqual(admin_count, 1)
        self.assertEqual(mural_count, 2)
        self.assertEqual(reports_count, 2)

        # Preflight OPTIONS for all required Capacitor + Netlify origins across auth, reports, mural, locations
        for origin in (
            "https://cuidacao.netlify.app",
            "https://localhost",
            "http://localhost",
            "capacitor://localhost",
            "ionic://localhost",
        ):
            for route in ("/api/v1/auth/login", "/api/v1/reports", "/api/v1/mural", "/api/v1/locations"):
                status, _, headers = self.request(
                    self.make_opener(),
                    route,
                    method="OPTIONS",
                    headers={"Origin": origin},
                )
                self.assertEqual(status, 204, f"OPTIONS failed for {origin} on {route}")
                self.assertEqual(headers.get("Access-Control-Allow-Origin"), origin)

        # Simulated APK login with Origin: https://localhost using morador@cuidacao.org.br / cuidacao2026
        apk_opener = self.make_opener()
        status, login_body, headers = self.request(
            apk_opener,
            "/api/v1/auth/login",
            method="POST",
            headers={"Origin": "https://localhost"},
            payload={"email": "morador@cuidacao.org.br", "password": "cuidacao2026"},
        )
        self.assertEqual(status, 200, login_body)
        self.assertEqual(headers.get("Access-Control-Allow-Origin"), "https://localhost")
        self.assertEqual(login_body["user"]["email"], "morador@cuidacao.org.br")
        self.assertTrue(login_body.get("token"))

        # Admin account seeded on startup also logs in with role admin
        status, admin_body, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/login",
            method="POST",
            headers={"Origin": "https://localhost"},
            payload={"email": "admin@cuidacao.org.br", "password": "cuidacao2026"},
        )
        self.assertEqual(status, 200, admin_body)
        self.assertEqual(admin_body["user"]["role"], "admin")

    def test_profile_and_accessibility_preferences_persist_across_relogin(self):
        reg = self.register_user(email="a11y@example.test", name="Dona Maria")
        self.assertIn("accessibility_prefs", reg["user"])
        self.assertEqual(reg["user"]["accessibility_prefs"]["fontSize"], "normal")

        headers = {
            "Authorization": f"Bearer {reg['token']}",
            "X-CSRF-Token": reg["csrfToken"],
        }
        desired_prefs = {
            "fontSize": "xxlarge",
            "letterSpacing": "xwide",
            "wordSpacing": "wide",
            "lineHeight": "relaxed",
            "theme": "high-contrast",
            "highContrast": True,
            "highlightLinks": True,
            "readableFont": True,
            "boldText": True,
            "largeTargets": True,
            "reduceMotion": True,
            "vlibras": False,
        }
        status, pref_body, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/preferences",
            method="PUT",
            headers=headers,
            payload=desired_prefs,
        )
        self.assertEqual(status, 200, pref_body)
        self.assertEqual(pref_body["accessibility_prefs"]["fontSize"], "xxlarge")
        self.assertEqual(pref_body["accessibility_prefs"]["letterSpacing"], "xwide")
        self.assertEqual(pref_body["accessibility_prefs"]["wordSpacing"], "wide")
        self.assertEqual(pref_body["accessibility_prefs"]["theme"], "high-contrast")

        status, prof_body, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/profile",
            method="PUT",
            headers=headers,
            payload={"name": "Dona Maria Silva", "neighborhood": "Perequê"},
        )
        self.assertEqual(status, 200, prof_body)
        self.assertEqual(prof_body["user"]["neighborhood"], "Perequê")

        # Fresh login on a brand-new opener (zero cookies/localStorage)
        fresh_opener = self.make_opener()
        status, login_body, _ = self.request(
            fresh_opener,
            "/api/v1/auth/login",
            method="POST",
            payload={"email": "a11y@example.test", "password": "senha-segura-123"},
        )
        self.assertEqual(status, 200, login_body)
        self.assertEqual(login_body["user"]["name"], "Dona Maria Silva")
        self.assertEqual(login_body["user"]["neighborhood"], "Perequê")
        persisted = login_body["user"]["accessibility_prefs"]
        for key, expected in desired_prefs.items():
            self.assertEqual(persisted[key], expected, f"Mismatch for {key}")

        # GET /api/v1/auth/me also returns persisted preferences
        status, me_body, _ = self.request(
            fresh_opener,
            "/api/v1/auth/me",
            headers={"Authorization": f"Bearer {login_body['token']}"},
        )
        self.assertEqual(status, 200, me_body)
        self.assertEqual(me_body["user"]["accessibility_prefs"]["fontSize"], "xxlarge")

    def test_news_endpoint_returns_cached_metropoles_rss(self):
        sample_rss = b"""<?xml version="1.0" encoding="UTF-8"?>
        <rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/">
          <channel>
            <title>Saude - Metropoles</title>
            <item>
              <title>Campanha de vacinacao amplia horarios em SP</title>
              <link>https://www.metropoles.com/saude/campanha-vacinacao</link>
              <pubDate>Tue, 02 Dec 2026 14:30:00 +0000</pubDate>
              <category>Saude</category>
              <description><![CDATA[<p>Postos funcionam em horario estendido.</p>]]></description>
              <media:content url="https://uploads.metropoles.com/vacina.jpg" />
            </item>
          </channel>
        </rss>"""

        class FakeRssResponse:
            def __enter__(self_inner):
                return self_inner
            def __exit__(self_inner, exc_type, exc, tb):
                return False
            def read(self_inner):
                return sample_rss

        server.NEWS_CACHE["fetched_at"] = 0.0
        server.NEWS_CACHE["items"] = []
        with patch.object(server, "url_urlopen", return_value=FakeRssResponse()) as mocked:
            with urlopen(f"{self.base_url}/api/v1/news") as resp:
                self.assertEqual(resp.status, 200)
                first = json.load(resp)
            self.assertEqual(first["status"], "success")
            self.assertEqual(first["source"], "Metrópoles Saúde")
            self.assertEqual(first["count"], 1)
            self.assertEqual(first["items"][0]["title"], "Campanha de vacinacao amplia horarios em SP")
            self.assertEqual(first["items"][0]["img"], "https://uploads.metropoles.com/vacina.jpg")
            self.assertEqual(mocked.call_count, 1)

            # Second call hits server memory cache without refetching upstream RSS
            with urlopen(f"{self.base_url}/api/v1/news") as resp2:
                second = json.load(resp2)
            self.assertTrue(second["cached"])
            self.assertEqual(mocked.call_count, 1)

    def test_report_creation_always_persists_valid_coordinates_for_map(self):
        reg = self.register_user(email="mapreport@example.test", name="Morador Pereque")
        headers = {
            "Authorization": f"Bearer {reg['token']}",
            "X-CSRF-Token": reg["csrfToken"],
        }
        status, created, _ = self.request(
            self.make_opener(),
            "/api/v1/reports",
            method="POST",
            headers=headers,
            payload={
                "category": "ambiental",
                "incident_type": "Descarte irregular de resíduos sólidos ou entulho",
                "location": "Av. Rio Amazonas, 200",
                "neighborhood": "Perequê",
                "description": "Entulho obstruindo a calçada próximo à esquina principal.",
            },
        )
        self.assertEqual(status, 201, created)
        rep = created["data"]
        self.assertIsNotNone(rep["latitude"])
        self.assertIsNotNone(rep["longitude"])
        self.assertAlmostEqual(rep["latitude"], -23.9364, places=3)
        self.assertAlmostEqual(rep["longitude"], -46.1836, places=3)

        # GET /api/v1/reports returns valid coordinates for all reports
        status, listed, _ = self.request(
            self.make_opener(),
            "/api/v1/reports",
            headers={"Authorization": f"Bearer {reg['token']}"},
        )
        self.assertEqual(status, 200, listed)
        self.assertEqual(listed["count"], 1)
        for item in listed["data"]:
            self.assertIsInstance(item["latitude"], (int, float))
            self.assertIsInstance(item["longitude"], (int, float))

    def test_admin_users_crud_permissions_and_self_protection(self):
        # Temp DBs are not seeded by default; seed the startup admin/morador accounts explicitly.
        database.initialize_database(self.db_path, seed_defaults=True)

        # 1. Unauthenticated -> 401
        status, _, _ = self.request(self.make_opener(), "/api/v1/admin/users")
        self.assertEqual(status, 401)

        # 2. Citizen -> 403
        cit = self.register_user(email="cidadao.teste@example.test", name="Cidadão Teste")
        cit_headers = {
            "Authorization": f"Bearer {cit['token']}",
            "X-CSRF-Token": cit["csrfToken"],
        }
        status, _, _ = self.request(self.make_opener(), "/api/v1/admin/users", headers=cit_headers)
        self.assertEqual(status, 403)
        status, _, _ = self.request(
            self.make_opener(),
            f"/api/v1/admin/users/{cit['user']['id']}",
            method="DELETE",
            headers=cit_headers,
        )
        self.assertEqual(status, 403)

        # Create a report and a mural post owned by citizen so we verify FK-safe user deletion
        status, _, _ = self.request(
            self.make_opener(),
            "/api/v1/reports",
            method="POST",
            headers=cit_headers,
            payload={
                "category": "ambiental",
                "incident_type": "Descarte irregular de resíduos sólidos ou entulho",
                "location": "Rua Teste 100",
                "neighborhood": "Perequê",
                "description": "Relato criado para validar monitoramento e exclusão segura.",
            },
        )
        self.assertEqual(status, 201)
        status, _, _ = self.request(
            self.make_opener(),
            "/api/v1/mural",
            method="POST",
            headers=cit_headers,
            payload={
                "tema": "Ação Comunitária",
                "bairro": "Perequê",
                "texto": "Postagem de teste para monitoramento do administrador.",
            },
        )
        self.assertEqual(status, 201)

        # 3. Login as seeded Admin
        status, admin_login, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/login",
            method="POST",
            payload={"email": "admin@cuidacao.org.br", "password": "cuidacao2026"},
        )
        self.assertEqual(status, 200, admin_login)
        admin_id = admin_login["user"]["id"]
        admin_headers = {
            "Authorization": f"Bearer {admin_login['token']}",
            "X-CSRF-Token": admin_login["csrfToken"],
        }

        # 4. List users (no password_hash exposed, counts accurate)
        status, users_body, _ = self.request(
            self.make_opener(),
            "/api/v1/admin/users",
            headers=admin_headers,
        )
        self.assertEqual(status, 200, users_body)
        self.assertGreaterEqual(users_body["count"], 3)
        found_cit = next(u for u in users_body["users"] if u["id"] == cit["user"]["id"])
        self.assertNotIn("password_hash", found_cit)
        self.assertEqual(found_cit["reports_count"], 1)
        self.assertEqual(found_cit["mural_count"], 1)

        # 5. Monitor user detail endpoint returns reports and mural posts
        status, detail, _ = self.request(
            self.make_opener(),
            f"/api/v1/admin/users/{cit['user']['id']}",
            headers=admin_headers,
        )
        self.assertEqual(status, 200, detail)
        self.assertEqual(len(detail["reports"]), 1)
        self.assertEqual(len(detail["mural_posts"]), 1)

        # 6. Edit citizen via Admin
        status, updated, _ = self.request(
            self.make_opener(),
            f"/api/v1/admin/users/{cit['user']['id']}",
            method="PUT",
            headers=admin_headers,
            payload={
                "name": "Cidadão Editado",
                "email": "cidadao.editado@example.test",
                "neighborhood": "Perequê",
                "role": "citizen",
            },
        )
        self.assertEqual(status, 200, updated)
        self.assertEqual(updated["user"]["name"], "Cidadão Editado")
        self.assertEqual(updated["user"]["neighborhood"], "Perequê")

        # 7. Admin cannot demote self when last admin, nor delete self
        status, _, _ = self.request(
            self.make_opener(),
            f"/api/v1/admin/users/{admin_id}",
            method="PATCH",
            headers=admin_headers,
            payload={"role": "citizen"},
        )
        self.assertEqual(status, 400)

        status, _, _ = self.request(
            self.make_opener(),
            f"/api/v1/admin/users/{admin_id}",
            method="DELETE",
            headers=admin_headers,
        )
        self.assertEqual(status, 400)

        # 8. Admin deletes citizen cleanly (with reports + mural posts linked -> no FK error)
        status, deleted, _ = self.request(
            self.make_opener(),
            f"/api/v1/admin/users/{cit['user']['id']}",
            method="DELETE",
            headers=admin_headers,
        )
        self.assertEqual(status, 200, deleted)
        self.assertEqual(deleted["deleted"], cit["user"]["id"])

        status, after_body, _ = self.request(
            self.make_opener(),
            "/api/v1/admin/users",
            headers=admin_headers,
        )
        self.assertEqual(status, 200)
        self.assertFalse(any(u["id"] == cit["user"]["id"] for u in after_body["users"]))

    def test_geocode_address_normalization_and_number_preservation(self):
        parsed_comma = server.normalize_address_query("Rua Onofre Ferreira do Nascimento,23")
        self.assertEqual(parsed_comma["normalized"], "Rua Onofre Ferreira do Nascimento, 23")
        self.assertEqual(parsed_comma["street"], "Rua Onofre Ferreira do Nascimento")
        self.assertEqual(parsed_comma["number"], "23")
        self.assertIn("Guarujá, SP, Brasil", parsed_comma["query"])

        parsed_multi = server.normalize_address_query(
            "Avenida Oswaldo Cruz, Parque Estuário, Vicente de Carvalho, 862"
        )
        self.assertEqual(parsed_multi["street"], "Avenida Oswaldo Cruz")
        self.assertEqual(parsed_multi["number"], "862")
        self.assertEqual(parsed_multi["neighborhood"], "Parque Estuário")
        self.assertIn("Guarujá, SP, Brasil", parsed_multi["query"])

        parsed_prefix = server.normalize_address_query("Rua Montenegro nº 150, Guarujá, SP")
        self.assertEqual(parsed_prefix["street"], "Rua Montenegro")
        self.assertEqual(parsed_prefix["number"], "150")
        self.assertTrue(parsed_prefix["has_city"])
        self.assertEqual(parsed_prefix["query"].lower().count("guarujá"), 1)

        parsed_cep = server.normalize_address_query("11440-350")
        self.assertEqual(parsed_cep["cep"], "11440350")

    def test_geocode_suggest_and_search_endpoints_with_mocks(self):
        with server.GEOCODE_CACHE_LOCK:
            server.GEOCODE_CACHE.clear()

        def fake_http_get(url, params=None, timeout=5):
            params = params or {}
            if url.endswith("/suggest"):
                text = params.get("text", "")
                if "Onofre" in text:
                    return {
                        "suggestions": [
                            {
                                "text": "Guarujá, São Paulo, BRA",
                                "magicKey": "generic-city",
                                "isCollection": False,
                            },
                            {
                                "text": "Rua Onofre Ferreira Do Nascimento 23, Guarujá, São Paulo, 11440-350, BRA",
                                "magicKey": "mk-onofre-23",
                                "isCollection": False,
                            },
                        ]
                    }
                return {"suggestions": []}
            if url.endswith("/findAddressCandidates"):
                single = params.get("SingleLine", "")
                mk = params.get("magicKey", "")
                if "Onofre" in single or mk == "mk-onofre-23":
                    return {
                        "candidates": [
                            {
                                "address": "Rua Onofre Ferreira Do Nascimento 23, Guarujá, São Paulo, 11440-350",
                                "location": {"x": -46.238268, "y": -23.979702},
                                "score": 100,
                                "attributes": {
                                    "Match_addr": "Rua Onofre Ferreira Do Nascimento 23, Guarujá, São Paulo, 11440-350",
                                    "StAddr": "Rua Onofre Ferreira Do Nascimento 23",
                                    "AddNum": "23",
                                    "Nbrhd": "Enseada",
                                    "City": "Guarujá",
                                    "Postal": "11440-350",
                                    "Addr_type": "PointAddress",
                                },
                            }
                        ]
                    }
                if "Oswaldo Cruz" in single and "862" in single:
                    return {
                        "candidates": [
                            {
                                "address": "Avenida Oswaldo Cruz 862, Pae Cará, Guarujá, São Paulo, 11460-103",
                                "location": {"x": -46.2923102, "y": -23.9462602},
                                "score": 96.3,
                                "attributes": {
                                    "Match_addr": "Avenida Oswaldo Cruz 862, Pae Cará, Guarujá, São Paulo, 11460-103",
                                    "StAddr": "Avenida Oswaldo Cruz 862",
                                    "AddNum": "862",
                                    "Nbrhd": "Pae Cará",
                                    "City": "Guarujá",
                                    "Postal": "11460-103",
                                    "Addr_type": "StreetAddress",
                                },
                            }
                        ]
                    }
                if "Oswaldo Cruz" in single and "100" in single:
                    return {
                        "candidates": [
                            {
                                "address": "Avenida Oswaldo Cruz 100, Pae Cará, Guarujá, São Paulo, 11460-102",
                                "location": {"x": -46.2918306, "y": -23.952832},
                                "score": 100,
                                "attributes": {
                                    "Match_addr": "Avenida Oswaldo Cruz 100, Pae Cará, Guarujá, São Paulo, 11460-102",
                                    "StAddr": "Avenida Oswaldo Cruz 100",
                                    "AddNum": "100",
                                    "Nbrhd": "Pae Cará",
                                    "City": "Guarujá",
                                    "Postal": "11460-102",
                                    "Addr_type": "StreetAddress",
                                },
                            }
                        ]
                    }
                if "Sem Numero" in single:
                    # Simulate generic city match only (must be rejected so Nominatim fallback runs)
                    return {
                        "candidates": [
                            {
                                "address": "Guarujá, São Paulo",
                                "location": {"x": -46.2564, "y": -23.9932},
                                "score": 100,
                                "attributes": {
                                    "Match_addr": "Guarujá, São Paulo",
                                    "City": "Guarujá",
                                    "Addr_type": "Locality",
                                },
                            }
                        ]
                    }
                return {"candidates": []}
            if "nominatim.openstreetmap.org" in url:
                street_q = params.get("street", "")
                # Fail street+number, succeed on street-only fallback
                if street_q == "Rua Sem Numero":
                    return [
                        {
                            "lat": "-23.9810",
                            "lon": "-46.2350",
                            "address": {
                                "road": "Rua Sem Numero",
                                "suburb": "Enseada",
                                "city": "Guarujá",
                                "postcode": "11440-000",
                            },
                        }
                    ]
                return []
            if "viacep.com.br" in url:
                return []
            return None

        with patch.object(server, "geocode_http_get_json", side_effect=fake_http_get):
            # 1. Suggest filters generic city and preserves house number + magicKey
            status, suggest_body, _ = self.request(
                self.make_opener(),
                f"/api/v1/geocode/suggest?q={quote('Rua Onofre Ferreira do Nascimento,23')}",
            )
            self.assertEqual(status, 200, suggest_body)
            self.assertEqual(suggest_body["query"], "Rua Onofre Ferreira do Nascimento, 23")
            self.assertEqual(suggest_body["number"], "23")
            self.assertEqual(len(suggest_body["suggestions"]), 1)
            self.assertIn("23", suggest_body["suggestions"][0]["label"])
            self.assertEqual(suggest_body["suggestions"][0]["magicKey"], "mk-onofre-23")

            # 2. Search resolves Rua Onofre,23 with magicKey
            status, onofre_body, _ = self.request(
                self.make_opener(),
                f"/api/v1/geocode/search?q={quote('Rua Onofre Ferreira do Nascimento,23')}&magicKey=mk-onofre-23",
            )
            self.assertEqual(status, 200, onofre_body)
            self.assertEqual(onofre_body["provider"], "arcgis")
            self.assertEqual(onofre_body["result"]["number"], "23")
            self.assertTrue(onofre_body["result"]["precise"])
            self.assertIn("23", onofre_body["result"]["label"])
            self.assertAlmostEqual(onofre_body["result"]["lat"], -23.979702, places=5)

            # 3. Distinct house numbers on Av. Oswaldo Cruz resolve to distinct coords
            status_862, body_862, _ = self.request(
                self.make_opener(),
                f"/api/v1/geocode/search?q={quote('Avenida Oswaldo Cruz, Parque Estuário, Vicente de Carvalho, 862')}",
            )
            status_100, body_100, _ = self.request(
                self.make_opener(),
                f"/api/v1/geocode/search?q={quote('Avenida Oswaldo Cruz, 100')}",
            )
            self.assertEqual(status_862, 200, body_862)
            self.assertEqual(status_100, 200, body_100)
            self.assertIn("862", body_862["result"]["label"])
            self.assertIn("Parque Estuário", body_862["result"]["label"])
            self.assertIn("100", body_100["result"]["label"])
            self.assertNotEqual(body_862["result"]["lat"], body_100["result"]["lat"])

            # 4. Nominatim street-only fallback keeps user's house number + approximate note
            status_fb, body_fb, _ = self.request(
                self.make_opener(),
                f"/api/v1/geocode/search?q={quote('Rua Sem Numero, 777')}",
            )
            self.assertEqual(status_fb, 200, body_fb)
            self.assertEqual(body_fb["provider"], "nominatim")
            self.assertTrue(body_fb["result"]["approximate"])
            self.assertIn("777", body_fb["result"]["label"])
            self.assertEqual(body_fb["result"]["note"], server.APPROXIMATE_NUMBER_NOTE)

            # 5. Unknown street returns 404 (not generic city center)
            status_404, body_404, _ = self.request(
                self.make_opener(),
                f"/api/v1/geocode/search?q={quote('Rua Totalmente Inexistente Xyz, 999')}",
            )
            self.assertEqual(status_404, 404, body_404)

        with server.GEOCODE_CACHE_LOCK:
            server.GEOCODE_CACHE.clear()

    def test_lgpd_register_consent_and_audit_log(self):
        # Missing privacyConsent -> 400
        status, body, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/register",
            method="POST",
            payload={
                "name": "Sem Consentimento",
                "email": "sem.consent@example.test",
                "neighborhood": "Perequê",
                "password": "senha-segura-123",
                "privacyConsent": False,
                "adultDeclared": True,
            },
        )
        self.assertEqual(status, 400, body)
        self.assertIn("Política de Privacidade", body["message"])

        # Missing adultDeclared -> 400
        status, body, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/register",
            method="POST",
            payload={
                "name": "Sem Maioridade",
                "email": "sem.maior@example.test",
                "neighborhood": "Perequê",
                "password": "senha-segura-123",
                "privacyConsent": True,
                "adultDeclared": False,
            },
        )
        self.assertEqual(status, 400, body)
        self.assertIn("Art. 14", body["message"])

        # Valid registration persists consent metadata and writes audit_logs
        status, reg, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/register",
            method="POST",
            payload={
                "name": "Titular LGPD",
                "email": "titular.lgpd@example.test",
                "neighborhood": "Perequê",
                "password": "senha-segura-123",
                "privacyConsent": True,
                "adultDeclared": True,
            },
        )
        self.assertEqual(status, 201, reg)
        self.assertEqual(reg["user"]["privacy_consent_version"], server.LGPD_CONSENT_VERSION)
        self.assertTrue(reg["user"]["privacy_consent_at"])
        self.assertTrue(reg["user"]["adult_declared"])
        self.assertFalse(reg["user"]["sync_accessibility_opt_in"])

        with database.database_connection(self.db_path) as conn:
            audit_row = conn.execute(
                "SELECT action, target_id FROM audit_logs WHERE action = 'user_register_consent' AND target_id = ?",
                (reg["user"]["id"],),
            ).fetchone()
        self.assertIsNotNone(audit_row)

    def test_lgpd_accessibility_opt_out_clears_server_prefs(self):
        reg = self.register_user(email="optout.a11y@example.test", name="OptOut Teste")
        headers = {
            "Authorization": f"Bearer {reg['token']}",
            "X-CSRF-Token": reg["csrfToken"],
        }
        # Opt-in saves accessibility prefs in DB
        status, body, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/preferences",
            method="PUT",
            headers=headers,
            payload={"syncAccessibilityOptIn": True, "fontSize": "xlarge", "theme": "high-contrast"},
        )
        self.assertEqual(status, 200, body)
        self.assertTrue(body["syncAccessibilityOptIn"])
        self.assertEqual(body["accessibility_prefs"]["fontSize"], "xlarge")

        # Opt-out clears accessibility_prefs in DB
        status, out_body, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/preferences",
            method="PUT",
            headers=headers,
            payload={"syncAccessibilityOptIn": False},
        )
        self.assertEqual(status, 200, out_body)
        self.assertFalse(out_body["syncAccessibilityOptIn"])
        with database.database_connection(self.db_path) as conn:
            row = conn.execute(
                "SELECT accessibility_prefs, sync_accessibility_opt_in FROM users WHERE id = ?",
                (reg["user"]["id"],),
            ).fetchone()
        self.assertEqual(row["accessibility_prefs"], "{}")
        self.assertEqual(row["sync_accessibility_opt_in"], 0)

    def test_lgpd_export_and_self_delete_and_admin_audit_logs(self):
        database.initialize_database(self.db_path, seed_defaults=True)
        cit = self.register_user(email="export.delete@example.test", name="Titular Direitos")
        cit_headers = {
            "Authorization": f"Bearer {cit['token']}",
            "X-CSRF-Token": cit["csrfToken"],
        }
        # Create one report and one mural post
        status, _, _ = self.request(
            self.make_opener(),
            "/api/v1/reports",
            method="POST",
            headers=cit_headers,
            payload={
                "category": "ambiental",
                "incident_type": "Descarte irregular de resíduos sólidos ou entulho",
                "location": "Avenida Oswaldo Cruz, 862 - Parque Estuário",
                "neighborhood": "Parque Estuário",
                "description": "Entulho acumulado obstruindo a calçada do bairro.",
                "latitude": -23.94626,
                "longitude": -46.29231,
                "isAnonymous": True,
            },
        )
        self.assertEqual(status, 201)
        status, _, _ = self.request(
            self.make_opener(),
            "/api/v1/mural",
            method="POST",
            headers=cit_headers,
            payload={
                "tema": "Ação Comunitária",
                "bairro": "Perequê",
                "texto": "Mutirão comunitário de limpeza.",
            },
        )
        self.assertEqual(status, 201)

        # 1. GET /api/v1/auth/export returns all personal data WITHOUT password_hash
        status, export_body, export_headers = self.request(
            self.make_opener(),
            "/api/v1/auth/export",
            headers=cit_headers,
        )
        self.assertEqual(status, 200, export_body)
        self.assertIn("attachment", export_headers.get("Content-Disposition", ""))
        self.assertEqual(export_body["profile"]["email"], "export.delete@example.test")
        self.assertNotIn("password_hash", export_body["profile"])
        self.assertEqual(export_body["consent"]["privacy_consent_version"], server.LGPD_CONSENT_VERSION)
        self.assertEqual(len(export_body["reports"]), 1)
        self.assertEqual(len(export_body["mural_posts"]), 1)

        # 2. Citizen cannot access /api/v1/admin/audit-logs -> 403
        status, _, _ = self.request(self.make_opener(), "/api/v1/admin/audit-logs", headers=cit_headers)
        self.assertEqual(status, 403)
        status, _, _ = self.request(self.make_opener(), "/api/v1/admin/audit-logs")
        self.assertEqual(status, 401)

        # 3. Third party sees masked house number, jittered coords, and "Cidadão Anônimo"
        other = self.register_user(email="terceiro@example.test", name="Outro Morador")
        other_headers = {"Authorization": f"Bearer {other['token']}"}
        status, third_list, _ = self.request(self.make_opener(), "/api/v1/reports", headers=other_headers)
        self.assertEqual(status, 200)
        anon_rep = next(r for r in third_list["data"] if r["neighborhood"] == "Parque Estuário" and r["is_anonymous"])
        self.assertEqual(anon_rep["author_name"], "Cidadão Anônimo")
        self.assertEqual(anon_rep["author_email"], "")
        self.assertEqual(anon_rep["autor_id"], "")
        self.assertNotIn("862", anon_rep["location"])
        self.assertIn("número preservado (LGPD)", anon_rep["location"])
        self.assertNotEqual(anon_rep["latitude"], -23.94626)

        # Author still sees exact address + exact coords
        status, own_list, _ = self.request(self.make_opener(), "/api/v1/reports", headers=cit_headers)
        own_rep = next(r for r in own_list["data"] if r["neighborhood"] == "Parque Estuário" and r["is_anonymous"])
        self.assertIn("862", own_rep["location"])
        self.assertAlmostEqual(own_rep["latitude"], -23.94626, places=5)

        # 4. Self-delete rejects wrong password (400), succeeds with valid password (200)
        status, _, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/account",
            method="DELETE",
            headers=cit_headers,
            payload={"password": "senha-errada"},
        )
        self.assertEqual(status, 400)

        status, del_body, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/account",
            method="DELETE",
            headers=cit_headers,
            payload={"password": "senha-segura-123"},
        )
        self.assertEqual(status, 200, del_body)
        self.assertTrue(del_body["deleted"])

        # 5. Admin sees exact report (even anonymous), cannot self-delete last admin (400), and reads audit-logs (200)
        status, admin_login, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/login",
            method="POST",
            payload={"email": "admin@cuidacao.org.br", "password": "cuidacao2026"},
        )
        self.assertEqual(status, 200, admin_login)
        admin_headers = {
            "Authorization": f"Bearer {admin_login['token']}",
            "X-CSRF-Token": admin_login["csrfToken"],
        }
        status, _, _ = self.request(
            self.make_opener(),
            "/api/v1/auth/account",
            method="DELETE",
            headers=admin_headers,
            payload={"password": "cuidacao2026"},
        )
        self.assertEqual(status, 400)

        status, logs_body, _ = self.request(
            self.make_opener(),
            "/api/v1/admin/audit-logs",
            headers=admin_headers,
        )
        self.assertEqual(status, 200, logs_body)
        actions = [item["action"] for item in logs_body["logs"]]
        self.assertIn("user_register_consent", actions)
        self.assertIn("user_data_export", actions)
        self.assertIn("user_self_delete", actions)
        self_del_log = next(item for item in logs_body["logs"] if item["action"] == "user_self_delete")
        self.assertNotIn("export.delete@example.test", self_del_log["actor_email"])
        self.assertTrue(self_del_log["actor_email"].startswith("sha256:"))

    def test_about_team_photos_are_served_safely_and_block_traversal(self):
        opener = self.make_opener()
        for photo_name in ("pedro.jpg", "jamily.jpg", "kaue.jpg", "yasmin.jpg"):
            status, body, headers = self.request(opener, f"/assets/equipe/{photo_name}")
            self.assertEqual(status, 200, f"Falha ao servir {photo_name}")
            self.assertEqual(headers.get("Content-Type"), "image/jpeg")
            self.assertTrue(body.startswith(b"\xff\xd8\xff"), f"Magic bytes JPEG inválidos em {photo_name}")
            self.assertIn("max-age=86400", headers.get("Cache-Control", ""))

        # Igor optou por privacidade (sem foto), e traversal deve ser bloqueado (404)
        for blocked in (
            "/assets/equipe/igor.jpg",
            "/assets/equipe/../server.py",
            "/assets/equipe/../../database.py",
            "/assets/equipe/..%2fserver.py",
        ):
            status, _, _ = self.request(opener, blocked)
            self.assertEqual(status, 404, f"Esperado 404 para {blocked}")


class ImageValidationTests(unittest.TestCase):
    def test_valid_image_and_dimensions(self):
        image = ApiTests.png_image(640, 480)
        self.assertEqual(
            server.validate_photo(image),
            ("image/png", ".png", 640, 480),
        )

    def test_rejects_corrupt_images_oversize_and_excessive_dimensions(self):
        with self.assertRaisesRegex(ValueError, "não é uma imagem válida"):
            server.validate_photo(b"\x89PNG\r\n\x1a\nnot-an-image")
        with self.assertRaisesRegex(ValueError, "no máximo 5 MB"):
            server.validate_photo(b"x" * (server.MAX_PHOTO_SIZE + 1))
        large_dimensions = ApiTests.png_image(server.MAX_PHOTO_DIMENSION + 1, 1)
        with self.assertRaisesRegex(ValueError, "dimensões máximas"):
            server.validate_photo(large_dimensions)


if __name__ == "__main__":
    unittest.main()
