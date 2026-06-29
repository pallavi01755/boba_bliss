
-- Products table
CREATE TABLE products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  price integer NOT NULL,
  description text,
  image_url text,
  category text DEFAULT 'milk_tea',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "select_products" ON products FOR SELECT TO anon, authenticated USING (true);

-- Seed products
INSERT INTO products (name, price, description, image_url, category) VALUES
  ('Classic Milk Tea', 149, 'Smooth and creamy classic milk tea with chewy tapioca pearls.', 'https://images.pexels.com/photos/8148587/pexels-photo-8148587.jpeg?auto=compress&cs=tinysrgb&w=600', 'milk_tea'),
  ('Brown Sugar Boba', 189, 'Rich brown sugar syrup swirled into velvety milk tea with boba.', 'https://images.pexels.com/photos/6497889/pexels-photo-6497889.jpeg?auto=compress&cs=tinysrgb&w=600', 'milk_tea'),
  ('Strawberry Bubble Tea', 169, 'Refreshing strawberry tea blended with milk and tapioca pearls.', 'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=600', 'fruit_tea'),
  ('Mango Fruit Tea', 159, 'Tropical mango blended into a fruity tea with juicy popping boba.', 'https://images.pexels.com/photos/4051872/pexels-photo-4051872.jpeg?auto=compress&cs=tinysrgb&w=600', 'fruit_tea');

-- Orders table
CREATE TABLE orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  phone text NOT NULL,
  items jsonb NOT NULL,
  total integer NOT NULL,
  status text DEFAULT 'pending',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "insert_orders" ON orders FOR INSERT TO anon, authenticated WITH CHECK (true);
CREATE POLICY "select_orders" ON orders FOR SELECT TO anon, authenticated USING (true);
CREATE POLICY "delete_orders" ON orders FOR DELETE TO anon, authenticated USING (true);
