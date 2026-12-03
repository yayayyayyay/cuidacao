import hashlib
import json
import os
import secrets
import sqlite3
from contextlib import closing, contextmanager
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SCHEMA_PATH = ROOT / "database" / "schema.sql"
SEED_PATH = ROOT / "data" / "locations.json"
REFERENCE_MEDICINES_PATH = Path("/home/igor/Projetos/cuidacao-main/medicamentos-anvisa.json")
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

MEDICINE_SEED = (
    ("Losartana Potássica", "50 mg (Comprimido)", "pressao", "Receita comum — validade conforme orientação profissional.", "Documento oficial com foto e Cartão SUS.", "Farmácia Polo Vicente de Carvalho e UBSs"),
    ("Cloridrato de Metformina", "850 mg (Comprimido)", "diabetes", "Receita comum — validade conforme orientação profissional.", "Documento oficial com foto e Cartão SUS.", "Farmácia Polo Vicente de Carvalho e UBSs"),
    ("Amoxicilina", "500 mg (Cápsula)", "antibiotico", "Receita de controle especial em 2 vias.", "Documento do paciente e receita válida.", "Farmácia Básica Vila Maia e Farmácia Polo Vicente de Carvalho"),
    ("Dipirona Monoidratada", "500 mg (Comprimido ou Solução Oral)", "dor", "Consulte um profissional de saúde sobre a necessidade de receita.", "Documento oficial com foto e Cartão SUS.", "UBSs e Unidades de Pronto Atendimento"),
    ("Omeprazol", "20 mg (Cápsula)", "dor", "Receita conforme orientação profissional.", "Documento oficial com foto e Cartão SUS.", "Farmácia Básica Vila Maia e farmácias das UBSs"),
    ("Glibenclamida", "5 mg (Comprimido)", "diabetes", "Receita comum — validade conforme orientação profissional.", "Documento com foto, Cartão SUS e receita médica.", "UBS Vila Baiana e UBSs do município"),
    ("Cefalexina", "500 mg (Cápsula)", "antibiotico", "Receita de controle especial em 2 vias.", "Documento do paciente e comprador, e receita válida.", "Farmácia Polo Vicente de Carvalho e UBS Vila Maia"),
    ("Hidroclorotiazida", "25 mg (Comprimido)", "pressao", "Receita comum — validade conforme orientação profissional.", "Documento com foto e Cartão SUS.", "Farmácia Central e farmácias das UBSs"),
)

NEWS_SEED = (
    ("Campanha de Vacinação", "Mutirão de atualização vacinal nas UBS do município", "Horários ampliados para imunização e vacinas de rotina.", "A Secretaria de Saúde ampliou o atendimento das salas de vacina nas UBS. Leve a caderneta de vacinação e o Cartão SUS para conferir as doses.", "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=420&q=80", "2026-10-27"),
    ("Prevenção de Endemias", "Combate integrado a focos do mosquito Aedes aegypti", "Vistoria nos bairros e orientação sobre descarte seguro de recipientes.", "Agentes ambientais e de saúde percorrem os bairros para eliminar criadouros. A população também pode comunicar focos pelos canais oficiais.", "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=420&q=80", "2026-10-25"),
    ("Proteção Animal", "Feira de adoção responsável e agendamento de castração", "ONGs parceiras oferecem atendimento e orientações de guarda responsável.", "Animais acolhidos estarão disponíveis para adoção consciente, com cadastro para mutirão gratuito de castração e microchipagem.", "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=420&q=80", "2026-10-23"),
)

