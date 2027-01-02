-- Phoenix OS core schema baseline
-- Snapshot source: Supabase project Phoenix-growth-os (read-only inspection, 2026-12-30).
-- Scope: the seven non-academic Phoenix OS tables only.
-- Academic tables, their functions and triggers are deliberately excluded pending the
-- user's ownership decision. This file does not reconcile or modify remote migration history.
--
-- This is a baseline for a clean Supabase local database. Do not apply to the live project.

CREATE TABLE public.bible_reflections (
  user_id uuid NOT NULL,
  record_key text NOT NULL,
  data jsonb NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT bible_reflections_pkey PRIMARY KEY (user_id, record_key),
  CONSTRAINT bible_reflections_data_check CHECK (jsonb_typeof(data) = 'object'::text),
  CONSTRAINT bible_reflections_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE TABLE public.custom_bible_plans (
  user_id uuid NOT NULL,
  record_key text NOT NULL,
  data jsonb NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT custom_bible_plans_pkey PRIMARY KEY (user_id, record_key),
  CONSTRAINT custom_bible_plans_data_check CHECK (jsonb_typeof(data) = 'object'::text),
  CONSTRAINT custom_bible_plans_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE TABLE public.daily_reviews (
  user_id uuid NOT NULL,
  record_key text NOT NULL,
  data jsonb NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT daily_reviews_pkey PRIMARY KEY (user_id, record_key),
  CONSTRAINT daily_reviews_data_check CHECK (jsonb_typeof(data) = 'object'::text),
  CONSTRAINT daily_reviews_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE TABLE public.diary_entries (
  user_id uuid NOT NULL,
  record_key text NOT NULL,
  data jsonb NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT diary_entries_pkey PRIMARY KEY (user_id, record_key),
  CONSTRAINT diary_entries_data_check CHECK (jsonb_typeof(data) = 'object'::text),
  CONSTRAINT diary_entries_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE TABLE public.goal_plans (
  user_id uuid NOT NULL,
  record_key text NOT NULL,
  data jsonb NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT goal_plans_pkey PRIMARY KEY (user_id, record_key),
  CONSTRAINT goal_plans_data_check CHECK (jsonb_typeof(data) = 'object'::text),
  CONSTRAINT goal_plans_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE TABLE public.user_app_settings (
  user_id uuid NOT NULL,
  setting_key text NOT NULL,
  setting_value text,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT user_app_settings_pkey PRIMARY KEY (user_id, setting_key),
  CONSTRAINT user_app_settings_setting_key_check
    CHECK (setting_key = ANY (ARRAY['bible_plan_start_date'::text, 'active_bible_plan_id'::text])),
  CONSTRAINT user_app_settings_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

CREATE TABLE public.weekly_reviews (
  user_id uuid NOT NULL,
  record_key text NOT NULL,
  data jsonb NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT weekly_reviews_pkey PRIMARY KEY (user_id, record_key),
  CONSTRAINT weekly_reviews_data_check CHECK (jsonb_typeof(data) = 'object'::text),
  CONSTRAINT weekly_reviews_user_id_fkey
    FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE
);

-- The live schema has no secondary indexes or sequences for these seven tables.
-- Their composite primary keys create the corresponding unique btree indexes.

ALTER TABLE public.bible_reflections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.custom_bible_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.daily_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.diary_entries ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.goal_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_app_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.weekly_reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage their own Bible reflections"
  ON public.bible_reflections
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage their own custom Bible plans"
  ON public.custom_bible_plans
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage their own daily reviews"
  ON public.daily_reviews
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage their own diary entries"
  ON public.diary_entries
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage their own goal plans"
  ON public.goal_plans
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage their own app settings"
  ON public.user_app_settings
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users manage their own weekly reviews"
  ON public.weekly_reviews
  FOR ALL TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Least-privilege Data API grants.
-- No anonymous policies exist; anon receives no access to private user tables.
-- Authenticated users receive only row-level CRUD, constrained by the owner policies.
-- service_role retains its privileged backend access.
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.bible_reflections,
  public.custom_bible_plans,
  public.daily_reviews,
  public.diary_entries,
  public.goal_plans,
  public.user_app_settings,
  public.weekly_reviews
TO authenticated;

GRANT ALL PRIVILEGES ON TABLE
  public.bible_reflections,
  public.custom_bible_plans,
  public.daily_reviews,
  public.diary_entries,
  public.goal_plans,
  public.user_app_settings,
  public.weekly_reviews
TO service_role;
