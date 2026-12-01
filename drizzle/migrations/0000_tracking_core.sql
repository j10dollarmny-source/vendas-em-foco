
CREATE TABLE public.meta_connections (
  user_id uuid PRIMARY KEY,
  meta_user_name text,
  ad_account_id text,
  ad_account_name text,
  currency text,
  token_expires_at timestamptz,
  connected_at timestamptz NOT NULL DEFAULT now(),
  last_sync_at timestamptz,
  last_error text
);
GRANT SELECT ON public.meta_connections TO authenticated;
GRANT ALL ON public.meta_connections TO service_role;
ALTER TABLE public.meta_connections ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own meta connection" ON public.meta_connections FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);

CREATE TABLE public.meta_tokens (
  user_id uuid PRIMARY KEY,
  access_token text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.meta_tokens TO service_role;
ALTER TABLE public.meta_tokens ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.ad_insights (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  ad_account_id text NOT NULL,
  date date NOT NULL,
  campaign_id text, campaign_name text,
  adset_id text, adset_name text,
  ad_id text NOT NULL, ad_name text,
  spend numeric NOT NULL DEFAULT 0,
  impressions bigint NOT NULL DEFAULT 0,
  reach bigint NOT NULL DEFAULT 0,
  clicks bigint NOT NULL DEFAULT 0,
  meta_purchases numeric NOT NULL DEFAULT 0,
  meta_purchase_value numeric NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, ad_id, date)
);
CREATE INDEX ad_insights_user_date_idx ON public.ad_insights (user_id, date DESC);
GRANT SELECT ON public.ad_insights TO authenticated;
GRANT ALL ON public.ad_insights TO service_role;
ALTER TABLE public.ad_insights ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own insights" ON public.ad_insights FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);

CREATE TABLE public.sync_runs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  source text NOT NULL DEFAULT 'meta',
  trigger text NOT NULL DEFAULT 'manual',
  started_at timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz,
  status text NOT NULL DEFAULT 'running',
  rows_synced int NOT NULL DEFAULT 0,
  error text
);
CREATE INDEX sync_runs_user_idx ON public.sync_runs (user_id, started_at DESC);
GRANT SELECT ON public.sync_runs TO authenticated;
GRANT ALL ON public.sync_runs TO service_role;
ALTER TABLE public.sync_runs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own sync runs" ON public.sync_runs FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);

CREATE TABLE public.cakto_integrations (
  user_id uuid PRIMARY KEY,
  webhook_token text NOT NULL UNIQUE DEFAULT encode(gen_random_bytes(24), 'hex'),
  has_secret boolean NOT NULL DEFAULT false,
  last_event_at timestamptz,
  last_event_type text,
  last_error text,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT ON public.cakto_integrations TO authenticated;
GRANT ALL ON public.cakto_integrations TO service_role;
ALTER TABLE public.cakto_integrations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own cakto" ON public.cakto_integrations FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);

CREATE TABLE public.cakto_secrets (
  user_id uuid PRIMARY KEY,
  secret text NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT ALL ON public.cakto_secrets TO service_role;
ALTER TABLE public.cakto_secrets ENABLE ROW LEVEL SECURITY;

CREATE TABLE public.webhook_events (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  provider text NOT NULL DEFAULT 'cakto',
  event_key text NOT NULL,
  event_type text NOT NULL,
  order_id text,
  status text NOT NULL DEFAULT 'processed',
  error text,
  payload jsonb,
  received_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, event_key)
);
CREATE INDEX webhook_events_user_idx ON public.webhook_events (user_id, received_at DESC);
GRANT SELECT ON public.webhook_events TO authenticated;
GRANT ALL ON public.webhook_events TO service_role;
ALTER TABLE public.webhook_events ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own events" ON public.webhook_events FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);

CREATE TABLE public.sales (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  order_id text NOT NULL,
  ref_id text,
  product_id text, product_name text,
  amount numeric NOT NULL DEFAULT 0,
  currency text NOT NULL DEFAULT 'BRL',
  status text NOT NULL,
  payment_method text,
  sale_at timestamptz NOT NULL DEFAULT now(),
  refunded_at timestamptz,
  utm_source text, utm_medium text, utm_campaign text, utm_content text, utm_term text,
  sck text, src text, fbclid text,
  campaign_id text, adset_id text, ad_id text,
  attribution text NOT NULL DEFAULT 'none',
  last_event_key text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, order_id)
);
CREATE INDEX sales_user_date_idx ON public.sales (user_id, sale_at DESC);
GRANT SELECT ON public.sales TO authenticated;
GRANT ALL ON public.sales TO service_role;
ALTER TABLE public.sales ENABLE ROW LEVEL SECURITY;
CREATE POLICY "own sales" ON public.sales FOR SELECT TO authenticated USING ((select auth.uid()) = user_id);
