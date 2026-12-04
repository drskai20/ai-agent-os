-- Members can only ever reach their own rows. The app switches to app_member for member work.
--> statement-breakpoint
DO $$ BEGIN CREATE ROLE app_member NOLOGIN NOBYPASSRLS; EXCEPTION WHEN duplicate_object THEN NULL; END $$;
--> statement-breakpoint
GRANT USAGE ON SCHEMA public TO app_member;
--> statement-breakpoint
ALTER TABLE sign_in_codes ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE sign_in_codes FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON sign_in_codes TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON sign_in_codes TO app_member;
--> statement-breakpoint
ALTER TABLE sign_in_links ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE sign_in_links FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON sign_in_links TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON sign_in_links TO app_member;
--> statement-breakpoint
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE sessions FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON sessions TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON sessions TO app_member;
--> statement-breakpoint
ALTER TABLE engine_connections ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE engine_connections FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON engine_connections TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON engine_connections TO app_member;
--> statement-breakpoint
ALTER TABLE engine_preferences ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE engine_preferences FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON engine_preferences TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON engine_preferences TO app_member;
--> statement-breakpoint
ALTER TABLE routing_picks ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE routing_picks FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON routing_picks TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON routing_picks TO app_member;
--> statement-breakpoint
ALTER TABLE agents ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE agents FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON agents TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON agents TO app_member;
--> statement-breakpoint
ALTER TABLE runs ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE runs FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON runs TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON runs TO app_member;
--> statement-breakpoint
ALTER TABLE run_steps ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE run_steps FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON run_steps TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON run_steps TO app_member;
--> statement-breakpoint
ALTER TABLE approvals ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE approvals FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON approvals TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON approvals TO app_member;
--> statement-breakpoint
ALTER TABLE usage_events ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE usage_events FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON usage_events TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON usage_events TO app_member;
--> statement-breakpoint
ALTER TABLE board_tasks ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE board_tasks FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON board_tasks TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON board_tasks TO app_member;
--> statement-breakpoint
ALTER TABLE brain_notes ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE brain_notes FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON brain_notes TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON brain_notes TO app_member;
--> statement-breakpoint
ALTER TABLE brain_links ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE brain_links FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON brain_links TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON brain_links TO app_member;
--> statement-breakpoint
ALTER TABLE challenge_enrolments ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE challenge_enrolments FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON challenge_enrolments TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON challenge_enrolments TO app_member;
--> statement-breakpoint
ALTER TABLE outreach_logs ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE outreach_logs FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON outreach_logs TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON outreach_logs TO app_member;
--> statement-breakpoint
ALTER TABLE suite_projects ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE suite_projects FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON suite_projects TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON suite_projects TO app_member;
--> statement-breakpoint
ALTER TABLE thumbnail_renders ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE thumbnail_renders FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON thumbnail_renders TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON thumbnail_renders TO app_member;
--> statement-breakpoint
ALTER TABLE subscriptions ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE subscriptions FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON subscriptions TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON subscriptions TO app_member;
--> statement-breakpoint
ALTER TABLE confirm_codes ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE confirm_codes FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON confirm_codes TO app_member USING (member_id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (member_id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON confirm_codes TO app_member;
--> statement-breakpoint
ALTER TABLE members ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE members FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY own_rows ON members TO app_member USING (id = nullif(current_setting('app.member_id', true), '')) WITH CHECK (id = nullif(current_setting('app.member_id', true), ''));
--> statement-breakpoint
GRANT SELECT ON members TO app_member;
--> statement-breakpoint
GRANT SELECT ON tool_flags TO app_member;
