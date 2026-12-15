export const SCHEMA_SQL = `
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS styles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  category TEXT NOT NULL DEFAULT '3d-code',
  primary_engine TEXT NOT NULL DEFAULT 'threejs',
  secondary_engines TEXT NOT NULL DEFAULT '[]',
  hybrid_ai_tool TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'refs_ready', 'guide_ready', 'skill_ready', 'archived')),
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS style_references (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  style_id INTEGER NOT NULL,
  title TEXT NOT NULL,
  source_url TEXT,
  local_path TEXT,
  duration_sec REAL,
  aspect_ratio TEXT,
  contact_sheet_path TEXT,
  metrics_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (style_id) REFERENCES styles(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS style_guides (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  style_id INTEGER NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  file_path TEXT NOT NULL,
  measured_metrics_json TEXT NOT NULL DEFAULT '{}',
  checklist_json TEXT NOT NULL DEFAULT '[]',
  validated INTEGER NOT NULL DEFAULT 0 CHECK (validated IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  UNIQUE(style_id, version),
  FOREIGN KEY (style_id) REFERENCES styles(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS style_skills (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  style_id INTEGER NOT NULL UNIQUE,
  skill_name TEXT NOT NULL UNIQUE,
  skill_dir TEXT NOT NULL,
  version INTEGER NOT NULL DEFAULT 1,
  guide_version INTEGER,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (style_id) REFERENCES styles(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS projects (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  style_id INTEGER,
  platform TEXT NOT NULL DEFAULT 'shorts' CHECK (platform IN ('shorts', 'reels', 'tiktok', 'youtube', 'custom')),
  aspect_ratio TEXT NOT NULL DEFAULT '9:16',
  target_duration_sec INTEGER NOT NULL DEFAULT 15,
  render_engines_json TEXT NOT NULL DEFAULT '["threejs"]',
  brief TEXT,
  script_text TEXT,
  project_dir TEXT NOT NULL,
  output_video_path TEXT,
  status TEXT NOT NULL DEFAULT 'briefing' CHECK (status IN ('briefing', 'demo', 'qa', 'final', 'published')),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (style_id) REFERENCES styles(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS qa_reviews (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  project_id INTEGER NOT NULL,
  iteration INTEGER NOT NULL DEFAULT 1,
  contact_sheet_path TEXT,
  issues_json TEXT NOT NULL DEFAULT '[]',
  fixes_applied_json TEXT NOT NULL DEFAULT '[]',
  approved INTEGER NOT NULL DEFAULT 0 CHECK (approved IN (0, 1)),
  lesson_learned TEXT,
  propagated_to_skill INTEGER NOT NULL DEFAULT 0 CHECK (propagated_to_skill IN (0, 1)),
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS voice_profiles (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  provider TEXT NOT NULL DEFAULT 'edge-tts' CHECK (provider IN ('edge-tts', 'local-clone', 'elevenlabs', 'windows-sapi')),
  voice_id TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'pt-PT',
  rate TEXT NOT NULL DEFAULT '+0%',
  pitch TEXT NOT NULL DEFAULT '+0Hz',
  sample_path TEXT,
  is_default INTEGER NOT NULL DEFAULT 0 CHECK (is_default IN (0, 1)),
  notes TEXT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  updated_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_references_style_id ON style_references(style_id);
CREATE INDEX IF NOT EXISTS idx_guides_style_id ON style_guides(style_id);
CREATE INDEX IF NOT EXISTS idx_projects_style_id ON projects(style_id);
CREATE INDEX IF NOT EXISTS idx_qa_project_id ON qa_reviews(project_id);
CREATE INDEX IF NOT EXISTS idx_voices_provider ON voice_profiles(provider);
`;