PHARMACY_SEED = (
    (201, "Drogaria São Paulo — Unidade Credenciada", "Av. Puglisi, 430", "Pitangueiras", "Guarujá", "SP", "11410-001", "(13) 3386-2100", "Todos os dias, 07h às 23h", "Elenco oficial gratuito e medicamentos subsidiados", -23.9932, -46.2568),
    (202, "Droga Raia — Aqui Tem Farmácia Popular", "Av. Dom Pedro I, 1210", "Enseada", "Guarujá", "SP", "11440-001", "(13) 3355-4410", "Seg a Dom, 07h às 22h", "Dispensação mediante CPF, documento com foto e receita médica", -23.9828, -46.2294),
    (203, "Farma Conde — Unidade Vicente de Carvalho", "Av. Thiago Ferreira, 685", "Vicente de Carvalho", "Guarujá", "SP", "11450-001", "(13) 3342-1980", "Seg a Sáb, 08h às 21h", "Atendimento do Programa Farmácia Popular e Dignidade Menstrual", -23.9401, -46.2882),
    (204, "Drogasil — Unidade Farmácia Popular Vila Maia", "Av. Adhemar de Barros, 1540", "Vila Maia", "Guarujá", "SP", "11430-003", "(13) 3387-5090", "Atendimento 24h", "Medicamentos gratuitos para hipertensão e diabetes e descontos", -23.9895, -46.2635),
    (205, "Drogaria Pague Menos — Unidade Paecara", "Av. Santos Dumont, 920", "Paecara", "Guarujá", "SP", "11460-002", "(13) 3352-8800", "Seg a Sáb, 07h às 22h", "Dispensação gratuita com receita do SUS ou particular", -23.9378, -46.2840),
    (206, "Drogaria Bifarma — Unidade Regional Gonzaga", "Av. Ana Costa, 482", "Gonzaga", "Santos", "SP", "11060-002", "(13) 3284-1122", "Seg a Dom, 07h às 23h", "Cobertura regional na Baixada Santista", -23.9665, -46.3328),
)


def _hash_seed_password(password):
    salt = secrets.token_bytes(16)
    derived = hashlib.scrypt(
        password.encode("utf-8"),
        salt=salt,
        n=2**14,
        r=8,
        p=1,
        dklen=64,
    )
    return f"scrypt${salt.hex()}${derived.hex()}"


