-- Phoenix OS security hardening: least-privilege public API surface
-- Target: Supabase PostgreSQL 17, Phoenix-growth-os.
-- Scope: existing public application tables/functions and future objects created by postgres.
-- Preserves authenticated CRUD and all existing RLS policies.
-- Does not change academic ownership, table data, triggers, or service_role table privileges.
--
-- NOTE: Supabase-managed default ACLs owned by supabase_admin are not changed here.
-- Application migrations should create public objects as postgres and use explicit grants.

-- 1. Remove anonymous access to private application tables.
REVOKE ALL PRIVILEGES ON ALL TABLES IN SCHEMA public FROM anon;

-- 2. Keep authenticated row-level CRUD, but remove table-management privileges.
REVOKE TRUNCATE, REFERENCES, TRIGGER, MAINTAIN
ON ALL TABLES IN SCHEMA public
FROM authenticated;

-- 3. Restrict the eight existing academic trigger functions.
-- Their bodies use schema-qualified table references, so an empty search_path is safe.
-- The two former SECURITY DEFINER functions are trigger-only and can run as invoker:
-- their queries are scoped by the existing user_id RLS policies.
DO $security_hardening$
DECLARE
  function_name text;
  trigger_functions text[] := ARRAY[
    'prevent_selected_attempt_score_change',
    'validate_academic_assessment_weights',
    'validate_academic_attempt_score',
    'validate_academic_result_score',
    'validate_assessment_max_score_update',
    'validate_learning_assessment_score',
    'validate_selected_academic_attempt',
    'validate_session_topic_course'
  ];
BEGIN
  FOREACH function_name IN ARRAY trigger_functions LOOP
    IF to_regprocedure(format('public.%I()', function_name)) IS NOT NULL THEN
      EXECUTE format(
        'ALTER FUNCTION public.%I() SET search_path = %L',
        function_name,
        ''
      );

      EXECUTE format(
        'REVOKE EXECUTE ON FUNCTION public.%I() FROM PUBLIC, anon, authenticated',
        function_name
      );
    END IF;
  END LOOP;

  IF to_regprocedure('public.validate_learning_assessment_score()') IS NOT NULL THEN
    ALTER FUNCTION public.validate_learning_assessment_score() SECURITY INVOKER;
  END IF;

  IF to_regprocedure('public.validate_session_topic_course()') IS NOT NULL THEN
    ALTER FUNCTION public.validate_session_topic_course() SECURITY INVOKER;
  END IF;
END
$security_hardening$;

-- 4. Make future objects created by postgres least-privilege by default.
-- Authenticated retains normal row-level CRUD on new public tables.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON TABLES FROM anon;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON TABLES FROM authenticated;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE ALL ON SEQUENCES FROM anon;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE UPDATE ON SEQUENCES FROM authenticated;

-- PostgreSQL grants EXECUTE to PUBLIC by default. Remove that global default,
-- then require explicit grants for any future public-schema API function.
ALTER DEFAULT PRIVILEGES FOR ROLE postgres
  REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public
  REVOKE EXECUTE ON FUNCTIONS FROM anon, authenticated, service_role;
