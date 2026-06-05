-- Allow anonymous visitors to submit domain sale enquiries from the public form
ALTER TABLE public.business_queries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Anyone can insert business queries" ON public.business_queries;

CREATE POLICY "Anyone can insert business queries"
ON public.business_queries
FOR INSERT
TO anon, authenticated
WITH CHECK (true);
