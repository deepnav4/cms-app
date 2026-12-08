CREATE TABLE IF NOT EXISTS site_pages (
  slug TEXT PRIMARY KEY CHECK (slug IN ('home', 'about', 'services', 'journal', 'contact')),
  eyebrow TEXT NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  body TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
