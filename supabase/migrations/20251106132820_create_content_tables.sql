/*
  # Multi-language content schema for Namanganmash website

  1. New Tables
    - `translations`
      - `id` (uuid, primary key)
      - `key` (text, unique identifier for content)
      - `uz` (text, Uzbek translation)
      - `ru` (text, Russian translation)
      - `en` (text, English translation)
      - `created_at` (timestamptz)
    
    - `testimonials`
      - `id` (uuid, primary key)
      - `name_uz` (text)
      - `name_ru` (text)
      - `name_en` (text)
      - `text_uz` (text)
      - `text_ru` (text)
      - `text_en` (text)
      - `date` (text)
      - `order_index` (integer)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add public read access policies (no authentication required for public website)
*/

CREATE TABLE IF NOT EXISTS translations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  key text UNIQUE NOT NULL,
  uz text NOT NULL DEFAULT '',
  ru text NOT NULL DEFAULT '',
  en text NOT NULL DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE translations ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read translations"
  ON translations
  FOR SELECT
  TO anon
  USING (true);

CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_uz text NOT NULL DEFAULT '',
  name_ru text NOT NULL DEFAULT '',
  name_en text NOT NULL DEFAULT '',
  text_uz text NOT NULL DEFAULT '',
  text_ru text NOT NULL DEFAULT '',
  text_en text NOT NULL DEFAULT '',
  date text NOT NULL DEFAULT '',
  order_index integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read testimonials"
  ON testimonials
  FOR SELECT
  TO anon
  USING (true);