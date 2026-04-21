-- ============================================================
-- FindBnB Migration Script
-- Run this to add new columns/tables without errors
-- ============================================================

-- 1. Add new columns to profiles (ignore if already exists)
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS phone_verified BOOLEAN DEFAULT FALSE;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS address_verified BOOLEAN DEFAULT FALSE;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS id_verified BOOLEAN DEFAULT FALSE;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS verification_level INTEGER DEFAULT 1 CHECK (verification_level BETWEEN 1 AND 4);
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'guest';

-- 2. Add new columns to properties
ALTER TABLE properties ADD COLUMN IF NOT EXISTS latitude DECIMAL(10, 8);
ALTER TABLE properties ADD COLUMN IF NOT EXISTS longitude DECIMAL(11, 8);
ALTER TABLE properties ADD COLUMN IF NOT EXISTS zip_code TEXT;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS area_neighborhood TEXT;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS currency TEXT DEFAULT 'KES';
ALTER TABLE properties ADD COLUMN IF NOT EXISTS cleaning_fee DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS service_fee DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS damage_deposit DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS vat_rate DECIMAL(5, 4) DEFAULT 0.16;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS city_tax_rate DECIMAL(5, 4) DEFAULT 0.02;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS images TEXT[];
ALTER TABLE properties ADD COLUMN IF NOT EXISTS property_type TEXT DEFAULT 'apartment';
ALTER TABLE properties ADD COLUMN IF NOT EXISTS bedrooms INTEGER DEFAULT 1;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS bathrooms DECIMAL(3, 1) DEFAULT 1;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS property_size_sqm DECIMAL(10, 2);
ALTER TABLE properties ADD COLUMN IF NOT EXISTS max_guests INTEGER DEFAULT 4;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS min_nights INTEGER DEFAULT 1;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS max_nights INTEGER DEFAULT 365;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS check_in_time TEXT DEFAULT '14:00';
ALTER TABLE properties ADD COLUMN IF NOT EXISTS check_out_time TEXT DEFAULT '11:00';
ALTER TABLE properties ADD COLUMN IF NOT EXISTS cancellation_policy TEXT DEFAULT 'flexible';
ALTER TABLE properties ADD COLUMN IF NOT EXISTS instant_booking BOOLEAN DEFAULT FALSE;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS accepting_card BOOLEAN DEFAULT TRUE;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS accepting_mpessa BOOLEAN DEFAULT TRUE;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS quality_score DECIMAL(3, 1);
ALTER TABLE properties ADD COLUMN IF NOT EXISTS review_count INTEGER DEFAULT 0;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS is_active BOOLEAN DEFAULT TRUE;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS is_featured BOOLEAN DEFAULT FALSE;
ALTER TABLE properties ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active' CHECK (status IN ('active', 'pending', 'inactive'));
ALTER TABLE properties ADD COLUMN IF NOT EXISTS monthly_price DECIMAL(10, 2);

-- 3. Add new columns to bookings
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS booking_reference TEXT UNIQUE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS nights INTEGER;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guests_count INTEGER DEFAULT 1;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS base_price DECIMAL(10, 2);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS cleaning_fee DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS service_fee DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS subtotal DECIMAL(10, 2);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS vat_amount DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS total_amount DECIMAL(10, 2);
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_method TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'refunded', 'failed'));
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS mpesa_receipt TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS booking_status TEXT DEFAULT 'confirmed' CHECK (booking_status IN ('confirmed', 'pending', 'cancelled'));
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS discount_amount DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS discount_reason TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS vat_amount DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS city_tax DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS damage_deposit DECIMAL(10, 2) DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS damage_deposit_status TEXT DEFAULT 'none';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS currency TEXT DEFAULT 'KES';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_status TEXT DEFAULT 'pending';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS payment_method TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guest_first_name TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guest_last_name TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guest_phone TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guest_phone_verified BOOLEAN DEFAULT FALSE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guest_address TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guest_city TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guest_zip TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guest_country TEXT DEFAULT 'KE';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS guest_verification_level INTEGER DEFAULT 1;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS special_requests TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS arrival_time TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS booking_for_other BOOLEAN DEFAULT FALSE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS other_guest_name TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS traveling_for_work BOOLEAN DEFAULT FALSE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS house_rules_agreed BOOLEAN DEFAULT FALSE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS house_rules_agreed_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS booking_source TEXT DEFAULT 'web';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS loyalty_tier TEXT DEFAULT 'bronze';
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS discount_percentage INTEGER DEFAULT 0;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS referral_code TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS applied_promo_code TEXT;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS confirmed_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS cancelled_at TIMESTAMP WITH TIME ZONE;
ALTER TABLE bookings ADD COLUMN IF NOT EXISTS completed_at TIMESTAMP WITH TIME ZONE;

