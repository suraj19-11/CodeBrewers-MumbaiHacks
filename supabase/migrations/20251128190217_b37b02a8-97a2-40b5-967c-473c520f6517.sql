-- Create table for storing call analyses
CREATE TABLE IF NOT EXISTS public.call_analyses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transcript TEXT NOT NULL,
  summary TEXT,
  risk_score INTEGER CHECK (risk_score >= 0 AND risk_score <= 100),
  risk_level TEXT CHECK (risk_level IN ('low', 'medium', 'high')),
  red_flags JSONB DEFAULT '[]'::jsonb,
  suggestions JSONB DEFAULT '[]'::jsonb,
  safety_tips JSONB DEFAULT '[]'::jsonb,
  product_type TEXT,
  agent_name TEXT,
  status TEXT DEFAULT 'analyzed' CHECK (status IN ('analyzed', 'needs_review', 'compliant')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable RLS on call_analyses
ALTER TABLE public.call_analyses ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert call analyses (public demo feature)
CREATE POLICY "Anyone can insert call analyses"
ON public.call_analyses
FOR INSERT
WITH CHECK (true);

-- Policy: Anyone can view call analyses
CREATE POLICY "Anyone can view call analyses"
ON public.call_analyses
FOR SELECT
USING (true);

-- Create index for faster queries
CREATE INDEX IF NOT EXISTS idx_call_analyses_created_at ON public.call_analyses(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_call_analyses_risk_level ON public.call_analyses(risk_level);

-- Create table for contact form submissions
CREATE TABLE IF NOT EXISTS public.contact_submissions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  organization TEXT,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable RLS on contact_submissions
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;

-- Policy: Anyone can insert contact submissions
CREATE POLICY "Anyone can insert contact submissions"
ON public.contact_submissions
FOR INSERT
WITH CHECK (true);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_call_analyses_updated_at
BEFORE UPDATE ON public.call_analyses
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();