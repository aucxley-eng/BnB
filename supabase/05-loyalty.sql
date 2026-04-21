-- ============================================================
-- Loyalty Program (Genius-like)
-- Run fifth: 05-loyalty.sql
-- ============================================================

-- LOYALTY PROFILES
CREATE TABLE IF NOT EXISTS loyalty_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  tier TEXT DEFAULT 'bronze' CHECK (tier IN ('bronze', 'silver', 'gold', 'platinum')),
  total_stays INTEGER DEFAULT 0,
  total_nights INTEGER DEFAULT 0,
  total_spent DECIMAL(12, 2) DEFAULT 0,
  lifetime_value DECIMAL(12, 2) DEFAULT 0,
  points INTEGER DEFAULT 0,
  points_redeemed INTEGER DEFAULT 0,
  discount_percentage INTEGER DEFAULT 5,
  member_since TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  tier_updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  last_stay_at TIMESTAMP WITH TIME ZONE,
  UNIQUE(user_id)
);

-- Function to update loyalty tier based on stays
CREATE OR REPLACE FUNCTION update_loyalty_tier()
RETURNS TRIGGER AS $$
DECLARE
  new_tier TEXT;
  new_discount INTEGER;
BEGIN
  CASE
    WHEN NEW.total_stays >= 11 THEN
      new_tier := 'platinum';
      new_discount := 20;
    WHEN NEW.total_stays >= 6 THEN
      new_tier := 'gold';
      new_discount := 15;
    WHEN NEW.total_stays >= 3 THEN
      new_tier := 'silver';
      new_discount := 10;
    ELSE
      new_tier := 'bronze';
      new_discount := 5;
  END CASE;
  
  IF NEW.tier != new_tier THEN
    NEW.tier := new_tier;
    NEW.discount_percentage := new_discount;
    NEW.tier_updated_at := CURRENT_TIMESTAMP;
  END IF;
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update tier
DROP TRIGGER IF EXISTS trigger_update_loyalty_tier ON loyalty_profiles;
CREATE TRIGGER trigger_update_loyalty_tier
  BEFORE UPDATE ON loyalty_profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_loyalty_tier();

-- Row Level Security for Loyalty
ALTER TABLE loyalty_profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view own loyalty." ON loyalty_profiles;
CREATE POLICY "Users can view own loyalty." ON loyalty_profiles FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own loyalty." ON loyalty_profiles;
CREATE POLICY "Users can update own loyalty." ON loyalty_profiles FOR UPDATE USING (auth.uid() = user_id);
