import json
import os
import sqlite3
from contextlib import closing, contextmanager
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SCHEMA_PATH = ROOT / "database" / "schema.sql"
SEED_PATH = ROOT / "data" / "locations.json"
DATABASE_PATH = Path(os.environ.get("CUIDACAO_DB_PATH", ROOT / "data" / "cuidacao.sqlite"))
LEGACY_SEED_IDS = (
    "ong-saude-litoral",
    "ong-saude-vicente-carvalho",
    "ong-guardioes-restinga",
    "ong-ecomar",
    "ong-amparo-animal",
    "ong-patas-litoral",
    "farmacia-pereque",
    "farmacia-enseada-belmar",
    "farmacia-enseada-dom-pedro",
    "farmacia-nissei-enseada",
    "farmacia-golden-morrinhos",
    "farmacia-raia-vila-maia",
    "farmacia-pague-menos-pitangueiras",
    "farmacia-raia-pitangueiras",
    "farmacia-sao-paulo-asturias",
    "farmacia-sao-paulo-santa-rosa",
    "farmacia-raia-vicente-carvalho",
    "farmacia-conde-vicente-carvalho",
)


def initialize_database(db_path=DATABASE_PATH):
    db_path = Path(db_path)
    db_path.parent.mkdir(parents=True, exist_ok=True)
    seed_locations = json.loads(SEED_PATH.read_text(encoding="utf-8"))

    with closing(sqlite3.connect(db_path)) as connection, connection:
        connection.execute("PRAGMA foreign_keys = ON")
        connection.execute("PRAGMA journal_mode = WAL")
        connection.execute("PRAGMA synchronous = NORMAL")
        connection.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))
        columns = {
            row[1]
            for row in connection.execute("PRAGMA table_info(map_locations)")
        }
        migrations = {
            "category_id": "TEXT NOT NULL DEFAULT ''",
            "category_name": "TEXT NOT NULL DEFAULT ''",
            "domain": "TEXT NOT NULL DEFAULT 'health'",
            "icon_type": "TEXT NOT NULL DEFAULT 'clinic'",
            "has_popular_pharmacy": "INTEGER NOT NULL DEFAULT 0",
            "opening_hours": "TEXT NOT NULL DEFAULT '{}'",
            "services": "TEXT NOT NULL DEFAULT '[]'",
            "overall_score": "REAL NOT NULL DEFAULT 0",
            "total_reviews": "INTEGER NOT NULL DEFAULT 0",
            "avg_wait_time": "REAL NOT NULL DEFAULT 0",
            "avg_accessibility": "REAL NOT NULL DEFAULT 0",
            "avg_humanized_care": "REAL NOT NULL DEFAULT 0",
        }
        for column, definition in migrations.items():
            if column not in columns:
                connection.execute(f"ALTER TABLE map_locations ADD COLUMN {column} {definition}")
        connection.execute(
            "CREATE INDEX IF NOT EXISTS idx_map_locations_category_id ON map_locations(category_id)"
        )

        schema_version = connection.execute("PRAGMA user_version").fetchone()[0]
        if schema_version < 2:
            placeholders = ",".join("?" for _ in LEGACY_SEED_IDS)
            connection.execute(
                f"DELETE FROM map_locations WHERE id IN ({placeholders})",
                LEGACY_SEED_IDS,
            )
            connection.execute("PRAGMA user_version = 2")

        connection.executemany(
            """
            INSERT INTO map_locations (
              id, name, category, badge, color, latitude, longitude,
              description, address, contact, hours, category_id, category_name,
              domain, icon_type, has_popular_pharmacy, opening_hours, services,
              overall_score, total_reviews, avg_wait_time, avg_accessibility,
              avg_humanized_care
            ) VALUES (
              :id, :name, :legacy_category, :category_name, :color, :lat, :lng,
              :description, :address, :contact, :legacy_hours, :category_id,
              :category_name, :domain, :icon_type, :has_popular_pharmacy,
              :opening_hours, :services, :overall_score, :total_reviews,
              :avg_wait_time, :avg_accessibility, :avg_humanized_care
            )
            ON CONFLICT(id) DO UPDATE SET
              name = excluded.name,
              category = excluded.category,
              badge = excluded.badge,
              color = excluded.color,
              latitude = excluded.latitude,
              longitude = excluded.longitude,
              description = excluded.description,
              address = excluded.address,
              contact = excluded.contact,
              hours = excluded.hours,
              category_id = excluded.category_id,
              category_name = excluded.category_name,
              domain = excluded.domain,
              icon_type = excluded.icon_type,
              has_popular_pharmacy = excluded.has_popular_pharmacy,
              opening_hours = excluded.opening_hours,
              services = excluded.services,
              overall_score = excluded.overall_score,
              total_reviews = excluded.total_reviews,
              avg_wait_time = excluded.avg_wait_time,
              avg_accessibility = excluded.avg_accessibility,
              avg_humanized_care = excluded.avg_humanized_care
            """,
            [
                {
                    **location,
                    "legacy_category": (
                        "popular"
                        if location["category_id"] == "cat-3"
                        else "ambiental"
                        if location["domain"] == "environment"
                        else "animal"
                        if location["domain"] == "animal"
                        else "saude"
                    ),
                    "legacy_hours": location.get("hours", "Consulte o estabelecimento"),
                    "opening_hours": json.dumps(location["opening_hours"], ensure_ascii=False),
                    "services": json.dumps(location["services"], ensure_ascii=False),
                    "description": " • ".join(location["services"]),
                    "contact": location.get("contact", "Consulte o estabelecimento"),
                    "has_popular_pharmacy": int(location.get("has_popular_pharmacy", False)),
                    "overall_score": location.get("overall_score", 0),
                    "total_reviews": location.get("total_reviews", 0),
                    "avg_wait_time": location.get("avg_wait_time", 0),
                    "avg_accessibility": location.get("avg_accessibility", 0),
                    "avg_humanized_care": location.get("avg_humanized_care", 0),
                }
                for location in seed_locations
            ],
        )
        # Migração v4: preferências por conta em users, GPS + categoria 'outros' em reports
        user_cols = {row[1] for row in connection.execute("PRAGMA table_info(users)")}
        if "prefs_json" not in user_cols:
            connection.execute("ALTER TABLE users ADD COLUMN prefs_json TEXT NOT NULL DEFAULT '{}'")

        report_cols = {row[1] for row in connection.execute("PRAGMA table_info(reports)")}
        if "latitude" not in report_cols:
            connection.execute("ALTER TABLE reports ADD COLUMN latitude REAL")
        if "longitude" not in report_cols:
            connection.execute("ALTER TABLE reports ADD COLUMN longitude REAL")

        # Se tabela reports antiga não aceitar categoria 'outros', recria preservando todos os dados
        reports_sql_row = connection.execute(
            "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'reports'"
        ).fetchone()
        if reports_sql_row and "'outros'" not in (reports_sql_row[0] or ""):
            connection.execute("PRAGMA foreign_keys = OFF")
            connection.execute(
                """
                CREATE TABLE reports_v4 (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  protocol TEXT NOT NULL UNIQUE,
                  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
                  category TEXT NOT NULL CHECK (category IN ('ambiental', 'animal', 'outros')),
                  incident_type TEXT NOT NULL CHECK (length(incident_type) BETWEEN 5 AND 160),
                  location TEXT NOT NULL CHECK (length(location) BETWEEN 3 AND 300),
                  latitude REAL CHECK (latitude IS NULL OR latitude BETWEEN -90 AND 90),
                  longitude REAL CHECK (longitude IS NULL OR longitude BETWEEN -180 AND 180),
                  description TEXT NOT NULL CHECK (length(description) BETWEEN 10 AND 2000),
                  created_at TEXT NOT NULL,
                  status TEXT NOT NULL CHECK (status IN ('recebida', 'em_analise', 'encaminhada', 'em_atendimento', 'concluida'))
                )
                """
            )
            connection.execute(
                """
                INSERT INTO reports_v4 (id, protocol, user_id, category, incident_type, location, latitude, longitude, description, created_at, status)
                SELECT id, protocol, user_id, category, incident_type, location, latitude, longitude, description, created_at, status FROM reports
                """
            )
            connection.execute("DROP TABLE reports")
            connection.execute("ALTER TABLE reports_v4 RENAME TO reports")
            connection.execute("CREATE INDEX IF NOT EXISTS idx_reports_user_created ON reports(user_id, created_at DESC)")
            connection.execute("CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status)")
            connection.execute("PRAGMA foreign_keys = ON")

        connection.execute("PRAGMA user_version = 4")


@contextmanager
def database_connection(db_path=DATABASE_PATH):
    connection = sqlite3.connect(db_path, timeout=5)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    connection.execute("PRAGMA busy_timeout = 5000")
    connection.execute("PRAGMA temp_store = MEMORY")
    try:
        yield connection
        connection.commit()
    except Exception:
        connection.rollback()
        raise
    finally:
        connection.close()


def list_locations(db_path=DATABASE_PATH):
    with database_connection(db_path) as connection:
        rows = connection.execute(
            """
            SELECT id, name, category, badge, color, latitude, longitude,
                   description, address, contact, hours, category_id,
                   category_name, domain, icon_type, has_popular_pharmacy,
                   opening_hours, services, overall_score, total_reviews,
                   avg_wait_time, avg_accessibility, avg_humanized_care
            FROM map_locations
            ORDER BY domain, category_id, name
            """
        ).fetchall()
    locations = []
    for row in rows:
        location = dict(row)
        location["opening_hours"] = json.loads(location["opening_hours"])
        location["services"] = json.loads(location["services"])
        location["has_popular_pharmacy"] = bool(location["has_popular_pharmacy"])
        location["lat"] = location.pop("latitude")
        location["lng"] = location.pop("longitude")
        locations.append(location)
    return locations
