/*
  # AutoHub Addis Database Schema

  ## Overview
  Creates the core database structure for AutoHub Addis car dealership platform,
  including car inventory management and customer inquiry tracking.

  ## New Tables
  
  ### `cars`
  Main inventory table storing all vehicle information
  - `id` (uuid, primary key) - Unique identifier for each car
  - `make` (text) - Car manufacturer (e.g., Toyota, Honda)
  - `model` (text) - Car model name
  - `year` (integer) - Manufacturing year
  - `price` (decimal) - Price in Ethiopian Birr (ETB)
  - `mileage` (integer) - Kilometers driven
  - `fuel_type` (text) - Fuel type (Petrol, Diesel, Electric, Hybrid)
  - `transmission` (text) - Transmission type (Automatic, Manual)
  - `color` (text) - Exterior color
  - `image_url` (text) - Primary image URL
  - `description` (text) - Detailed description
  - `condition` (text) - New or Used
  - `featured` (boolean) - Whether to show on homepage
  - `available` (boolean) - Whether car is still available
  - `created_at` (timestamptz) - Record creation timestamp

  ### `inquiries`
  Customer inquiry and contact form submissions
  - `id` (uuid, primary key) - Unique identifier
  - `name` (text) - Customer name
  - `email` (text) - Customer email
  - `phone` (text) - Customer phone number
  - `car_id` (uuid, nullable) - Reference to specific car if inquiry is about one
  - `message` (text) - Inquiry message
  - `created_at` (timestamptz) - Submission timestamp

  ## Security
  
  ### Row Level Security (RLS)
  - Both tables have RLS enabled
  - Public read access for cars (anyone can view inventory)
  - Public insert access for inquiries (anyone can submit)
  - No update/delete access for public users (admin-only via service role)
*/

-- Create cars table
CREATE TABLE IF NOT EXISTS cars (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  make text NOT NULL,
  model text NOT NULL,
  year integer NOT NULL,
  price decimal(12, 2) NOT NULL,
  mileage integer NOT NULL DEFAULT 0,
  fuel_type text NOT NULL,
  transmission text NOT NULL,
  color text NOT NULL,
  image_url text NOT NULL,
  description text DEFAULT '',
  condition text NOT NULL DEFAULT 'Used',
  featured boolean DEFAULT false,
  available boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create inquiries table
CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text NOT NULL,
  car_id uuid REFERENCES cars(id),
  message text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE cars ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

-- RLS Policies for cars table
CREATE POLICY "Anyone can view available cars"
  ON cars
  FOR SELECT
  USING (true);

-- RLS Policies for inquiries table
CREATE POLICY "Anyone can submit inquiries"
  ON inquiries
  FOR INSERT
  WITH CHECK (true);

-- Insert sample car data
INSERT INTO cars (make, model, year, price, mileage, fuel_type, transmission, color, image_url, description, condition, featured, available) VALUES
('Toyota', 'Land Cruiser V8', 2022, 8500000.00, 15000, 'Diesel', 'Automatic', 'White', 'https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?auto=compress&cs=tinysrgb&w=800', 'Premium SUV with full options, perfect for Ethiopian roads. Includes leather seats, sunroof, and advanced safety features.', 'Used', true, true),
('Toyota', 'Corolla', 2023, 3200000.00, 8000, 'Petrol', 'Automatic', 'Silver', 'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=800', 'Brand new condition, fuel efficient sedan perfect for city driving in Addis Ababa.', 'Used', true, true),
('Honda', 'CR-V', 2021, 4500000.00, 25000, 'Petrol', 'Automatic', 'Black', 'https://images.pexels.com/photos/1007410/pexels-photo-1007410.jpeg?auto=compress&cs=tinysrgb&w=800', 'Spacious family SUV with excellent fuel economy and modern features.', 'Used', true, true),
('Hyundai', 'Tucson', 2022, 3800000.00, 12000, 'Diesel', 'Automatic', 'Blue', 'https://images.pexels.com/photos/3874337/pexels-photo-3874337.jpeg?auto=compress&cs=tinysrgb&w=800', 'Reliable compact SUV with warranty, perfect for families.', 'Used', false, true),
('Mercedes-Benz', 'E-Class', 2020, 6200000.00, 35000, 'Petrol', 'Automatic', 'Black', 'https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=800', 'Luxury sedan with premium interior and advanced technology.', 'Used', true, true),
('Nissan', 'Patrol', 2021, 7800000.00, 28000, 'Diesel', 'Automatic', 'White', 'https://images.pexels.com/photos/1545743/pexels-photo-1545743.jpeg?auto=compress&cs=tinysrgb&w=800', 'Powerful 4x4 SUV built for tough terrains and long journeys.', 'Used', false, true),
('BMW', 'X5', 2022, 7500000.00, 18000, 'Diesel', 'Automatic', 'Gray', 'https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?auto=compress&cs=tinysrgb&w=800', 'Premium luxury SUV with sport package and premium sound system.', 'Used', false, true),
('Toyota', 'RAV4', 2023, 4200000.00, 5000, 'Hybrid', 'Automatic', 'Red', 'https://images.pexels.com/photos/3752169/pexels-photo-3752169.jpeg?auto=compress&cs=tinysrgb&w=800', 'Eco-friendly hybrid SUV with excellent fuel efficiency and modern design.', 'Used', true, true);