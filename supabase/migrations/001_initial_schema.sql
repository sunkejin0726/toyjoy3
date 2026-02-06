-- ToyJoy 玩具租赁平台数据库初始化脚本
-- 用于 Supabase 数据库

-- ============================================
-- 1. 用户表 (users)
-- ============================================
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL DEFAULT '新用户',
    avatar_url TEXT,
    level TEXT DEFAULT '普通会员',
    phone TEXT UNIQUE,
    gender TEXT,
    birthday DATE,
    points INTEGER DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);

-- ============================================
-- 2. 玩具表 (toys)
-- ============================================
CREATE TABLE IF NOT EXISTS toys (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    age_range TEXT NOT NULL,
    price_per_day DECIMAL(10, 2) NOT NULL,
    original_price DECIMAL(10, 2),
    deposit DECIMAL(10, 2) NOT NULL DEFAULT 0,
    rating DECIMAL(3, 2) DEFAULT 5.0,
    reviews_count INTEGER DEFAULT 0,
    image_url TEXT,
    category TEXT NOT NULL,
    description TEXT,
    brand TEXT,
    material TEXT,
    parts_count TEXT,
    weight TEXT,
    is_active BOOLEAN DEFAULT TRUE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_toys_category ON toys(category);
CREATE INDEX IF NOT EXISTS idx_toys_age_range ON toys(age_range);
CREATE INDEX IF NOT EXISTS idx_toys_is_active ON toys(is_active);

-- ============================================
-- 3. 用户收藏表 (user_favorites)
-- ============================================
CREATE TABLE IF NOT EXISTS user_favorites (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    toy_id UUID NOT NULL REFERENCES toys(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, toy_id)
);

-- ============================================
-- 4. 地址表 (addresses)
-- ============================================
CREATE TABLE IF NOT EXISTS addresses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    phone TEXT NOT NULL,
    area TEXT NOT NULL,
    detail TEXT NOT NULL,
    is_default BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_addresses_user_id ON addresses(user_id);

-- ============================================
-- 5. 订单表 (orders)
-- ============================================
CREATE TABLE IF NOT EXISTS orders (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_number TEXT UNIQUE NOT NULL,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    toy_id UUID NOT NULL REFERENCES toys(id),
    quantity INTEGER DEFAULT 1,
    rental_period TEXT NOT NULL,
    start_date DATE NOT NULL,
    end_date DATE NOT NULL,
    status TEXT NOT NULL DEFAULT 'ACTIVE',
    total_price DECIMAL(10, 2) NOT NULL,
    deposit_paid DECIMAL(10, 2) NOT NULL DEFAULT 0,
    shipping_address TEXT NOT NULL,
    logistics_num TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT valid_status CHECK (status IN ('ACTIVE', 'RETURNING', 'COMPLETED', 'CANCELLED'))
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_orders_user_id ON orders(user_id);
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_order_number ON orders(order_number);

-- ============================================
-- 6. 购物车表 (cart_items)
-- ============================================
CREATE TABLE IF NOT EXISTS cart_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    toy_id UUID NOT NULL REFERENCES toys(id) ON DELETE CASCADE,
    quantity INTEGER DEFAULT 1,
    rental_period TEXT DEFAULT '1个月',
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, toy_id)
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_cart_items_user_id ON cart_items(user_id);

-- ============================================
-- 7. 评价表 (reviews)
-- ============================================
CREATE TABLE IF NOT EXISTS reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    toy_id UUID NOT NULL REFERENCES toys(id) ON DELETE CASCADE,
    order_id UUID REFERENCES orders(id),
    rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    images TEXT[],
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_reviews_toy_id ON reviews(toy_id);
CREATE INDEX IF NOT EXISTS idx_reviews_user_id ON reviews(user_id);

-- ============================================
-- 8. 积分交易表 (points_transactions)
-- ============================================
CREATE TABLE IF NOT EXISTS points_transactions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    amount INTEGER NOT NULL,
    type TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    CONSTRAINT valid_type CHECK (type IN ('EARN', 'SPEND', 'EXPIRE', 'ADJUST'))
);

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_points_transactions_user_id ON points_transactions(user_id);

