-- ============================================================
-- FindBnB Database Schema
-- Run in Supabase SQL Editor
-- ============================================================

-- EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ============================================================
-- USERS & VERIFICATION
-- ============================================================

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

CREATE TABLE IF NOT EXISTS security_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- PROPERTIES
-- ============================================================

CREATE TABLE IF NOT EXISTS properties (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  host_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  location TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  zip_code TEXT,
  area_neighborhood TEXT,
  price_per_night DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'KES',
  cleaning_fee DECIMAL(10, 2) DEFAULT 0,
  service_fee DECIMAL(10, 2) DEFAULT 0,
  damage_deposit DECIMAL(10, 2) DEFAULT 0,
  vat_rate DECIMAL(5, 4) DEFAULT 0.16,
  city_tax_rate DECIMAL(5, 4) DEFAULT 0.02,
  image_url TEXT,
  images TEXT[],
  video_url TEXT,
  host_phone TEXT DEFAULT '254701829620',
  amenities TEXT[],
  property_type TEXT DEFAULT 'apartment',
  bedrooms INTEGER DEFAULT 1,
  bathrooms DECIMAL(3, 1) DEFAULT 1,
  property_size_sqm DECIMAL(10, 2),
  max_guests INTEGER DEFAULT 4,
  min_nights INTEGER DEFAULT 1,
  max_nights INTEGER DEFAULT 365,
  check_in_time TEXT DEFAULT '14:00',
  check_out_time TEXT DEFAULT '11:00',
  cancellation_policy TEXT DEFAULT 'flexible',
  instant_booking BOOLEAN DEFAULT FALSE,
  accepting_card BOOLEAN DEFAULT TRUE,
  accepting_mpessa BOOLEAN DEFAULT TRUE,
  quality_score DECIMAL(3, 1),
  review_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS house_rules (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  rule_type TEXT NOT NULL,
  description TEXT,
  is_mandatory BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- BOOKINGS
-- ============================================================

CREATE TABLE IF NOT EXISTS bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_reference TEXT UNIQUE,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  guest_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  nights INTEGER NOT NULL,
  guests_count INTEGER DEFAULT 1,
  base_price DECIMAL(10, 2),
  cleaning_fee DECIMAL(10, 2) DEFAULT 0,
  service_fee DECIMAL(10, 2) DEFAULT 0,
  subtotal DECIMAL(10, 2),
  discount_amount DECIMAL(10, 2) DEFAULT 0,
  discount_reason TEXT,
  vat_amount DECIMAL(10, 2) DEFAULT 0,
  city_tax DECIMAL(10, 2) DEFAULT 0,
  damage_deposit DECIMAL(10, 2) DEFAULT 0,
  damage_deposit_status TEXT DEFAULT 'none',
  total_price DECIMAL(10, 2),
  currency TEXT DEFAULT 'KES',
  payment_status TEXT DEFAULT 'pending',
  payment_method TEXT,
  guest_first_name TEXT,
  guest_last_name TEXT,
  guest_email TEXT NOT NULL,
  guest_phone TEXT,
  guest_phone_verified BOOLEAN DEFAULT FALSE,
  guest_address TEXT,
  guest_city TEXT,
  guest_zip TEXT,
  guest_country TEXT DEFAULT 'KE',
  guest_verification_level INTEGER DEFAULT 1,
  special_requests TEXT,
  arrival_time TEXT,
  booking_for_other BOOLEAN DEFAULT FALSE,
  other_guest_name TEXT,
  traveling_for_work BOOLEAN DEFAULT FALSE,
  house_rules_agreed BOOLEAN DEFAULT FALSE,
  house_rules_agreed_at TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'pending',
  booking_source TEXT DEFAULT 'web',
  loyalty_tier TEXT DEFAULT 'bronze',
  discount_percentage INTEGER DEFAULT 0,
  referral_code TEXT,
  applied_promo_code TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  confirmed_at TIMESTAMP WITH TIME ZONE,
  cancelled_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE
);

-- ============================================================
-- REVIEWS
-- ============================================================

CREATE TABLE IF NOT EXISTS reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  rating DECIMAL(3, 1),
  staff_rating DECIMAL(3, 1),
  facilities_rating DECIMAL(3, 1),
  cleanliness_rating DECIMAL(3, 1),
  comfort_rating DECIMAL(3, 1),
  value_rating DECIMAL(3, 1),
  location_rating DECIMAL(3, 1),
  wifi_rating DECIMAL(3, 1),
  comment TEXT,
  host_reply TEXT,
  host_replied_at TIMESTAMP WITH TIME ZONE,
  is_verified_stay BOOLEAN DEFAULT TRUE,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- LOYALTY
-- ============================================================

CREATE TABLE IF NOT EXISTS loyalty_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  tier TEXT DEFAULT 'bronze',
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

-- ============================================================
-- PROMO CODES
-- ============================================================

CREATE TABLE IF NOT EXISTS promo_codes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT,
  discount_value DECIMAL(10, 2),
  max_uses INTEGER,
  used_count INTEGER DEFAULT 0,
  valid_from TIMESTAMP WITH TIME ZONE,
  valid_until TIMESTAMP WITH TIME ZONE,
  min_nights INTEGER DEFAULT 1,
  min_purchase DECIMAL(10, 2) DEFAULT 0,
  applicable_properties UUID[],
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
-- 
-- Run these files in order in Supabase SQL Editor:
--
-- 1. 00-extensions.sql  - Enable required extensions
-- 2. 01-users.sql      - Users, profiles, verification
-- 3. 02-properties.sql - Properties, house rules  
-- 4. 03-bookings.sql   - Bookings table
-- 5. 04-reviews.sql    - Reviews with auto-quality score
-- 6. 05-loyalty.sql   - Loyalty program
-- 7. 06-promo-codes.sql - Promotional codes
--
-- Or run all at once using the contents below
-- ============================================================

-- Run each file in order in Supabase SQL Editor

-- \i 00-extensions.sql
-- \i 01-users.sql
-- \i 02-properties.sql
-- \i 03-bookings.sql
-- \i 04-reviews.sql
-- \i 05-loyalty.sql
-- \i 06-promo-codes.sql

-- ============================================================
-- Complete Schema (all-in-one)
-- ============================================================

-- EXTENSIONS
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- USERS & VERIFICATION
CREATE TABLE profiles (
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

CREATE TABLE identity_verifications (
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

CREATE TABLE security_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- PROPERTIES
CREATE TABLE properties (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  host_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT,
  location TEXT NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  zip_code TEXT,
  area_neighborhood TEXT,
  price_per_night DECIMAL(10, 2) NOT NULL,
  currency TEXT DEFAULT 'KES',
  cleaning_fee DECIMAL(10, 2) DEFAULT 0,
  service_fee DECIMAL(10, 2) DEFAULT 0,
  damage_deposit DECIMAL(10, 2) DEFAULT 0,
  vat_rate DECIMAL(5, 4) DEFAULT 0.16,
  city_tax_rate DECIMAL(5, 4) DEFAULT 0.02,
  image_url TEXT,
  images TEXT[],
  video_url TEXT,
  host_phone TEXT DEFAULT '254701829620',
  amenities TEXT[],
  property_type TEXT DEFAULT 'apartment',
  bedrooms INTEGER DEFAULT 1,
  bathrooms DECIMAL(3, 1) DEFAULT 1,
  property_size_sqm DECIMAL(10, 2),
  max_guests INTEGER DEFAULT 4,
  min_nights INTEGER DEFAULT 1,
  max_nights INTEGER DEFAULT 365,
  check_in_time TEXT DEFAULT '14:00',
  check_out_time TEXT DEFAULT '11:00',
  cancellation_policy TEXT DEFAULT 'flexible',
  instant_booking BOOLEAN DEFAULT FALSE,
  accepting_card BOOLEAN DEFAULT TRUE,
  accepting_mpessa BOOLEAN DEFAULT TRUE,
  quality_score DECIMAL(3, 1),
  review_count INTEGER DEFAULT 0,
  is_active BOOLEAN DEFAULT TRUE,
  is_featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE house_rules (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  rule_type TEXT NOT NULL,
  description TEXT,
  is_mandatory BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- BOOKINGS
CREATE TABLE bookings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  booking_reference TEXT UNIQUE,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  guest_id UUID REFERENCES profiles(id) ON DELETE SET NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  nights INTEGER NOT NULL,
  guests_count INTEGER DEFAULT 1,
  base_price DECIMAL(10, 2),
  cleaning_fee DECIMAL(10, 2) DEFAULT 0,
  service_fee DECIMAL(10, 2) DEFAULT 0,
  subtotal DECIMAL(10, 2),
  discount_amount DECIMAL(10, 2) DEFAULT 0,
  discount_reason TEXT,
  vat_amount DECIMAL(10, 2) DEFAULT 0,
  city_tax DECIMAL(10, 2) DEFAULT 0,
  damage_deposit DECIMAL(10, 2) DEFAULT 0,
  damage_deposit_status TEXT DEFAULT 'none',
  total_price DECIMAL(10, 2),
  currency TEXT DEFAULT 'KES',
  payment_status TEXT DEFAULT 'pending',
  payment_method TEXT,
  guest_first_name TEXT,
  guest_last_name TEXT,
  guest_email TEXT NOT NULL,
  guest_phone TEXT,
  guest_phone_verified BOOLEAN DEFAULT FALSE,
  guest_address TEXT,
  guest_city TEXT,
  guest_zip TEXT,
  guest_country TEXT DEFAULT 'KE',
  guest_verification_level INTEGER DEFAULT 1,
  special_requests TEXT,
  arrival_time TEXT,
  booking_for_other BOOLEAN DEFAULT FALSE,
  other_guest_name TEXT,
  traveling_for_work BOOLEAN DEFAULT FALSE,
  house_rules_agreed BOOLEAN DEFAULT FALSE,
  house_rules_agreed_at TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'pending',
  booking_source TEXT DEFAULT 'web',
  loyalty_tier TEXT DEFAULT 'bronze',
  discount_percentage INTEGER DEFAULT 0,
  referral_code TEXT,
  applied_promo_code TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  confirmed_at TIMESTAMP WITH TIME ZONE,
  cancelled_at TIMESTAMP WITH TIME ZONE,
  completed_at TIMESTAMP WITH TIME ZONE
);

-- REVIEWS
CREATE TABLE reviews (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  booking_id UUID REFERENCES bookings(id) ON DELETE SET NULL,
  rating DECIMAL(3, 1),
  staff_rating DECIMAL(3, 1),
  facilities_rating DECIMAL(3, 1),
  cleanliness_rating DECIMAL(3, 1),
  comfort_rating DECIMAL(3, 1),
  value_rating DECIMAL(3, 1),
  location_rating DECIMAL(3, 1),
  wifi_rating DECIMAL(3, 1),
  comment TEXT,
  host_reply TEXT,
  host_replied_at TIMESTAMP WITH TIME ZONE,
  is_verified_stay BOOLEAN DEFAULT TRUE,
  helpful_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- LOYALTY
CREATE TABLE loyalty_profiles (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE UNIQUE,
  tier TEXT DEFAULT 'bronze',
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

-- PROMO CODES
CREATE TABLE promo_codes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT,
  discount_value DECIMAL(10, 2),
  max_uses INTEGER,
  used_count INTEGER DEFAULT 0,
  valid_from TIMESTAMP WITH TIME ZONE,
  valid_until TIMESTAMP WITH TIME ZONE,
  min_nights INTEGER DEFAULT 1,
  min_purchase DECIMAL(10, 2) DEFAULT 0,
  applicable_properties UUID[],
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- ============================================================
-- ROW LEVEL SECURITY
-- ============================================================

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile." ON profiles FOR UPDATE USING (auth.uid() = id);

ALTER TABLE identity_verifications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own verification." ON identity_verifications FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own verification." ON identity_verifications FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own verification." ON identity_verifications FOR INSERT WITH CHECK (auth.uid() = user_id);

ALTER TABLE security_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own security logs." ON security_logs FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own security logs." ON security_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Properties are viewable by everyone." ON properties FOR SELECT USING (true);
CREATE POLICY "Hosts can insert properties." ON properties FOR INSERT WITH CHECK (auth.uid() = host_id);
CREATE POLICY "Hosts can update own properties." ON properties FOR UPDATE USING (auth.uid() = host_id);

ALTER TABLE house_rules ENABLE ROW LEVEL SECURITY;
CREATE POLICY "House rules are viewable by everyone." ON house_rules FOR SELECT USING (true);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Guests can view own bookings." ON bookings FOR SELECT USING (auth.uid() = guest_id);
CREATE POLICY "Hosts can view bookings for properties." ON bookings FOR SELECT USING (auth.uid() IN (SELECT host_id FROM properties WHERE id = property_id));

-- Allow authenticated users to book (they must be logged in)
CREATE POLICY "Authenticated users can insert bookings." ON bookings FOR INSERT WITH CHECK (
  auth.uid() = guest_id
);

-- Allow guest bookings (no auth required - for guest-first flow)
-- This requires guest_email and guest_first_name to be present
CREATE POLICY "Guest-first bookings allowed." ON bookings FOR INSERT WITH CHECK (
  guest_email IS NOT NULL 
  AND guest_first_name IS NOT NULL
  AND guest_last_name IS NOT NULL
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Reviews are viewable by everyone." ON reviews FOR SELECT USING (true);
CREATE POLICY "Users can insert reviews." ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own reviews." ON reviews FOR UPDATE USING (auth.uid() = user_id);

ALTER TABLE loyalty_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own loyalty." ON loyalty_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own loyalty." ON loyalty_profiles FOR UPDATE USING (auth.uid() = user_id);

ALTER TABLE promo_codes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Promo codes are viewable by everyone." ON promo_codes FOR SELECT USING (is_active = TRUE);
CREATE POLICY "Admins can manage promo codes." ON promo_codes FOR ALL USING (auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin'));

-- ============================================================
-- FUNCTIONS & TRIGGERS
-- ============================================================

-- Auto-update property quality score
CREATE OR REPLACE FUNCTION update_property_quality_score()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE properties
  SET quality_score = (
    SELECT AVG(COALESCE(staff_rating, 0) + COALESCE(facilities_rating, 0) + COALESCE(cleanliness_rating, 0) + COALESCE(comfort_rating, 0) + COALESCE(value_rating, 0) + COALESCE(location_rating, 0) + COALESCE(wifi_rating, 0)) / 7.0 FROM reviews WHERE property_id = NEW.property_id
  ),
  review_count = (SELECT COUNT(*) FROM reviews WHERE property_id = NEW.property_id)
  WHERE id = NEW.property_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_property_quality_score
  AFTER INSERT OR UPDATE ON reviews
  FOR EACH ROW EXECUTE FUNCTION update_property_quality_score();

-- Auto-update loyalty tier
CREATE OR REPLACE FUNCTION update_loyalty_tier()
RETURNS TRIGGER AS $$
DECLARE new_tier TEXT; new_discount INTEGER;
BEGIN
  CASE WHEN NEW.total_stays >= 11 THEN new_tier := 'platinum'; new_discount := 20;
       WHEN NEW.total_stays >= 6 THEN new_tier := 'gold'; new_discount := 15;
       WHEN NEW.total_stays >= 3 THEN new_tier := 'silver'; new_discount := 10;
       ELSE new_tier := 'bronze'; new_discount := 5;
  END CASE;
  IF NEW.tier != new_tier THEN NEW.tier := new_tier; NEW.discount_percentage := new_discount; NEW.tier_updated_at := CURRENT_TIMESTAMP; END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trigger_update_loyalty_tier
  BEFORE UPDATE ON loyalty_profiles
  FOR EACH ROW EXECUTE FUNCTION update_loyalty_tier();

-- Validate promo code function
CREATE OR REPLACE FUNCTION validate_promo_code(p_code TEXT, p_nights INTEGER, p_total DECIMAL)
RETURNS TABLE(is_valid BOOLEAN, discount_type TEXT, discount_value DECIMAL, message TEXT) AS $$
DECLARE promo RECORD;
BEGIN
  SELECT * INTO promo FROM promo_codes WHERE code = UPPER(p_code) AND is_active = TRUE;
  IF promo IS NULL THEN RETURN QUERY SELECT FALSE, NULL, NULL, 'Invalid promo code'; RETURN; END IF;
  IF promo.valid_until IS NOT NULL AND promo.valid_until < CURRENT_TIMESTAMP THEN RETURN QUERY SELECT FALSE, NULL, NULL, 'Promo code has expired'; RETURN; END IF;
  IF promo.valid_from IS NOT NULL AND promo.valid_from > CURRENT_TIMESTAMP THEN RETURN QUERY SELECT FALSE, NULL, NULL, 'Promo code is not yet active'; RETURN; END IF;
  IF promo.max_uses IS NOT NULL AND promo.used_count >= promo.max_uses THEN RETURN QUERY SELECT FALSE, NULL, NULL, 'Promo code usage limit reached'; RETURN; END IF;
  IF promo.min_nights IS NOT NULL AND p_nights < promo.min_nights THEN RETURN QUERY SELECT FALSE, NULL, NULL, 'Minimum ' || promo.min_nights || ' nights required'; RETURN; END IF;
  IF promo.min_purchase IS NOT NULL AND p_total < promo.min_purchase THEN RETURN QUERY SELECT FALSE, NULL, NULL, 'Minimum purchase required'; RETURN; END IF;
  RETURN QUERY SELECT TRUE, promo.discount_type, promo.discount_value, 'Promo code applied successfully';
END;
$$ LANGUAGE plpgsql;

-- Insert default house rules
INSERT INTO house_rules (rule_type, description, is_mandatory) VALUES
  ('no_smoking', 'No smoking allowed', TRUE),
  ('no_parties', 'No parties or events allowed', TRUE),
  ('quiet_hours', 'Quiet hours between 9:00 PM and 6:00 AM', FALSE),
  ('no_pets', 'Pets are not allowed', FALSE);

-- Insert sample promo codes
INSERT INTO promo_codes (code, discount_type, discount_value, valid_from, valid_until, min_nights) VALUES
  ('WELCOME10', 'percentage', 10, CURRENT_TIMESTAMP, '2026-12-31', 1),
  ('FIRSTBOOK', 'fixed', 500, CURRENT_TIMESTAMP, '2026-06-30', 2),
  ('GENIUS20', 'percentage', 20, CURRENT_TIMESTAMP, '2026-12-31', 3);
