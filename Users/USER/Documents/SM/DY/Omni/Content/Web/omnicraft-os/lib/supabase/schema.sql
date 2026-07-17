-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── PROFILES ────────────────────────────────────────────────
CREATE TABLE profiles (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE NOT NULL,
  full_name TEXT DEFAULT 'Olumide Sajowa',
  professional_title TEXT DEFAULT 'Design Engineer · Brand to Backend',
  location TEXT DEFAULT 'Lagos, Nigeria',
  relocation_targets TEXT[] DEFAULT ARRAY['United Kingdom', 'UAE', 'Netherlands', 'Canada'],
  bio TEXT DEFAULT 'Senior designer and design engineer with 20+ years across graphics, printing, branding, UI/UX, product building, and AI-assisted workflows. Founder of OmniCraft Studios.',
  positioning_statement TEXT DEFAULT 'I help brands, real estate companies, and digital products communicate trust through strategy-led design, branding, UX, and AI-assisted execution.',
  experience_summary TEXT DEFAULT '20+ years graphics and print. 10+ years UI/UX. 5+ years design engineering and product building. Real estate marketing. Brand identity systems. AI-assisted workflows. Vibe coding and shipping apps.',
  voice_style TEXT DEFAULT 'Direct. Mature. Specific. Practical. Premium. Not too wordy. Not generic. Not AI-sounding.',
  preferred_platforms TEXT[] DEFAULT ARRAY['LinkedIn', 'X', 'Instagram'],
  income_goals TEXT DEFAULT 'Foreign client leads, paid audits, design services, platform monetization, relocation opportunities, digital products',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── CONTENT IDEAS ───────────────────────────────────────────
CREATE TABLE content_ideas (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  pillar TEXT CHECK (pillar IN ('Authority','Behind-the-Build','Perspective','Proof')) DEFAULT 'Authority',
  category TEXT DEFAULT '',
  source_type TEXT DEFAULT 'no-asset',
  asset_id UUID,
  input_text TEXT DEFAULT '',
  platform TEXT DEFAULT 'LinkedIn',
  format TEXT DEFAULT 'LinkedIn Post',
  intent TEXT DEFAULT 'build-authority',
  income_route TEXT DEFAULT 'Portfolio Authority',
  audience TEXT DEFAULT 'Designers, founders, creative leaders',
  priority_score INTEGER DEFAULT 18 CHECK (priority_score BETWEEN 1 AND 30),
  income_distance_score INTEGER DEFAULT 5 CHECK (income_distance_score BETWEEN 1 AND 10),
  global_client_score INTEGER DEFAULT 5 CHECK (global_client_score BETWEEN 1 AND 10),
  relocation_score INTEGER DEFAULT 5 CHECK (relocation_score BETWEEN 1 AND 10),
  hook TEXT DEFAULT '',
  core_point TEXT DEFAULT '',
  personal_angle TEXT DEFAULT '',
  soft_cta TEXT DEFAULT '',
  direct_cta TEXT DEFAULT '',
  status TEXT CHECK (status IN ('Idea','Briefed','Scripted','Asset Ready','Filming/Designing','Editing','Scheduled','Published','Repurposed','Analyzed')) DEFAULT 'Idea',
  publish_date DATE,
  notes TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── GENERATED OUTPUTS ───────────────────────────────────────
CREATE TABLE generated_outputs (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content_idea_id UUID REFERENCES content_ideas(id) ON DELETE CASCADE,
  provider TEXT DEFAULT 'local',
  output_type TEXT NOT NULL,
  platform TEXT DEFAULT 'LinkedIn',
  tone TEXT DEFAULT 'Senior International Designer',
  prompt_used TEXT DEFAULT '',
  generated_text TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── ASSETS ──────────────────────────────────────────────────
CREATE TABLE assets (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  asset_type TEXT DEFAULT 'other',
  category TEXT DEFAULT '',
  description TEXT DEFAULT '',
  file_url TEXT,
  storage_path TEXT,
  is_client_work BOOLEAN DEFAULT FALSE,
  client_name TEXT,
  project_context TEXT,
  can_show_publicly BOOLEAN DEFAULT TRUE,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── OFFERS ──────────────────────────────────────────────────
CREATE TABLE offers (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  offer_type TEXT DEFAULT 'design_service',
  description TEXT DEFAULT '',
  who_it_helps TEXT DEFAULT '',
  problem_solved TEXT DEFAULT '',
  deliverables TEXT[] DEFAULT ARRAY[]::TEXT[],
  target_client TEXT DEFAULT '',
  starting_price NUMERIC DEFAULT 0,
  currency TEXT DEFAULT 'GBP',
  delivery_time TEXT DEFAULT '',
  proof_needed TEXT[] DEFAULT ARRAY[]::TEXT[],
  related_categories TEXT[] DEFAULT ARRAY[]::TEXT[],
  content_angles TEXT[] DEFAULT ARRAY[]::TEXT[],
  soft_cta TEXT DEFAULT '',
  direct_cta TEXT DEFAULT '',
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── WEEKLY PLANS ────────────────────────────────────────────
CREATE TABLE weekly_plans (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  week_start DATE NOT NULL,
  goal TEXT DEFAULT '',
  planned_posts JSONB DEFAULT '[]'::JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── ANALYTICS ───────────────────────────────────────────────
CREATE TABLE analytics (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  content_idea_id UUID REFERENCES content_ideas(id) ON DELETE SET NULL,
  platform TEXT DEFAULT 'LinkedIn',
  post_url TEXT,
  posted_at TIMESTAMPTZ,
  impressions INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  comments INTEGER DEFAULT 0,
  saves INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  follows INTEGER DEFAULT 0,
  profile_visits INTEGER DEFAULT 0,
  dms INTEGER DEFAULT 0,
  leads INTEGER DEFAULT 0,
  inquiries INTEGER DEFAULT 0,
  revenue_generated NUMERIC DEFAULT 0,
  notes TEXT,
  best_hook TEXT,
  what_worked TEXT,
  what_to_repeat TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── TREND ITEMS ─────────────────────────────────────────────
CREATE TABLE trend_items (
  id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  source TEXT DEFAULT '',
  title TEXT NOT NULL,
  url TEXT,
  summary TEXT DEFAULT '',
  relevance_score INTEGER DEFAULT 5 CHECK (relevance_score BETWEEN 1 AND 10),
  content_angle TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ─── ROW LEVEL SECURITY ──────────────────────────────────────
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE content_ideas ENABLE ROW LEVEL SECURITY;
ALTER TABLE generated_outputs ENABLE ROW LEVEL SECURITY;
ALTER TABLE assets ENABLE ROW LEVEL SECURITY;
ALTER TABLE offers ENABLE ROW LEVEL SECURITY;
ALTER TABLE weekly_plans ENABLE ROW LEVEL SECURITY;
ALTER TABLE analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE trend_items ENABLE ROW LEVEL SECURITY;

-- Profiles RLS
CREATE POLICY "Users can manage own profile" ON profiles FOR ALL USING (auth.uid() = user_id);

-- Content Ideas RLS
CREATE POLICY "Users can manage own content ideas" ON content_ideas FOR ALL USING (auth.uid() = user_id);

-- Generated Outputs RLS
CREATE POLICY "Users can manage own outputs" ON generated_outputs FOR ALL USING (auth.uid() = user_id);

-- Assets RLS
CREATE POLICY "Users can manage own assets" ON assets FOR ALL USING (auth.uid() = user_id);

-- Offers RLS
CREATE POLICY "Users can manage own offers" ON offers FOR ALL USING (auth.uid() = user_id);

-- Weekly Plans RLS
CREATE POLICY "Users can manage own plans" ON weekly_plans FOR ALL USING (auth.uid() = user_id);

-- Analytics RLS
CREATE POLICY "Users can manage own analytics" ON analytics FOR ALL USING (auth.uid() = user_id);

-- Trend Items RLS
CREATE POLICY "Users can manage own trends" ON trend_items FOR ALL USING (auth.uid() = user_id);

-- ─── AUTO-UPDATE TIMESTAMPS ──────────────────────────────────
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN NEW.updated_at = NOW(); RETURN NEW; END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_content_ideas_updated_at BEFORE UPDATE ON content_ideas FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_generated_outputs_updated_at BEFORE UPDATE ON generated_outputs FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_assets_updated_at BEFORE UPDATE ON assets FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_offers_updated_at BEFORE UPDATE ON offers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_weekly_plans_updated_at BEFORE UPDATE ON weekly_plans FOR EACH ROW EXECUTE FUNCTION update_updated_at();
CREATE TRIGGER update_analytics_updated_at BEFORE UPDATE ON analytics FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ─── AUTO-CREATE PROFILE ON SIGNUP ──────────────────────────
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (user_id, full_name)
  VALUES (NEW.id, COALESCE(NEW.raw_user_meta_data->>'full_name', 'Olumide Sajowa'));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- ─── STORAGE BUCKET ──────────────────────────────────────────
INSERT INTO storage.buckets (id, name, public) VALUES ('assets', 'assets', true) ON CONFLICT DO NOTHING;

CREATE POLICY "Users can upload own assets" ON storage.objects FOR INSERT WITH CHECK (auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can view own assets" ON storage.objects FOR SELECT USING (auth.uid()::text = (storage.foldername(name))[1]);
CREATE POLICY "Users can delete own assets" ON storage.objects FOR DELETE USING (auth.uid()::text = (storage.foldername(name))[1]);