-- 4. Create NEW tables (only if they don't exist)
-- Host Applications (for Admin Dashboard Applications Tab)
CREATE TABLE IF NOT EXISTS host_applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  property_name TEXT NOT NULL,
  property_type TEXT,
  suburb TEXT,
  address TEXT,
  bedrooms INTEGER,
  bathrooms DECIMAL(3, 1),
  description TEXT,
  amenities TEXT[],
  nightly_rate DECIMAL(10, 2),
  monthly_rate DECIMAL(10, 2),
  images TEXT[],
  host_name TEXT NOT NULL,
  host_email TEXT NOT NULL,
  host_phone TEXT NOT NULL,
  host_whatsapp TEXT,
  airbnb_link TEXT,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  reviewed_at TIMESTAMP WITH TIME ZONE,
  reviewed_by UUID REFERENCES profiles(id),
  admin_notes TEXT
);

-- Enable RLS
ALTER TABLE host_applications ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Anyone can submit host application." ON host_applications FOR INSERT WITH CHECK (true);
CREATE POLICY "Anyone can view host applications." ON host_applications FOR SELECT USING (true);
CREATE POLICY "Admins can update host applications." ON host_applications FOR UPDATE USING (true);

-- Identity Verifications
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

-- Security Logs
CREATE TABLE IF NOT EXISTS security_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES profiles(id) ON DELETE CASCADE,
  action TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  metadata JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- House Rules
