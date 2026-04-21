-- ============================================================
-- Reviews
-- Run fourth: 04-reviews.sql
-- ============================================================

-- REVIEWS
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

-- Function to auto-update property quality score
CREATE OR REPLACE FUNCTION update_property_quality_score()
RETURNS TRIGGER AS $$
BEGIN
  UPDATE properties
  SET 
    quality_score = (
      SELECT AVG(
        COALESCE(staff_rating, 0) + 
        COALESCE(facilities_rating, 0) + 
        COALESCE(cleanliness_rating, 0) + 
        COALESCE(comfort_rating, 0) + 
        COALESCE(value_rating, 0) + 
        COALESCE(location_rating, 0) + 
        COALESCE(wifi_rating, 0)
      ) / 7.0
      FROM reviews
      WHERE property_id = NEW.property_id
    ),
    review_count = (
      SELECT COUNT(*)
      FROM reviews
      WHERE property_id = NEW.property_id
    )
  WHERE id = NEW.property_id;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update quality score on review insert/update
DROP TRIGGER IF EXISTS trigger_update_property_quality_score ON reviews;
CREATE TRIGGER trigger_update_property_quality_score
  AFTER INSERT OR UPDATE ON reviews
  FOR EACH ROW
  EXECUTE FUNCTION update_property_quality_score();

-- Row Level Security for Reviews
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Reviews are viewable by everyone." ON reviews;
CREATE POLICY "Reviews are viewable by everyone." ON reviews FOR SELECT USING (true);
DROP POLICY IF EXISTS "Users can insert reviews." ON reviews;
CREATE POLICY "Users can insert reviews." ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);
DROP POLICY IF EXISTS "Users can update own reviews." ON reviews;
CREATE POLICY "Users can update own reviews." ON reviews FOR UPDATE USING (auth.uid() = user_id);
