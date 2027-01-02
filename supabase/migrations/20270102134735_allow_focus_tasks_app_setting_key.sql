-- Allow the Phoenix Focus List setting while preserving existing Bible-plan keys.
-- The existing owner-scoped RLS policy and table grants remain unchanged.
ALTER TABLE public.user_app_settings
  DROP CONSTRAINT user_app_settings_setting_key_check;

ALTER TABLE public.user_app_settings
  ADD CONSTRAINT user_app_settings_setting_key_check
  CHECK (
    setting_key = ANY (
      ARRAY[
        'bible_plan_start_date'::text,
        'active_bible_plan_id'::text,
        'phoenix.focus_tasks.v1'::text
      ]
    )
  );
