-- Sample Data for FindBnB KE

-- 1. Insert a few sample profiles (You'll need to link these to real Auth users later, 
-- but this provides context for the properties)
-- Note: In a real app, these are created via the Auth signup flow.

-- 2. Insert Sample Properties
INSERT INTO properties (title, description, location, price_per_night, image_url, amenities, host_phone)
VALUES 
(
  'Luxury Penthouse with Kilimani Views', 
  'A stunning 3-bedroom penthouse in the heart of Kilimani. Features a private rooftop terrace, high-speed Wi-Fi, and 24/7 security.', 
  'Kilimani, Nairobi', 
  12000.00, 
  'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000',
  ARRAY['Wi-Fi', 'Pool', 'Gym', 'Parking', 'Kitchen'],
  '254701829620'
),
(
  'Serene Beachfront Villa', 
  'Wake up to the sound of waves in this beautiful Diani beachfront villa. Perfect for families looking for a private getaway.', 
  'Diani Beach, Mombasa', 
  25000.00, 
  'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&q=80&w=1000',
  ARRAY['Wi-Fi', 'Private Beach', 'Chef Included', 'Pool', 'Air Conditioning'],
  '254701829620'
),
(
  'Cozy Garden Cottage', 
  'A charming one-bedroom cottage surrounded by lush greenery in Karen. Ideal for solo travelers or couples.', 
  'Karen, Nairobi', 
  7500.00, 
  'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?auto=format&fit=crop&q=80&w=1000',
  ARRAY['Wi-Fi', 'Garden', 'Fireplace', 'Free Parking'],
  '254701829620'
),
(
  'Modern Studio in Westlands', 
  'Stylish and compact studio in the vibrant Westlands area. Walking distance to the best malls and nightlife.', 
  'Westlands, Nairobi', 
  5500.00, 
  'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000',
  ARRAY['Wi-Fi', 'Elevator', 'Gym', 'Work Space'],
  '254701829620'
),
(
  'Lakeside Retreat Naivasha', 
  'Rustic 2-bedroom home overlooking Lake Naivasha. Great for bird watching and weekend retreats.', 
  'Lake Naivasha', 
  18000.00, 
  'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1000',
  ARRAY['Wi-Fi', 'Lake View', 'BBQ Area', 'Fire Pit'],
  '254701829620'
);
