-- Akili Forge Database Schema
-- Created for: Akili Forge (Forge Smarter. Build African.)

-- 1. Profiles Table
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    username TEXT UNIQUE,
    full_name TEXT,
    avatar_url TEXT,
    bio TEXT,
    github_link TEXT,
    plan TEXT DEFAULT 'free' CHECK (plan IN ('free', 'pro', 'team')),
    role TEXT,
    interests TEXT[],
    language TEXT DEFAULT 'en' CHECK (language IN ('en', 'sw')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS for Profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles
    FOR SELECT USING (true);

CREATE POLICY "Users can insert their own profile." ON public.profiles
    FOR INSERT WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile." ON public.profiles
    FOR UPDATE USING (auth.uid() = id);

-- 2. AI Prompts Table
CREATE TABLE IF NOT EXISTS public.ai_prompts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    category TEXT NOT NULL CHECK (category IN ('Code Generation', 'Debugging Help', 'API Documentation', 'System Design', 'Code Checklist', 'Interview Prep')),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    is_pro BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS for AI Prompts
ALTER TABLE public.ai_prompts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Prompts are viewable by authenticated users." ON public.ai_prompts
    FOR SELECT TO authenticated USING (
        CASE 
            WHEN is_pro = false THEN true
            WHEN is_pro = true THEN (
                SELECT plan FROM public.profiles WHERE id = auth.uid()
            ) IN ('pro', 'team')
            ELSE false
        END
    );

-- 3. Dev Tools Table
CREATE TABLE IF NOT EXISTS public.dev_tools (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT NOT NULL,
    url TEXT NOT NULL,
    category TEXT NOT NULL,
    price_type TEXT CHECK (price_type IN ('free', 'paid')),
    is_african_built BOOLEAN DEFAULT false,
    submitted_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS for Dev Tools
ALTER TABLE public.dev_tools ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Tools are viewable by everyone." ON public.dev_tools
    FOR SELECT USING (true);

CREATE POLICY "Pro/Team users can submit tools." ON public.dev_tools
    FOR INSERT TO authenticated WITH CHECK (
        (SELECT plan FROM public.profiles WHERE id = auth.uid()) IN ('pro', 'team')
    );

-- 4. Job Listings Table
CREATE TABLE IF NOT EXISTS public.job_listings (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    company TEXT NOT NULL,
    location TEXT NOT NULL,
    salary_range TEXT,
    apply_url TEXT NOT NULL,
    posted_by UUID REFERENCES public.profiles(id),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS for Job Listings
ALTER TABLE public.job_listings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Jobs are viewable by everyone." ON public.job_listings
    FOR SELECT USING (true);

CREATE POLICY "Pro/Team users can post jobs." ON public.job_listings
    FOR INSERT TO authenticated WITH CHECK (
        (SELECT plan FROM public.profiles WHERE id = auth.uid()) IN ('pro', 'team')
    );

-- 5. User Activity Table
CREATE TABLE IF NOT EXISTS public.user_activities (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    activity_type TEXT NOT NULL,
    metadata JSONB,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- RLS for User Activities
ALTER TABLE public.user_activities ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own activity." ON public.user_activities
    FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own activity." ON public.user_activities
    FOR INSERT WITH CHECK (auth.uid() = user_id);

-- 6. AI Advisor Usage Tracking
CREATE TABLE IF NOT EXISTS public.advisor_usage (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
    usage_date DATE DEFAULT CURRENT_DATE NOT NULL,
    message_count INTEGER DEFAULT 0,
    UNIQUE(user_id, usage_date)
);

-- RLS for Advisor Usage
ALTER TABLE public.advisor_usage ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own usage." ON public.advisor_usage
    FOR SELECT USING (auth.uid() = user_id);

-- Function to handle new user profiles
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, full_name, avatar_url, plan)
  VALUES (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url', 'free');
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user
CREATE OR REPLACE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_prompts_category ON public.ai_prompts(category);
CREATE INDEX IF NOT EXISTS idx_tools_category ON public.dev_tools(category);
CREATE INDEX IF NOT EXISTS idx_jobs_created_at ON public.job_listings(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_user_id ON public.user_activities(user_id);

-- Seed Data (Sample)
INSERT INTO public.ai_prompts (category, title, content, is_pro) VALUES
('Code Generation', 'React Component Scaffold', 'Create a clean, functional React component with Tailwind CSS...', false),
('Debugging Help', 'Explain Python Traceback', 'Analyze this Python error and suggest fixes...', false),
('System Design', 'Scalable Microservices for Africa', 'Design a microservice architecture for a fintech app using M-PESA...', true),
('Interview Prep', 'Big O Notation Practice', 'Generate 5 questions about time complexity for common algorithms...', false);

INSERT INTO public.dev_tools (name, description, url, category, price_type, is_african_built) VALUES
('Supabase', 'The open source Firebase alternative.', 'https://supabase.com', 'Backend', 'free', false),
('Chakra UI', 'Modular & Accessible UI Component Library.', 'https://chakra-ui.com', 'Frontend', 'free', false),
('M-PESA API', 'Safaricom Daraja API for payments.', 'https://developer.safaricom.co.ke/', 'Tools Zilizoundwa na Waafrika', 'paid', true);