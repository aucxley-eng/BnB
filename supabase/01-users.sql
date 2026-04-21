-- ============================================================
-- Users & Verification Tables
-- Run first: 01-users.sql
-- ============================================================

-- PROFILES
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  phone_verified BOOLEAN DEFAULT FALSE,
  address_verified BOOLEAN DEFAULT FALSE,
  id_verified BOOLEAN DEFAULT FALSE,
  verification_level INTEGER DEFAULT 1 CHECK (verification_level BETWEEN 1 AND 4),
  role TEXT DEFAULT 'guest' CHECK (role IN ('guest', 'host', 'admin')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- IDENTITY VERIFICATIONS
CREATE TABLE IF NOT EXISTS identity_verifications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  phone_number TEXT,
  phone_verified BOOLEAN DEFAULT FALSE,
  phone_otp TEXT,
  phone_otp_expires_at TIMESTAMP WITH TIME ZONE,
  phone_verified_at TIMESTAMP WITH TIME ZONE,
  address_line TEXT,
  city TEXT,
  zip_code TEXT,
  country TEXT DEFAULT 'KE',
  address_verified BOOLEAN DEFAULT FALSE,
  address_verified_at TIMESTAMP WITH TIME ZONE,
  id_document_url TEXT,
  id_document_type TEXT,
  selfie_url TEXT,
  id_verified BOOLEAN DEFAULT FALSE,
  id_verified_at TIMESTAMP WITH TIME ZONE,
  verification_level INTEGER DEFAULT 1,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(user_id)
);

-- SECURITY LOGS
CREATE TABLE IF NOT EXISTS security_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Row Level Security for Users
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON profiles;
CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
DROP POLICY IF EXISTS "Users can update own profile." ON profiles;
CREATE POLICY "Users can update own profile." ON profiles FOR UPDATE USING (auth.uid() = id);

ALTER TABLE identity_verifications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view own verification." ON identity_verifications;
CREATE POLICY "Users can view own verification." ON identity_verifications FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own verification." ON identity_verifications;
CREATE POLICY "Users can update own verification." ON identity_verifications FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own verification." ON identity_verifications;
CREATE POLICY "Users can insert own verification." ON identity_verifications FOR INSERT WITH CHECK (auth.uid() = user_id);

ALTER TABLE security_logs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view own security logs." ON security_logs;
CREATE POLICY "Users can view own security logs." ON security_logs FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own security logs." ON security_logs;
CREATE POLICY "Users can insert own security logs." ON security_logs FOR INSERT WITH CHECK (auth.uid() = user_id);
