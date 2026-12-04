CREATE TABLE public.chat_checks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  chat_text text NOT NULL,
  rating text NOT NULL,
  flag_count integer NOT NULL DEFAULT 0,
  self_harm boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, DELETE ON public.chat_checks TO authenticated;
GRANT ALL ON public.chat_checks TO service_role;
ALTER TABLE public.chat_checks ENABLE ROW LEVEL SECURITY;
CREATE INDEX chat_checks_user_created_idx ON public.chat_checks (user_id, created_at DESC);
CREATE POLICY "Own checks select" ON public.chat_checks FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
CREATE POLICY "Own checks insert" ON public.chat_checks FOR INSERT TO authenticated WITH CHECK ((select auth.uid()) = user_id);
CREATE POLICY "Own checks delete" ON public.chat_checks FOR DELETE TO authenticated USING ((select auth.uid()) = user_id);