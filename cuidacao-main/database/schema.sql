CREATE TABLE IF NOT EXISTS map_locations (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('saude', 'ambiental', 'animal', 'popular')),
  badge TEXT NOT NULL,
  color TEXT NOT NULL,
  latitude REAL NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude REAL NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  description TEXT NOT NULL,
  address TEXT NOT NULL,
  contact TEXT NOT NULL,
  hours TEXT NOT NULL,
  category_id TEXT NOT NULL DEFAULT '',
  category_name TEXT NOT NULL DEFAULT '',
  domain TEXT NOT NULL DEFAULT 'health',
  icon_type TEXT NOT NULL DEFAULT 'clinic',
  has_popular_pharmacy INTEGER NOT NULL DEFAULT 0,
  opening_hours TEXT NOT NULL DEFAULT '{}',
  services TEXT NOT NULL DEFAULT '[]',
  overall_score REAL NOT NULL DEFAULT 0,
  total_reviews INTEGER NOT NULL DEFAULT 0,
  avg_wait_time REAL NOT NULL DEFAULT 0,
  avg_accessibility REAL NOT NULL DEFAULT 0,
  avg_humanized_care REAL NOT NULL DEFAULT 0
);

CREATE INDEX IF NOT EXISTS idx_map_locations_category
  ON map_locations(category);

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL CHECK (length(name) BETWEEN 2 AND 120),
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  neighborhood TEXT NOT NULL DEFAULT '',
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL DEFAULT 'citizen' CHECK (role IN ('citizen', 'admin')),
  avatar_storage_key TEXT,
  avatar_content_type TEXT CHECK (avatar_content_type IS NULL OR avatar_content_type IN ('image/jpeg', 'image/png', 'image/webp')),
  accessibility_prefs TEXT NOT NULL DEFAULT '{}',
  privacy_consent_version TEXT NOT NULL DEFAULT '',
  privacy_consent_at TEXT NOT NULL DEFAULT '',
  adult_declared INTEGER NOT NULL DEFAULT 0,
  sync_accessibility_opt_in INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  csrf_hash TEXT NOT NULL,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_sessions_expiration ON sessions(expires_at);

CREATE TABLE IF NOT EXISTS login_attempts (
  bucket_key TEXT PRIMARY KEY,
  failures INTEGER NOT NULL DEFAULT 0,
  window_started_at TEXT NOT NULL,
  locked_until TEXT
);

CREATE TABLE IF NOT EXISTS reports (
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
);
CREATE INDEX IF NOT EXISTS idx_reports_user_created ON reports(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_reports_status ON reports(status);

CREATE TABLE IF NOT EXISTS report_status_history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  report_id INTEGER NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  previous_status TEXT CHECK (previous_status IS NULL OR previous_status IN ('recebida', 'em_analise', 'encaminhada', 'em_atendimento', 'concluida')),
  new_status TEXT NOT NULL CHECK (new_status IN ('recebida', 'em_analise', 'encaminhada', 'em_atendimento', 'concluida')),
  changed_by_user_id TEXT REFERENCES users(id) ON DELETE SET NULL,
  changed_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_report_history_report ON report_status_history(report_id, changed_at);

CREATE TABLE IF NOT EXISTS report_photos (
  id TEXT PRIMARY KEY,
  report_id INTEGER NOT NULL REFERENCES reports(id) ON DELETE CASCADE,
  storage_key TEXT NOT NULL UNIQUE,
  content_type TEXT NOT NULL CHECK (content_type IN ('image/jpeg', 'image/png', 'image/webp')),
  file_size INTEGER NOT NULL CHECK (file_size BETWEEN 1 AND 5242880),
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_report_photos_report ON report_photos(report_id);

CREATE TABLE IF NOT EXISTS notifications (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  report_id INTEGER REFERENCES reports(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('report_received', 'report_status')),
  message TEXT NOT NULL CHECK (length(message) BETWEEN 1 AND 500),
  created_at TEXT NOT NULL,
  read_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_notifications_user_created ON notifications(user_id, created_at DESC);

-- Conteúdo de saúde compartilhado pelo site e pelo aplicativo.
-- Esses dados ficam no mesmo SQLite do mapa, autenticação e denúncias.
CREATE TABLE IF NOT EXISTS medicines (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  dosage TEXT NOT NULL,
  category TEXT NOT NULL,
  prescription TEXT NOT NULL,
  documents TEXT NOT NULL,
  pickup_locations TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_medicines_active_category ON medicines(active, category, name);

CREATE TABLE IF NOT EXISTS health_news (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tag TEXT NOT NULL,
  title TEXT NOT NULL,
  summary TEXT NOT NULL,
  body TEXT NOT NULL,
  image_url TEXT NOT NULL DEFAULT '',
  published_at TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_health_news_active_date ON health_news(active, published_at DESC);

CREATE TABLE IF NOT EXISTS pharmacy_units (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  address TEXT NOT NULL,
  neighborhood TEXT NOT NULL,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  cep TEXT NOT NULL,
  phone TEXT NOT NULL,
  hours TEXT NOT NULL,
  benefits TEXT NOT NULL,
  latitude REAL NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude REAL NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_pharmacy_units_active_neighborhood ON pharmacy_units(active, neighborhood);

CREATE TABLE IF NOT EXISTS community_posts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  author_name TEXT NOT NULL,
  author_email TEXT NOT NULL DEFAULT '',
  topic TEXT NOT NULL CHECK (length(topic) BETWEEN 2 AND 100),
  neighborhood TEXT NOT NULL DEFAULT '',
  content TEXT NOT NULL CHECK (length(content) BETWEEN 1 AND 1000),
  image_data TEXT NOT NULL DEFAULT '',
  likes INTEGER NOT NULL DEFAULT 0,
  supporters_json TEXT NOT NULL DEFAULT '[]',
  feedbacks_json TEXT NOT NULL DEFAULT '[]',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_community_posts_created ON community_posts(created_at DESC, id DESC);

CREATE TABLE IF NOT EXISTS audit_logs (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  actor_user_id TEXT,
  actor_email TEXT,
  action TEXT NOT NULL,
  target_type TEXT,
  target_id TEXT,
  details TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON audit_logs(created_at DESC, id DESC);
