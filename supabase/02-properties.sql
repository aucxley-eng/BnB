-- ============================================================
-- Properties & House Rules
-- Run second: 02-properties.sql
-- ============================================================

-- PROPERTIES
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

-- HOUSE RULES
CREATE TABLE IF NOT EXISTS house_rules (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  property_id UUID REFERENCES properties(id) ON DELETE CASCADE,
  rule_type TEXT NOT NULL,
  description TEXT,
  is_mandatory BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Default House Rules Data
INSERT INTO house_rules (rule_type, description, is_mandatory) VALUES
  ('no_smoking', 'No smoking allowed', TRUE),
  ('no_parties', 'No parties or events allowed', TRUE),
  ('quiet_hours', 'Quiet hours between 9:00 PM and 6:00 AM', FALSE),
  ('no_pets', 'Pets are not allowed', FALSE)
ON CONFLICT DO NOTHING;

-- Row Level Security for Properties
ALTER TABLE properties ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Properties are viewable by everyone." ON properties;
CREATE POLICY "Properties are viewable by everyone." ON properties FOR SELECT USING (true);
DROP POLICY IF EXISTS "Hosts can insert properties." ON properties;
CREATE POLICY "Hosts can insert properties." ON properties FOR INSERT WITH CHECK (auth.uid() = host_id);
DROP POLICY IF EXISTS "Hosts can update own properties." ON properties;
CREATE POLICY "Hosts can update own properties." ON properties FOR UPDATE USING (auth.uid() = host_id);

ALTER TABLE house_rules ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "House rules are viewable by everyone." ON house_rules;
CREATE POLICY "House rules are viewable by everyone." ON house_rules FOR SELECT USING (true);
