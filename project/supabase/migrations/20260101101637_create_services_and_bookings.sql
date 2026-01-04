/*
  # Create Makezy Tech Services and Bookings System

  1. New Tables
    - `services`
      - `id` (uuid, primary key)
      - `name` (text) - Service name
      - `category` (text) - 'software' or 'hardware'
      - `description` (text) - Detailed description
      - `price` (numeric) - Base price
      - `icon` (text) - Icon name for display
      - `created_at` (timestamptz)
    
    - `bookings`
      - `id` (uuid, primary key)
      - `service_id` (uuid, foreign key to services)
      - `customer_name` (text)
      - `customer_email` (text)
      - `customer_phone` (text)
      - `preferred_date` (date)
      - `message` (text)
      - `status` (text) - 'pending', 'confirmed', 'completed', 'cancelled'
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Public can read services
    - Public can create bookings
    - Only authenticated users can view all bookings
*/

CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL CHECK (category IN ('software', 'hardware')),
  description text NOT NULL,
  price numeric NOT NULL DEFAULT 0,
  icon text NOT NULL DEFAULT 'Wrench',
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  service_id uuid REFERENCES services(id) ON DELETE CASCADE,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  preferred_date date NOT NULL,
  message text DEFAULT '',
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view services"
  ON services FOR SELECT
  USING (true);

CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (true);

-- Insert initial services
INSERT INTO services (name, category, description, price, icon) VALUES
  ('Custom Web Application', 'software', 'Full-stack web application tailored to your business needs with modern technologies', 5000, 'Globe'),
  ('Mobile App Development', 'software', 'Native or cross-platform mobile applications for iOS and Android', 7000, 'Smartphone'),
  ('E-commerce Website', 'software', 'Complete online store with payment integration and inventory management', 4000, 'ShoppingCart'),
  ('Business Website', 'software', 'Professional corporate website with CMS and SEO optimization', 2500, 'Layout'),
  ('CCTV Camera Installation', 'hardware', 'Professional security camera installation with remote monitoring capabilities', 1500, 'Camera'),
  ('Smart Door System', 'hardware', 'Automated smart door locks with biometric and mobile app control', 2000, 'DoorOpen'),
  ('Automated Gate System', 'hardware', 'Electric gate automation with remote control and security features', 3000, 'Home'),
  ('Complete Smart Home Setup', 'hardware', 'Full smart home integration including lighting, security, and climate control', 5500, 'Cpu')
ON CONFLICT DO NOTHING;