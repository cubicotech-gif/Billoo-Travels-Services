-- ─────────────────────────────────────────────────────────────────────────────
-- 014 · VISAJET BY BILLOO — online visa service
--   visa_countries     admin edits on top of the built-in country catalogue
--                      (src/lib/visa.ts). One row per edited / added country.
--   visa_applications  applications submitted from /visa/<country>
--   visa-docs bucket   PRIVATE storage for passport scans, photos, statements.
--                      Files are only reachable through short-lived signed
--                      links generated for logged-in admins.
-- RLS is on with no policies: only the server (service role) can read/write.
-- Safe to re-run.
-- ─────────────────────────────────────────────────────────────────────────────

CREATE TABLE IF NOT EXISTS visa_countries (
  slug       TEXT PRIMARY KEY,
  data       JSONB NOT NULL DEFAULT '{}'::jsonb,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS visa_applications (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ref           TEXT UNIQUE NOT NULL,
  country_slug  TEXT NOT NULL,
  country_name  TEXT NOT NULL,
  visa_type     TEXT NOT NULL,
  route         TEXT NOT NULL DEFAULT 'standard',  -- standard, or a conditional route id (e.g. evisa-with-us-uk-visa)
  speed         TEXT NOT NULL DEFAULT 'standard',
  nationality   TEXT,
  full_name     TEXT NOT NULL,
  phone         TEXT NOT NULL,
  email         TEXT NOT NULL,
  city          TEXT,
  travel_date   DATE,
  travellers    INT NOT NULL DEFAULT 1,
  notes         TEXT,
  documents     JSONB NOT NULL DEFAULT '[]'::jsonb,
  quoted_total  NUMERIC(10,2),          -- USD estimate at time of applying
  status        TEXT NOT NULL DEFAULT 'new',
  admin_notes   TEXT,
  created_at    TIMESTAMPTZ NOT NULL DEFAULT now()
);

ALTER TABLE visa_applications ADD COLUMN IF NOT EXISTS route TEXT NOT NULL DEFAULT 'standard';

CREATE INDEX IF NOT EXISTS visa_applications_created_idx ON visa_applications (created_at DESC);

ALTER TABLE visa_countries    ENABLE ROW LEVEL SECURITY;
ALTER TABLE visa_applications ENABLE ROW LEVEL SECURITY;

INSERT INTO storage.buckets (id, name, public, file_size_limit)
VALUES ('visa-docs', 'visa-docs', false, 10485760)
ON CONFLICT (id) DO UPDATE SET public = false;