CREATE TABLE IF NOT EXISTS house_rules (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  rule_type TEXT NOT NULL,
  description TEXT,
  is_mandatory BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Loyalty Profiles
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

-- Promo Codes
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

-- Reviews (extended)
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
-- ROW LEVEL SECURITY POLICIES
-- ============================================================

-- Identity Verifications RLS
ALTER TABLE identity_verifications ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view own verification." ON identity_verifications;
CREATE POLICY "Users can view own verification." ON identity_verifications FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own verification." ON identity_verifications;
CREATE POLICY "Users can update own verification." ON identity_verifications FOR UPDATE USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own verification." ON identity_verifications;
CREATE POLICY "Users can insert own verification." ON identity_verifications FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Security Logs RLS
ALTER TABLE security_logs ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view own security logs." ON security_logs;
CREATE POLICY "Users can view own security logs." ON security_logs FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can insert own security logs." ON security_logs;
CREATE POLICY "Users can insert own security logs." ON security_logs FOR INSERT WITH CHECK (auth.uid() = user_id);

-- House Rules RLS
ALTER TABLE house_rules ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "House rules are viewable by everyone." ON house_rules;
CREATE POLICY "House rules are viewable by everyone." ON house_rules FOR SELECT USING (true);

-- Loyalty RLS
ALTER TABLE loyalty_profiles ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Users can view own loyalty." ON loyalty_profiles;
CREATE POLICY "Users can view own loyalty." ON loyalty_profiles FOR SELECT USING (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own loyalty." ON loyalty_profiles;
CREATE POLICY "Users can update own loyalty." ON loyalty_profiles FOR UPDATE USING (auth.uid() = user_id);

-- Promo Codes RLS
ALTER TABLE promo_codes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Promo codes are viewable by everyone." ON promo_codes;
CREATE POLICY "Promo codes are viewable by everyone." ON promo_codes FOR SELECT USING (is_active = TRUE);

-- Reviews RLS
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Reviews are viewable by everyone." ON reviews;
CREATE POLICY "Reviews are viewable by everyone." ON reviews FOR SELECT USING (true);

-- Bookings RLS - Update to allow guest bookings
DROP POLICY IF EXISTS "Guests can insert bookings." ON bookings;
DROP POLICY IF EXISTS "Authenticated users can insert bookings." ON bookings;
DROP POLICY IF EXISTS "Guest-first bookings allowed." ON bookings;
CREATE POLICY "Authenticated users can insert bookings." ON bookings FOR INSERT WITH CHECK (auth.uid() = guest_id);
CREATE POLICY "Guest-first bookings allowed." ON bookings FOR INSERT WITH CHECK (
  guest_email IS NOT NULL 
  AND guest_first_name IS NOT NULL
  AND guest_last_name IS NOT NULL
);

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

DROP TRIGGER IF EXISTS trigger_update_property_quality_score ON reviews;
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

DROP TRIGGER IF EXISTS trigger_update_loyalty_tier ON loyalty_profiles;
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

-- Insert default house rules (ignore duplicates)
INSERT INTO house_rules (rule_type, description, is_mandatory) VALUES
  ('no_smoking', 'No smoking allowed', TRUE),
  ('no_parties', 'No parties or events allowed', TRUE),
  ('quiet_hours', 'Quiet hours between 9:00 PM and 6:00 AM', FALSE),
  ('no_pets', 'Pets are not allowed', FALSE)
ON CONFLICT DO NOTHING;

-- Insert sample promo codes (ignore duplicates)
INSERT INTO promo_codes (code, discount_type, discount_value, valid_from, valid_until, min_nights) VALUES
  ('WELCOME10', 'percentage', 10, CURRENT_TIMESTAMP, '2026-12-31', 1),
  ('FIRSTBOOK', 'fixed', 500, CURRENT_TIMESTAMP, '2026-06-30', 2),
  ('GENIUS20', 'percentage', 20, CURRENT_TIMESTAMP, '2026-12-31', 3)
ON CONFLICT (code) DO NOTHING;

-- ============================================================
-- SEED DATA (from seed.sql)
-- ============================================================

-- Insert sample properties only if table is empty
INSERT INTO properties (title, description, location, price_per_night, image_url, host_phone, amenities, bedrooms, bathrooms, max_guests, property_type) 
SELECT 'Cozy Downtown Apartment', 'Modern apartment in the heart of the city with stunning views. Perfect for business travelers.', 'Nairobi CBD, Nairobi', 15000, 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=800', '254701829620', ARRAY['WiFi', 'Kitchen', 'Air Conditioning', 'Parking', 'TV'], 1, 1, 2, 'apartment'
WHERE NOT EXISTS (SELECT 1 FROM properties LIMIT 1);

INSERT INTO properties (title, description, location, price_per_night, image_url, host_phone, amenities, bedrooms, bathrooms, max_guests, property_type) 
SELECT 'Beachfront Villa', 'Luxury villa with direct beach access. Wake up to ocean views and enjoy your private pool.', 'Diani Beach, Mombasa', 45000, 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=800', '254701829620', ARRAY['WiFi', 'Pool', 'Kitchen', 'Air Conditioning', 'Beach Access', 'Parking'], 3, 2, 6, 'villa'
WHERE NOT EXISTS (SELECT 1 FROM properties LIMIT 1);

INSERT INTO properties (title, description, location, price_per_night, image_url, host_phone, amenities, bedrooms, bathrooms, max_guests, property_type) 
SELECT 'Mountain Retreat Cabin', 'Escape to this peaceful cabin surrounded by nature. Perfect for weekend getaways.', 'Naivasha, Nakuru', 12000, 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=800', '254701829620', ARRAY['WiFi', 'Kitchen', 'Fireplace', 'Parking', 'Lake View'], 2, 1, 4, 'house'
WHERE NOT EXISTS (SELECT 1 FROM properties LIMIT 1);
