CREATE TABLE public.enquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  created_at timestamptz NOT NULL DEFAULT now(),
  interest text NOT NULL,
  name text NOT NULL,
  email text NOT NULL,
  organisation text,
  message text NOT NULL DEFAULT ''
);
CREATE INDEX enquiries_created_at_idx ON public.enquiries (created_at DESC);
GRANT ALL ON public.enquiries TO service_role;
ALTER TABLE public.enquiries ENABLE ROW LEVEL SECURITY;