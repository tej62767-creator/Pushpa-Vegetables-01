-- Supabase Database Schema for Pushpa Vegetables
-- Run these SQL commands in your Supabase SQL Editor

-- 1. Create vegetables table
CREATE TABLE IF NOT EXISTS vegetables (
    id BIGSERIAL PRIMARY KEY,
    name_en TEXT NOT NULL,
    name_tamil TEXT NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    image TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Create orders table
CREATE TABLE IF NOT EXISTS orders (
    id BIGSERIAL PRIMARY KEY,
    order_id INTEGER NOT NULL UNIQUE,
    customer_name TEXT NOT NULL,
    customer_location TEXT NOT NULL,
    total DECIMAL(10, 2) NOT NULL,
    transaction_id TEXT,
    status TEXT DEFAULT 'placed',
    items JSONB NOT NULL, -- Store cart items as JSON
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Create cart table (optional - for user-specific carts if you add authentication)
CREATE TABLE IF NOT EXISTS carts (
    id BIGSERIAL PRIMARY KEY,
    user_id TEXT, -- Can be session ID or user ID if you add auth
    items JSONB NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Enable Row Level Security (RLS) - Optional but recommended
ALTER TABLE vegetables ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE carts ENABLE ROW LEVEL SECURITY;

-- 5. Create policies for public read access (vegetables)
CREATE POLICY "Allow public read access on vegetables"
    ON vegetables FOR SELECT
    USING (true);

-- 6. Create policies for authenticated users to manage vegetables (admin)
-- Note: You'll need to implement authentication for this
-- For now, we'll allow public insert/update/delete (not recommended for production)
CREATE POLICY "Allow public insert on vegetables"
    ON vegetables FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow public update on vegetables"
    ON vegetables FOR UPDATE
    USING (true);

CREATE POLICY "Allow public delete on vegetables"
    ON vegetables FOR DELETE
    USING (true);

-- 7. Create policies for orders
CREATE POLICY "Allow public insert on orders"
    ON orders FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow public read on orders"
    ON orders FOR SELECT
    USING (true);

CREATE POLICY "Allow public update on orders"
    ON orders FOR UPDATE
    USING (true);

CREATE POLICY "Allow public delete on orders"
    ON orders FOR DELETE
    USING (true);

-- 8. Create policies for carts
CREATE POLICY "Allow public insert on carts"
    ON carts FOR INSERT
    WITH CHECK (true);

CREATE POLICY "Allow public read on carts"
    ON carts FOR SELECT
    USING (true);

CREATE POLICY "Allow public update on carts"
    ON carts FOR UPDATE
    USING (true);

CREATE POLICY "Allow public delete on carts"
    ON carts FOR DELETE
    USING (true);

-- 9. Create index for better performance
CREATE INDEX IF NOT EXISTS idx_orders_order_id ON orders(order_id);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at);
CREATE INDEX IF NOT EXISTS idx_vegetables_id ON vegetables(id);

-- 10. Insert initial vegetables data
INSERT INTO vegetables (name_en, name_tamil, price, image) VALUES
    ('Tomato', 'தக்காளி', 40.00, 'tomoto.jpg'),
    ('Onion', 'வெங்காயம்', 35.00, 'onion.jpg'),
    ('Potato', 'உருளைக்கிழங்கு', 30.00, 'potato.jpg'),
    ('Carrot', 'கேரட்', 50.00, 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=400&fit=crop'),
    ('Cabbage', 'முட்டைக்கோசு', 25.00, 'cabbage.png'),
    ('Cauliflower', 'பூக்கோசு', 45.00, 'cauliflower.jpg'),
    ('Brinjal', 'கத்தரிக்காய்', 35.00, 'brinjal.jpg'),
    ('Ladies Finger', 'வெண்டைக்காய்', 40.00, 'ladies finger.jpg'),
    ('Beans', 'பீன்ஸ்', 60.00, 'beans.jpg'),
    ('Cucumber', 'வெள்ளரிக்காய்', 30.00, 'cucumber.jpg'),
    ('Spinach', 'கீரை', 25.00, 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=400&h=400&fit=crop'),
    ('Radish', 'முள்ளங்கி', 30.00, 'radish.jpg')
ON CONFLICT DO NOTHING;