def ensure_startup_seed(db_path=DATABASE_PATH):
    """Garante contas padrão e conteúdo inicial mínimo de forma idempotente no startup."""
    now = datetime.now(timezone.utc).isoformat(timespec="seconds")
    consent_version = "2026-12-lgpd-v1"
    admin_password = os.environ.get("CUIDACAO_ADMIN_PASSWORD", "cuidacao2026")
    morador_password = os.environ.get("CUIDACAO_DEMO_PASSWORD", "cuidacao2026")

    with database_connection(db_path) as connection:
        # 1. Conta morador@cuidacao.org.br (credenciais de teste do botão no frontend)
        morador_row = connection.execute(
            "SELECT id, privacy_consent_version FROM users WHERE email = ? COLLATE NOCASE",
            ("morador@cuidacao.org.br",),
        ).fetchone()
        if morador_row:
            morador_id = morador_row["id"]
            if not morador_row["privacy_consent_version"]:
                connection.execute(
                    """
                    UPDATE users
                    SET privacy_consent_version = ?, privacy_consent_at = ?, adult_declared = 1
                    WHERE id = ?
                    """,
                    (consent_version, now, morador_id),
                )
        else:
            morador_id = "seed-morador-001"
            connection.execute(
                """
                INSERT INTO users(
                  id, name, email, neighborhood, password_hash, role,
                  privacy_consent_version, privacy_consent_at, adult_declared,
                  sync_accessibility_opt_in, created_at
                )
                VALUES (?, ?, ?, ?, ?, 'citizen', ?, ?, 1, 0, ?)
                """,
                (
                    morador_id,
                    "Morador CuidAção",
                    "morador@cuidacao.org.br",
                    "Vicente de Carvalho",
                    _hash_seed_password(morador_password),
                    consent_version,
                    now,
                    now,
                ),
            )

        # 2. Conta admin@cuidacao.org.br (role admin garantida)
        admin_row = connection.execute(
            "SELECT id, role, privacy_consent_version FROM users WHERE email = ? COLLATE NOCASE",
            ("admin@cuidacao.org.br",),
        ).fetchone()
        if admin_row:
            admin_id = admin_row["id"]
            if admin_row["role"] != "admin":
                connection.execute(
                    "UPDATE users SET role = 'admin' WHERE id = ?",
                    (admin_id,),
                )
            if not admin_row["privacy_consent_version"]:
                connection.execute(
                    """
                    UPDATE users
                    SET privacy_consent_version = ?, privacy_consent_at = ?, adult_declared = 1
                    WHERE id = ?
                    """,
                    (consent_version, now, admin_id),
                )
        else:
            admin_id = "seed-admin-001"
            connection.execute(
                """
                INSERT INTO users(
                  id, name, email, neighborhood, password_hash, role,
                  privacy_consent_version, privacy_consent_at, adult_declared,
                  sync_accessibility_opt_in, created_at
                )
                VALUES (?, ?, ?, ?, ?, 'admin', ?, ?, 1, 0, ?)
                """,
                (
                    admin_id,
                    "Administrador cuidAÇÃO",
                    "admin@cuidacao.org.br",
                    "Centro",
                    _hash_seed_password(admin_password),
                    consent_version,
                    now,
                    now,
                ),
            )

        # 3. Seed mínimo do Mural Comunitário (apenas se a tabela estiver vazia)
        mural_count = connection.execute("SELECT COUNT(*) FROM community_posts").fetchone()[0]
        if mural_count == 0:
            initial_posts = (
                (
                    morador_id,
                    "Associação de Moradores do Perequê",
                    "morador@cuidacao.org.br",
                    "Preservação Ambiental",
                    "Perequê",
                    "Neste sábado às 08h30 realizaremos mutirão de limpeza na faixa de areia da Praia do Perequê com ponto de coleta seletiva próximo à Av. Rio Amazonas.",
                    "",
                    12,
                    json.dumps(["morador@cuidacao.org.br"], ensure_ascii=False),
                    "[]",
                    now,
                    now,
                ),
                (
                    admin_id,
                    "Rede Proteção Animal Guarujá",
                    "admin@cuidacao.org.br",
                    "Proteção Animal",
                    "Vila Maia",
                    "Mutirão gratuito de castração e vacinação antirrábica na Praça da Vila Maia. Leve documento com foto, comprovante de residência e seu pet em guia ou caixa de transporte.",
                    "",
                    18,
                    json.dumps([], ensure_ascii=False),
                    "[]",
                    now,
                    now,
                ),
            )
            connection.executemany(
                """
                INSERT INTO community_posts(
                  user_id, author_name, author_email, topic, neighborhood,
                  content, image_data, likes, supporters_json, feedbacks_json,
                  created_at, updated_at
                )
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                initial_posts,
            )

        # 4. Seed mínimo de Denúncias (apenas se a tabela estiver vazia)
        reports_count = connection.execute("SELECT COUNT(*) FROM reports").fetchone()[0]
        if reports_count == 0:
            initial_reports = (
                (
                    "DEN-2026-000101",
                    morador_id,
                    "ambiental",
                    "Descarte irregular de resíduos sólidos ou entulho",
                    "11460-100 Avenida Oswaldo Cruz - Parque Estuário, Guarujá/SP",
                    "Parque Estuário",
                    "Acúmulo de entulho de obra obstruindo a calçada e a drenagem pluvial próximo ao ponto de ônibus.",
                    -23.9372,
                    -46.2778,
                    now,
                    now,
                    "encaminhada",
                ),
                (
                    "DEN-2026-000102",
                    morador_id,
                    "animal",
                    "Abandono de animal em via pública ou imóvel desocupado",
                    "Av. Rio Amazonas, próx. nº 150 - Perequê, Guarujá/SP",
                    "Perequê",
                    "Cão de porte médio encontrado sem tutor próximo à praça principal, necessitando de triagem veterinária e acolhimento.",
                    -23.9364,
                    -46.1836,
                    now,
                    now,
                    "em_analise",
                ),
            )
            for rep in initial_reports:
                cursor = connection.execute(
                    """
                    INSERT INTO reports(
                      protocol, user_id, category, incident_type, location,
                      neighborhood, description, latitude, longitude,
                      created_at, updated_at, status
                    )
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """,
                    rep,
                )
                connection.execute(
                    """
                    INSERT INTO report_status_history(
                      report_id, previous_status, new_status, changed_by_user_id, changed_at
                    )
                    VALUES (?, NULL, ?, ?, ?)
                    """,
                    (cursor.lastrowid, rep[11], admin_id, now),
                )


def initialize_database(db_path=DATABASE_PATH, seed_defaults=None):
    db_path = Path(db_path)
    db_path.parent.mkdir(parents=True, exist_ok=True)
    seed_locations = json.loads(SEED_PATH.read_text(encoding="utf-8"))

    with closing(sqlite3.connect(db_path)) as connection, connection:
        connection.execute("PRAGMA foreign_keys = ON")
        connection.executescript(SCHEMA_PATH.read_text(encoding="utf-8"))
        user_columns = {
            row[1] for row in connection.execute("PRAGMA table_info(users)")
        }
        for column, definition in (
            ("avatar_storage_key", "TEXT"),
            (
                "avatar_content_type",
                "TEXT CHECK (avatar_content_type IS NULL OR avatar_content_type IN ('image/jpeg', 'image/png', 'image/webp'))",
            ),
            ("accessibility_prefs", "TEXT NOT NULL DEFAULT '{}'"),
            ("privacy_consent_version", "TEXT NOT NULL DEFAULT ''"),
            ("privacy_consent_at", "TEXT NOT NULL DEFAULT ''"),
            ("adult_declared", "INTEGER NOT NULL DEFAULT 0"),
            ("sync_accessibility_opt_in", "INTEGER NOT NULL DEFAULT 0"),
        ):
            if column not in user_columns:
                connection.execute(f"ALTER TABLE users ADD COLUMN {column} {definition}")
        report_columns = {
            row[1] for row in connection.execute("PRAGMA table_info(reports)")
        }
        for column, definition in (
            ("latitude", "REAL CHECK (latitude IS NULL OR latitude BETWEEN -90 AND 90)"),
            ("longitude", "REAL CHECK (longitude IS NULL OR longitude BETWEEN -180 AND 180)"),
            ("neighborhood", "TEXT NOT NULL DEFAULT ''"),
            ("updated_at", "TEXT NOT NULL DEFAULT ''"),
            ("is_anonymous", "INTEGER NOT NULL DEFAULT 0"),
        ):
            if column not in report_columns:
                connection.execute(f"ALTER TABLE reports ADD COLUMN {column} {definition}")
        reports_sql_row = connection.execute(
            "SELECT sql FROM sqlite_master WHERE type = 'table' AND name = 'reports'"
        ).fetchone()
        if reports_sql_row and "category IN ('ambiental', 'animal')" in (reports_sql_row[0] or ""):
            connection.execute("PRAGMA foreign_keys = OFF")
            connection.execute(
                """
                CREATE TABLE reports_migrated (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  protocol TEXT NOT NULL UNIQUE,
                  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE RESTRICT,
                  category TEXT NOT NULL CHECK (category IN ('ambiental', 'animal', 'outros')),
                  incident_type TEXT NOT NULL CHECK (length(incident_type) BETWEEN 3 AND 160),
                  location TEXT NOT NULL CHECK (length(location) BETWEEN 3 AND 300),
                  neighborhood TEXT NOT NULL DEFAULT '',
                  description TEXT NOT NULL CHECK (length(description) BETWEEN 3 AND 2000),
                  latitude REAL CHECK (latitude IS NULL OR latitude BETWEEN -90 AND 90),
                  longitude REAL CHECK (longitude IS NULL OR longitude BETWEEN -180 AND 180),
                  is_anonymous INTEGER NOT NULL DEFAULT 0,
                  created_at TEXT NOT NULL,
                  updated_at TEXT NOT NULL DEFAULT '',
                  status TEXT NOT NULL CHECK (status IN ('recebida', 'em_analise', 'encaminhada', 'em_atendimento', 'concluida'))
                )
                """
            )
            connection.execute(
                """
                INSERT INTO reports_migrated (
                  id, protocol, user_id, category, incident_type, location,
                  neighborhood, description, latitude, longitude, is_anonymous, created_at, updated_at, status
                )
                SELECT
                  id, protocol, user_id, category, incident_type, location,
                  COALESCE(neighborhood, ''), description, latitude, longitude, COALESCE(is_anonymous, 0), created_at,
                  COALESCE(updated_at, ''), status
                FROM reports
                """
            )
            connection.execute("DROP TABLE reports")
            connection.execute("ALTER TABLE reports_migrated RENAME TO reports")
            connection.execute("CREATE INDEX IF NOT EXISTS idx_reports_user_created ON reports(user_id, created_at DESC)")
            connection.execute("CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status)")
            connection.execute("PRAGMA foreign_keys = ON")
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
        connection.execute("PRAGMA user_version = 4")

        now = "2026-12-01T00:00:00+00:00"
        for medicine in MEDICINE_SEED:
            connection.execute(
                """INSERT INTO medicines (name, dosage, category, prescription, documents, pickup_locations, updated_at)
                   SELECT ?, ?, ?, ?, ?, ?, ?
                   WHERE NOT EXISTS (SELECT 1 FROM medicines WHERE name = ? AND dosage = ?)""",
                (*medicine, now, medicine[0], medicine[1]),
            )
        # Importa a base completa de medicamentos da referência do app uma única vez.
        # A interface continua paginando os resultados para não travar o celular.
        existing_anvisa = connection.execute(
            "SELECT 1 FROM medicines WHERE name = ? LIMIT 1", ("- ALCOOL GEL QUALITY",)
        ).fetchone()
        # A importação completa é feita no banco real do aplicativo. Bancos
        # temporários de testes continuam leves e usam apenas o catálogo base.
        if db_path == DATABASE_PATH and not existing_anvisa and REFERENCE_MEDICINES_PATH.is_file():
            try:
                reference_payload = json.loads(REFERENCE_MEDICINES_PATH.read_text(encoding="utf-8"))
                reference_items = reference_payload.get("itens", [])
                for item in reference_items:
                    if not isinstance(item, list) or not item or not str(item[0]).strip():
                        continue
                    name = str(item[0]).strip()
                    active_ingredient = str(item[1] or "").strip() if len(item) > 1 else ""
                    registration = str(item[2] or "").strip() if len(item) > 2 else ""
                    therapeutic_class = str(item[3] or "").strip() if len(item) > 3 else ""
                    category = str(item[4] or "outros").strip() if len(item) > 4 else "outros"
                    dosage = " • ".join(part for part in (active_ingredient, therapeutic_class) if part) or "Registro ANVISA"
                    connection.execute(
                        """INSERT INTO medicines (name, dosage, category, prescription, documents, pickup_locations, updated_at)
                           SELECT ?, ?, ?, ?, ?, ?, ?
                           WHERE NOT EXISTS (SELECT 1 FROM medicines WHERE name = ? AND dosage = ?)""",
                        (name, dosage, category, f"Registro {registration or 'ANVISA'} — consulte a bula e um profissional de saúde.", "Consulte a exigência da receita e os documentos na unidade.", "Farmácias e drogarias; confirme disponibilidade.", now, name, dosage),
                    )
            except (OSError, json.JSONDecodeError, TypeError):
                pass
        for news in NEWS_SEED:
            connection.execute(
                """INSERT INTO health_news (tag, title, summary, body, image_url, published_at, updated_at)
                   SELECT ?, ?, ?, ?, ?, ?, ?
                   WHERE NOT EXISTS (SELECT 1 FROM health_news WHERE title = ?)""",
                (*news, now, news[1]),
            )
        for pharmacy in PHARMACY_SEED:
            connection.execute(
                """INSERT INTO pharmacy_units
                   (id, name, address, neighborhood, city, state, cep, phone, hours, benefits, latitude, longitude, updated_at)
                   SELECT ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
                   WHERE NOT EXISTS (SELECT 1 FROM pharmacy_units WHERE id = ?)""",
                (*pharmacy, now, pharmacy[0]),
            )

    should_seed = (db_path.resolve() == Path(DATABASE_PATH).resolve()) if seed_defaults is None else bool(seed_defaults)
    if should_seed:
        ensure_startup_seed(db_path)


def list_medicines(db_path=DATABASE_PATH):
    with database_connection(db_path) as connection:
        rows = connection.execute(
            "SELECT id, name, dosage, category, prescription, documents, pickup_locations FROM medicines WHERE active = 1 ORDER BY name"
        ).fetchall()
    return [dict(row) for row in rows]


def list_health_news(db_path=DATABASE_PATH):
    with database_connection(db_path) as connection:
        rows = connection.execute(
            "SELECT id, tag, title, summary, body, image_url, published_at FROM health_news WHERE active = 1 ORDER BY published_at DESC, id DESC"
        ).fetchall()
    return [dict(row) for row in rows]


def list_pharmacy_units(db_path=DATABASE_PATH):
    with database_connection(db_path) as connection:
        rows = connection.execute(
            """SELECT id, name, address, neighborhood, city, state, cep, phone, hours,
                      benefits, latitude, longitude
               FROM pharmacy_units WHERE active = 1 ORDER BY city, neighborhood, name"""
        ).fetchall()
    return [dict(row) for row in rows]


@contextmanager
def database_connection(db_path=DATABASE_PATH):
    connection = sqlite3.connect(db_path, timeout=5)
    connection.row_factory = sqlite3.Row
    connection.execute("PRAGMA foreign_keys = ON")
    connection.execute("PRAGMA busy_timeout = 5000")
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
