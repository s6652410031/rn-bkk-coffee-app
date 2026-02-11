-- Supabase Database Schema for Bangkok Coffee Shop App
-- Run this SQL in your Supabase SQL Editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create categories table
CREATE TABLE IF NOT EXISTS categories (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create products table
CREATE TABLE IF NOT EXISTS products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  price DECIMAL(10, 2) NOT NULL,
  image_url TEXT,
  category_id UUID REFERENCES categories(id) ON DELETE SET NULL,
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create orders table
CREATE TABLE IF NOT EXISTS orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id TEXT,
  status TEXT CHECK (status IN ('pending', 'preparing', 'ready', 'completed', 'cancelled')) DEFAULT 'pending',
  total_amount DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create order_items table
CREATE TABLE IF NOT EXISTS order_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  order_id UUID REFERENCES orders(id) ON DELETE CASCADE,
  product_id UUID REFERENCES products(id) ON DELETE RESTRICT,
  quantity INTEGER NOT NULL DEFAULT 1,
  unit_price DECIMAL(10, 2) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert sample data

-- Categories
INSERT INTO categories (name, description, image_url) VALUES
('Espresso', 'Bold and concentrated coffee drinks', 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?w=400'),
('Cold Brew', 'Smooth and refreshing cold coffee', 'https://images.unsplash.com/photo-1461023058943-48db09b97b98?w=400'),
('Latte', 'Creamy espresso with steamed milk', 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400'),
('Specialty', 'Unique and seasonal drinks', 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400');

-- Products
INSERT INTO products (name, description, price, category_id, is_available) VALUES
-- Espresso drinks
('Classic Espresso', 'Single shot of our signature espresso', 80.00, (SELECT id FROM categories WHERE name = 'Espresso'), true),
('Double Espresso', 'Double shot for extra energy', 100.00, (SELECT id FROM categories WHERE name = 'Espresso'), true),
('Americano', 'Espresso with hot water', 90.00, (SELECT id FROM categories WHERE name = 'Espresso'), true),
('Macchiato', 'Espresso with a touch of milk foam', 95.00, (SELECT id FROM categories WHERE name = 'Espresso'), true),
-- Cold brew drinks
('Iced Americano', 'Espresso with cold water and ice', 100.00, (SELECT id FROM categories WHERE name = 'Cold Brew'), true),
('Cold Brew', 'Steeped for 24 hours, smooth and rich', 120.00, (SELECT id FROM categories WHERE name = 'Cold Brew'), true),
('Nitro Cold Brew', 'Infused with nitrogen for creamy texture', 140.00, (SELECT id FROM categories WHERE name = 'Cold Brew'), true),
('Iced Latte', 'Espresso with cold milk and ice', 110.00, (SELECT id FROM categories WHERE name = 'Cold Brew'), true),
-- Latte drinks
('Café Latte', 'Espresso with steamed milk and light foam', 115.00, (SELECT id FROM categories WHERE name = 'Latte'), true),
('Caramel Latte', 'Latte with caramel syrup', 130.00, (SELECT id FROM categories WHERE name = 'Latte'), true),
('Vanilla Latte', 'Latte with vanilla syrup', 130.00, (SELECT id FROM categories WHERE name = 'Latte'), true),
('Mocha', 'Espresso with chocolate and steamed milk', 135.00, (SELECT id FROM categories WHERE name = 'Latte'), true),
-- Specialty drinks
('Thai Coffee', 'Condensed milk coffee with a twist', 120.00, (SELECT id FROM categories WHERE name = 'Specialty'), true),
('Matcha Latte', 'Premium Japanese matcha with milk', 140.00, (SELECT id FROM categories WHERE name = 'Specialty'), true),
('Honey Cinnamon Latte', 'Latte with honey and cinnamon', 135.00, (SELECT id FROM categories WHERE name = 'Specialty'), true),
('Coconut Latte', 'Latte with fresh coconut milk', 145.00, (SELECT id FROM categories WHERE name = 'Specialty'), true);

-- Create index for better performance
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category_id);
CREATE INDEX IF NOT EXISTS idx_orders_user ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_order_items_order ON order_items(order_id);
CREATE INDEX IF NOT EXISTS idx_order_items_product ON order_items(product_id);

-- Row Level Security (RLS) policies (optional - enable if needed)
-- ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE products ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE order_items ENABLE ROW LEVEL SECURITY;

-- Policy to allow public read access
-- CREATE POLICY "Allow public read access" ON categories FOR SELECT USING (true);
-- CREATE POLICY "Allow public read access" ON products FOR SELECT USING (true);

