-- ============================================================
-- Promotional Codes
-- Run sixth: 06-promo-codes.sql
-- ============================================================

-- PROMOTIONAL CODES
CREATE TABLE IF NOT EXISTS promo_codes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  code TEXT UNIQUE NOT NULL,
  discount_type TEXT CHECK (discount_type IN ('percentage', 'fixed')),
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

-- Sample Promo Codes
INSERT INTO promo_codes (code, discount_type, discount_value, valid_from, valid_until, min_nights) VALUES
  ('WELCOME10', 'percentage', 10, CURRENT_TIMESTAMP, '2026-12-31', 1),
  ('FIRSTBOOK', 'fixed', 500, CURRENT_TIMESTAMP, '2026-06-30', 2),
  ('GENIUS20', 'percentage', 20, CURRENT_TIMESTAMP, '2026-12-31', 3)
ON CONFLICT (code) DO NOTHING;

-- Function to validate promo code
CREATE OR REPLACE FUNCTION validate_promo_code(
  p_code TEXT,
  p_nights INTEGER,
  p_total DECIMAL
)
RETURNS TABLE(
  is_valid BOOLEAN,
  discount_type TEXT,
  discount_value DECIMAL,
  message TEXT
) AS $$
DECLARE
  promo RECORD;
BEGIN
  SELECT * INTO promo
  FROM promo_codes
  WHERE code = UPPER(p_code) AND is_active = TRUE;
  
  IF promo IS NULL THEN
    RETURN QUERY SELECT FALSE, NULL, NULL, 'Invalid promo code';
    RETURN;
  END IF;
  
  IF promo.valid_until IS NOT NULL AND promo.valid_until < CURRENT_TIMESTAMP THEN
    RETURN QUERY SELECT FALSE, NULL, NULL, 'Promo code has expired';
    RETURN;
  END IF;
  
  IF promo.valid_from IS NOT NULL AND promo.valid_from > CURRENT_TIMESTAMP THEN
    RETURN QUERY SELECT FALSE, NULL, NULL, 'Promo code is not yet active';
    RETURN;
  END IF;
  
  IF promo.max_uses IS NOT NULL AND promo.used_count >= promo.max_uses THEN
    RETURN QUERY SELECT FALSE, NULL, NULL, 'Promo code usage limit reached';
    RETURN;
  END IF;
  
  IF promo.min_nights IS NOT NULL AND p_nights < promo.min_nights THEN
    RETURN QUERY SELECT FALSE, NULL, NULL, 'Minimum ' || promo.min_nights || ' nights required';
    RETURN;
  END IF;
  
  IF promo.min_purchase IS NOT NULL AND p_total < promo.min_purchase THEN
    RETURN QUERY SELECT FALSE, NULL, NULL, 'Minimum purchase of $' || promo.min_purchase || ' required';
    RETURN;
  END IF;
  
  RETURN QUERY SELECT TRUE, promo.discount_type, promo.discount_value, 'Promo code applied successfully';
END;
$$ LANGUAGE plpgsql;

-- Row Level Security for Promo Codes
ALTER TABLE promo_codes ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Promo codes are viewable by everyone." ON promo_codes;
CREATE POLICY "Promo codes are viewable by everyone." ON promo_codes FOR SELECT USING (is_active = TRUE);
DROP POLICY IF EXISTS "Admins can manage promo codes." ON promo_codes;
CREATE POLICY "Admins can manage promo codes." ON promo_codes FOR ALL USING (
  auth.uid() IN (SELECT id FROM profiles WHERE role = 'admin')
);