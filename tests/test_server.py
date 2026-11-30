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
    def multipart_report(photo=None):
        boundary = "CuidacaoBoundary7MA4YWxkTrZu0gW"
        fields = {
            "category": "ambiental",
            "incident_type": "Descarte irregular de resíduos sólidos ou entulho",
            "location": "Rua de teste, bairro Paecara próximo à praça",
            "description": "Há resíduos acumulados bloqueando a passagem de pedestres.",
        }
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

    def create_report(self, csrf_token, photo=None, opener=None):
        opener = opener or self.opener
        body, content_type = self.multipart_report(photo)
        return self.request(
            opener,
            "/api/v1/reports",
            method="POST",
            body=body,
            content_type=content_type,
            headers={"X-CSRF-Token": csrf_token},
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

    def test_homepage_uses_the_site_map_not_an_embedded_project(self):
        with urlopen(self.base_url) as response:
            page = response.read().decode("utf-8")

        self.assertIn('id="mobile-map"', page)
        self.assertIn('id="mapStyleToggle"', page)
        self.assertNotIn('id="kaue-map-frame"', page)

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
                "password": "1234567",
            },
        )
        self.assertEqual(status, 400)
        self.assertIn("8 e 128", response["message"])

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
        self.assertEqual(second_reports["count"], 0)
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


import http.cookiejar
import urllib.request


class OptimizationTests(unittest.TestCase):
    def setUp(self):
        self.temp_dir = tempfile.TemporaryDirectory()
        self.db_path = Path(self.temp_dir.name) / "opt.sqlite"
        self.upload_dir = Path(self.temp_dir.name) / "uploads"
        self.prev_db = server.DATABASE_PATH
        self.prev_upload = server.UPLOAD_ROOT
        server.DATABASE_PATH = self.db_path
        server.UPLOAD_ROOT = self.upload_dir
        database.initialize_database(self.db_path)
        self.httpd = ThreadingHTTPServer(("127.0.0.1", 0), server.CuidacaoRequestHandler)
        self.port = self.httpd.server_address[1]
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
        self.base_url = f"http://127.0.0.1:{self.port}"

    def tearDown(self):
        self.httpd.shutdown()
        self.httpd.server_close()
        server.DATABASE_PATH = self.prev_db
        server.UPLOAD_ROOT = self.prev_upload
        self.temp_dir.cleanup()

    def _json_req(self, method, path, payload=None, csrf=None):
        data = json.dumps(payload).encode("utf-8") if payload is not None else None
        headers = {"Content-Type": "application/json"}
        if csrf:
            headers["X-CSRF-Token"] = csrf
        req = urllib.request.Request(self.base_url + path, data=data, method=method, headers=headers)
        with self.opener.open(req) as resp:
            return resp.status, json.loads(resp.read().decode("utf-8"))

    def test_wal_mode_enabled_and_schema_v4(self):
        with database.database_connection(self.db_path) as conn:
            mode = conn.execute("PRAGMA journal_mode").fetchone()[0]
            ver = conn.execute("PRAGMA user_version").fetchone()[0]
        self.assertEqual(mode.lower(), "wal")
        self.assertEqual(ver, 4)

    def test_account_preferences_profile_and_community_posts(self):
        st, reg = self._json_req("POST", "/api/v1/auth/register", {
            "name": "Dona Maria",
            "email": "maria@guaruja.test",
            "neighborhood": "Pitangueiras",
            "password": "SenhaForte2026!",
        })
        self.assertEqual(st, 201)
        csrf = reg["csrfToken"]

        st, pref = self._json_req("PUT", "/api/v1/auth/preferences", {
            "theme": "dark",
            "fontIdx": 4,
            "highContrast": True,
            "boldText": True,
            "vlibras": True,
            "favoriteMeds": [1, 3],
        }, csrf=csrf)
        self.assertEqual(st, 200)
        self.assertEqual(pref["preferences"]["fontIdx"], 4)
        self.assertTrue(pref["preferences"]["highContrast"])
        self.assertEqual(pref["preferences"]["favoriteMeds"], [1, 3])

        st, prof = self._json_req("PUT", "/api/v1/auth/profile", {
            "name": "Maria das Graças",
            "neighborhood": "Vila Maia",
        }, csrf=csrf)
        self.assertEqual(st, 200)
        self.assertEqual(prof["user"]["name"], "Maria das Graças")
        self.assertEqual(prof["user"]["preferences"]["fontIdx"], 4)

        st, created = self._json_req("POST", "/api/v1/community/posts", {
            "theme": "Saúde Pública",
            "body": "Mutirão de vacinação neste sábado na UBS Vila Maia.",
        }, csrf=csrf)
        self.assertEqual(st, 201)
        post_id = created["data"]["id"]

        st, listed = self._json_req("GET", "/api/v1/community/posts")
        self.assertEqual(st, 200)
        self.assertEqual(listed["count"], 1)

        st, deleted = self._json_req("DELETE", f"/api/v1/community/posts/{post_id}", csrf=csrf)
        self.assertEqual(st, 200)

    def test_report_outros_category_with_gps_coordinates(self):
        _, reg = self._json_req("POST", "/api/v1/auth/register", {
            "name": "Pedro Lucas",
            "email": "pedro@guaruja.test",
            "neighborhood": "Vicente de Carvalho",
            "password": "SenhaForte2026!",
        })
        csrf = reg["csrfToken"]

        boundary = "----CuidacaoBoundaryTest"
        parts = []
        for k, v in [
            ("category", "outros"),
            ("incident_type", "Poluição sonora em área residencial"),
            ("location", "Av. Puglisi, 430"),
            ("latitude", "-23.9932"),
            ("longitude", "-46.2568"),
            ("description", "Som automotivo em volume extremo durante toda a madrugada."),
        ]:
            parts.append(
                f"--{boundary}\r\nContent-Disposition: form-data; name=\"{k}\"\r\n\r\n{v}\r\n".encode("utf-8")
            )
        parts.append(f"--{boundary}--\r\n".encode("utf-8"))
        body = b"".join(parts)
        req = urllib.request.Request(
            self.base_url + "/api/v1/reports",
            data=body,
            method="POST",
            headers={
                "Content-Type": f"multipart/form-data; boundary={boundary}",
                "X-CSRF-Token": csrf,
            },
        )
        with self.opener.open(req) as resp:
            self.assertEqual(resp.status, 201)
            payload = json.loads(resp.read().decode("utf-8"))
        self.assertEqual(payload["data"]["category"], "outros")
        self.assertEqual(payload["data"]["incident_type"], "Poluição sonora em área residencial")
        self.assertAlmostEqual(payload["data"]["latitude"], -23.9932, places=4)
        self.assertAlmostEqual(payload["data"]["longitude"], -46.2568, places=4)
