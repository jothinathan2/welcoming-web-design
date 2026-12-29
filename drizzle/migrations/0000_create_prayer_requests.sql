CREATE TABLE public.prayer_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  requester_name text,
  request_text text NOT NULL,
  is_anonymous boolean NOT NULL DEFAULT true,
  share_publicly boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT prayer_requests_status_check CHECK (status IN ('pending', 'approved', 'rejected')),
  CONSTRAINT prayer_requests_message_length_check CHECK (char_length(btrim(request_text)) BETWEEN 10 AND 1500),
  CONSTRAINT prayer_requests_name_length_check CHECK (requester_name IS NULL OR char_length(btrim(requester_name)) BETWEEN 1 AND 80),
  CONSTRAINT prayer_requests_named_requester_check CHECK (is_anonymous OR requester_name IS NOT NULL)
);

CREATE INDEX prayer_requests_public_feed_idx ON public.prayer_requests (created_at DESC) WHERE status = 'approved' AND share_publicly = true;

GRANT SELECT ON public.prayer_requests TO anon, authenticated;
GRANT INSERT (requester_name, request_text, is_anonymous, share_publicly) ON public.prayer_requests TO anon, authenticated;
GRANT ALL ON public.prayer_requests TO service_role;

ALTER TABLE public.prayer_requests ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Visitors can submit pending prayer requests"
  ON public.prayer_requests
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'pending');

CREATE POLICY "Visitors can read approved shared prayer requests"
  ON public.prayer_requests
  FOR SELECT
  TO anon, authenticated
  USING (status = 'approved' AND share_publicly = true);