-- ============================================
-- 9. 初始化玩具数据
-- ============================================
INSERT INTO toys (name, age_range, price_per_day, original_price, deposit, rating, reviews_count, image_url, category, description, brand, material, parts_count, weight) VALUES
('木质小火车', '3-6 岁', 15, 20, 100, 4.8, 120, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBzeJQougdL6kJAnrUXEw3eOfM-_Y2s4E4xujieVPg15R4VHwATkwIgUHqygtpCwxOpTYwBauaF7qYapDmKN30RfeRBXUVn5FuYiw3MlpQ7j4nKYW3AmpYw_hWEUvPezi9R6j-zG_DmqRm6BvzKZDmINUUFk8gov_nQmMwSkEqwn1Ak0WBOx2LyPl_iZHXeTlB40p6gy0iSzJwOak5oT4-u74yquPn7Qtl_smHfw7rd-ZTfxzWN7qBFGI22LUDxqcjKB9_Wn9bSvHg0', '积木', '经典木制小火车套装，由优质可持续木材制成。非常适合发展精细运动技能和手眼协调能力。', 'Classic World', '优质实木', '12 件', '0.8 kg'),
('抱抱熊', '0-3 岁', 8, 12, 50, 4.9, 85, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBNxUNyqgEDaN9s4MMpVtp3HH15GGJbqgqj7KP5Z37EVYmiF2-2xky1SGOG32gJyn6NxiXE9LxAtrM3GBaZUuG6rpi7dJJMPtJOUWsv1lh-0bto8iDaZ25LvD2cXjVVdUAbner2r2o6hsa4KHzUIuP8X19DLhasRliX31tuJ8hOPMZeHBI2IxAtHa4dgW903u4AR8wpJfe9at84Dq9g9_h0GUZVlmqIbpTWtVmqw-E7Y1mB6QXnW1iTrt4mhoRvNZRcz1T8S8tRAXYa', '毛绒', '超柔软、可爱的抱抱熊。采用低过敏性材料，适合婴儿玩耍。', 'Jellycat', '涤纶纤维', NULL, '0.3 kg'),
('乐高得宝小镇', '2-5 岁', 5, 8, 100, 4.9, 128, 'https://lh3.googleusercontent.com/aida-public/AB6AXuAgqLsG16ztts266QZ7SSEgKuWFHarZMJGuRrseEi5Mgn1e4nFGSP3oZBsJ0HGM3UTbRvAsw49ycw1TO8DaYocUQ1kNzcILU4wHR1MWHOrYk9EBstrqjeHwUFa3_sDS0cE-3qm2jcDP_FN8WU2nJHvI1A-nkUqP8XNWUEGJC_gtR8SBZL9gbHQOtZfXrt5UBFQ6CGtJ5D2Wjulw5j5086mvteY9-5txVWnxsi_MIxaWzxVTk_yaUsmwHHvfJlx7TIOSUPcm9xA_iW8J', '益智', '这款丰富多彩的乐高得宝积木系列能够激发幼儿的想象力，帮助他们构建心中的小镇。', 'LEGO 乐高', 'ABS 塑料', '85 件', '1.2 kg'),
('Hape 敲琴滑塔', '1-3 岁', 12, 18, 80, 4.7, 64, 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOCN8A1f37uH8OqYk996D7y8XnU8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3U8H3', '益智', '集敲琴、滑梯、小球于一体，锻炼宝宝的手眼协调能力。', 'Hape', '木质+环保塑料', NULL, NULL),
('VTech 益智学步车', '6-18 个月', 9, 15, 60, 4.8, 210, 'https://lh3.googleusercontent.com/aida-public/AB6AXuCc-D8E9F8G8H8I8J8K8L8M8N8O8P8Q8R8S8T8U8V8W8X8Y8Z808182838485868788898A8B8C8D8E8F8G8H8I8J8K8L8M8N8O8P8Q8R8S8T8U8V8W8X8Y8Z80818283', '益智', '帮助宝宝学习走路，同时带有丰富的音乐和早教按钮。', 'VTech', 'ABS 塑料', NULL, NULL),
('Fisher-Price 费雪叠叠乐', '0-12 个月', 3, 6, 20, 4.9, 500, 'https://lh3.googleusercontent.com/aida-public/AB6AXuDd-E9F8G8H8I8J8K8L8M8N8O8P8Q8R8S8T8U8V8W8X8Y8Z808182838485868788898A8B8C8D8E8F8G8H8I8J8K8L8M8N8O8P8Q8R8S8T8U8V8W8X8Y8Z80818283', '积木', '经典的叠叠圈玩具，色彩鲜艳，适合锻炼宝宝的抓握和认知。', 'Fisher-Price', '环保塑料', NULL, NULL)
ON CONFLICT DO NOTHING;

-- ============================================
-- 10. 启用 Row Level Security (RLS)
-- ============================================
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE addresses ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE points_transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_favorites ENABLE ROW LEVEL SECURITY;

-- 玩具表对所有人可读
ALTER TABLE toys ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Toys are viewable by everyone" ON toys FOR SELECT USING (true);

-- 用户只能访问自己的数据
CREATE POLICY "Users can view own profile" ON users FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users can update own profile" ON users FOR UPDATE USING (auth.uid() = id);

CREATE POLICY "Users can view own addresses" ON addresses FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can view own orders" ON orders FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can view own cart" ON cart_items FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "Users can view own points" ON points_transactions FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can manage own favorites" ON user_favorites FOR ALL USING (auth.uid() = user_id);

-- 评价对所有人可读，但只有作者可以创建
CREATE POLICY "Reviews are viewable by everyone" ON reviews FOR SELECT USING (true);
CREATE POLICY "Users can create own reviews" ON reviews FOR INSERT WITH CHECK (auth.uid() = user_id);

-- ============================================
-- 11. 创建更新时间触发器函数
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- 为需要的表添加触发器
CREATE TRIGGER update_users_updated_at BEFORE UPDATE ON users FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_toys_updated_at BEFORE UPDATE ON toys FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_addresses_updated_at BEFORE UPDATE ON addresses FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_orders_updated_at BEFORE UPDATE ON orders FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_cart_items_updated_at BEFORE UPDATE ON cart_items FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 12. 创建生成订单号函数
-- ============================================
CREATE OR REPLACE FUNCTION generate_order_number()
RETURNS TEXT AS $$
BEGIN
    RETURN 'ORD-' || LPAD(FLOOR(RANDOM() * 1000000)::TEXT, 6, '0');
END;
$$ language 'plpgsql';
