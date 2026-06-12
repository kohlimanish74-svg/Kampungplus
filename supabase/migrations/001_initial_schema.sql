-- Kampungplus Phase 1 Database Schema
-- Created for Supabase Postgres

-- Users table with role-based access
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT auth.uid(),
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('senior', 'companion', 'caregiver')),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Senior profiles
CREATE TABLE IF NOT EXISTS senior_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  interests TEXT,
  availability TEXT,
  mobility_notes TEXT,
  emergency_contact TEXT,
  location TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Companion profiles
CREATE TABLE IF NOT EXISTS companion_profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  skills TEXT,
  availability TEXT,
  location TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Sessions (bookings)
CREATE TABLE IF NOT EXISTS sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  senior_id UUID NOT NULL REFERENCES senior_profiles(id) ON DELETE CASCADE,
  companion_id UUID REFERENCES companion_profiles(id) ON DELETE SET NULL,
  session_date DATE NOT NULL,
  session_time TIME NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  notes TEXT,
  rating INTEGER CHECK (rating >= 1 AND rating <= 5),
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Matches (for matching algorithm results)
CREATE TABLE IF NOT EXISTS matches (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  senior_id UUID NOT NULL REFERENCES senior_profiles(id) ON DELETE CASCADE,
  companion_id UUID NOT NULL REFERENCES companion_profiles(id) ON DELETE CASCADE,
  compatibility_score DECIMAL(3,2),
  location_match BOOLEAN,
  activity_match TEXT,
  created_at TIMESTAMP DEFAULT now(),
  UNIQUE(senior_id, companion_id)
);

-- Feedback/ratings
CREATE TABLE IF NOT EXISTS feedback (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  session_id UUID NOT NULL REFERENCES sessions(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  visit_notes TEXT,
  created_at TIMESTAMP DEFAULT now(),
  updated_at TIMESTAMP DEFAULT now()
);

-- Enable Row Level Security (RLS)
ALTER TABLE senior_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE companion_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE matches ENABLE ROW LEVEL SECURITY;
ALTER TABLE feedback ENABLE ROW LEVEL SECURITY;

-- Drop existing policies before recreating them to allow re-running this migration safely.
DROP POLICY IF EXISTS "Senior can insert profile" ON senior_profiles;
DROP POLICY IF EXISTS "Companion can insert profile" ON companion_profiles;
DROP POLICY IF EXISTS "Users can insert sessions" ON sessions;
DROP POLICY IF EXISTS "Users can insert feedback" ON feedback;
DROP POLICY IF EXISTS "Senior can view own profile" ON senior_profiles;
DROP POLICY IF EXISTS "Companion can view all seniors for matching" ON senior_profiles;
DROP POLICY IF EXISTS "Senior can update own profile" ON senior_profiles;
DROP POLICY IF EXISTS "Companion can view own profile" ON companion_profiles;
DROP POLICY IF EXISTS "Senior can view all companions for matching" ON companion_profiles;
DROP POLICY IF EXISTS "Companion can update own profile" ON companion_profiles;
DROP POLICY IF EXISTS "Users can view their sessions" ON sessions;
DROP POLICY IF EXISTS "Users can view feedback for their sessions" ON feedback;

-- RLS policies to allow inserts from the app during pilot testing.
-- In this MVP, insertion happens without a logged-in Supabase auth user.
CREATE POLICY "Senior can insert profile" ON senior_profiles FOR INSERT WITH CHECK (
  true
);
CREATE POLICY "Companion can insert profile" ON companion_profiles FOR INSERT WITH CHECK (
  true
);
CREATE POLICY "Users can insert sessions" ON sessions FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can insert feedback" ON feedback FOR INSERT WITH CHECK (true);

-- RLS Policies for senior_profiles (seniors can view/update own, companions can view all for matching)
CREATE POLICY "Senior can view own profile" ON senior_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Companion can view all seniors for matching" ON senior_profiles FOR SELECT USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'companion')
);
CREATE POLICY "Senior can update own profile" ON senior_profiles FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for companion_profiles (companions can view/update own, seniors can view all for matching)
CREATE POLICY "Companion can view own profile" ON companion_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Senior can view all companions for matching" ON companion_profiles FOR SELECT USING (
  EXISTS (SELECT 1 FROM users WHERE id = auth.uid() AND role = 'senior')
);
CREATE POLICY "Companion can update own profile" ON companion_profiles FOR UPDATE USING (auth.uid() = user_id);

-- RLS Policies for sessions
CREATE POLICY "Users can view their sessions" ON sessions FOR SELECT USING (
  EXISTS (SELECT 1 FROM senior_profiles WHERE id = sessions.senior_id AND user_id = auth.uid())
  OR EXISTS (SELECT 1 FROM companion_profiles WHERE id = sessions.companion_id AND user_id = auth.uid())
);

-- RLS Policies for feedback
CREATE POLICY "Users can view feedback for their sessions" ON feedback FOR SELECT USING (
  EXISTS (SELECT 1 FROM sessions WHERE id = feedback.session_id AND (
    EXISTS (SELECT 1 FROM senior_profiles WHERE id = sessions.senior_id AND user_id = auth.uid())
    OR EXISTS (SELECT 1 FROM companion_profiles WHERE id = sessions.companion_id AND user_id = auth.uid())
  ))
);
