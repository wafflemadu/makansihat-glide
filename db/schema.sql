-- MakanSihat database tables (Postgres), as used by the Glide app.
CREATE TABLE foods (
  id bigserial PRIMARY KEY,
  name text, name_bm text, portion text, portion_bm text,
  grams numeric, calories numeric, sodium_mg numeric, sugar_g numeric,
  sat_fat_g numeric, total_fat_g numeric, carbs_g numeric,
  share numeric, share_diabetes numeric, photo text,
  better_for text[] NOT NULL DEFAULT '{}',
  description text, description_bm text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE profiles (
  id bigserial PRIMARY KEY,
  user_id text, email text, name text, age numeric,
  high_blood_pressure boolean, diabetes boolean, high_cholesterol boolean, none_or_not_sure boolean,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE meals (
  id bigserial PRIMARY KEY,
  user_id text, user_email text, food text, portion numeric,
  meal_type text, date date, result text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE feedback (
  id bigserial PRIMARY KEY,
  user_id text, user_email text,
  overall integer NOT NULL, easy integer NOT NULL, useful integer NOT NULL, comment text,
  created_at timestamptz NOT NULL DEFAULT now()
);
