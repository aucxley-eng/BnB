-- ============================================================
-- Bookings
-- Run third: 03-bookings.sql
-- ============================================================

-- BOOKINGS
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

-- Row Level Security for Bookings
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Guests can view own bookings." ON bookings;
CREATE POLICY "Guests can view own bookings." ON bookings FOR SELECT USING (auth.uid() = guest_id);
DROP POLICY IF EXISTS "Hosts can view bookings for properties." ON bookings;
CREATE POLICY "Hosts can view bookings for properties." ON bookings FOR SELECT USING (
  auth.uid() IN (SELECT host_id FROM properties WHERE id = property_id)
);

-- Allow authenticated users to book
DROP POLICY IF EXISTS "Authenticated users can insert bookings." ON bookings;
CREATE POLICY "Authenticated users can insert bookings." ON bookings FOR INSERT WITH CHECK (auth.uid() = guest_id);

-- Allow guest bookings (no auth required - for guest-first flow)
DROP POLICY IF EXISTS "Guest-first bookings allowed." ON bookings;
CREATE POLICY "Guest-first bookings allowed." ON bookings FOR INSERT WITH CHECK (
  guest_email IS NOT NULL 
  AND guest_first_name IS NOT NULL
  AND guest_last_name IS NOT NULL
);
