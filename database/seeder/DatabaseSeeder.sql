-- ============================================================================
-- ICHSANSTORE.id — Database Seeder
-- ============================================================================
USE ichsanstore;

-- 1. USERS
-- Password default adalah 'password123' (contoh hashing sederhana jika tidak di-hash, tapi baiknya hash beneran di aplikasi)
-- Untuk seeder, karena auth belum mengimplementasi bcrypt kompleks (bisa ditambah nanti), kita masukkan plain/hash dummy.
INSERT IGNORE INTO users (id, username, email, password, role) VALUES
    ('U0000000-0000-0000-0000-000000000001', 'Admin Super', 'admin@ichsanstore.id', 'admin123', 'admin'),
    ('U0000000-0000-0000-0000-000000000002', 'Budi Santoso', 'budi@gmail.com', 'user123', 'user');

-- 2. CATEGORIES
INSERT IGNORE INTO categories (id, name, slug) VALUES
    ('C0000000-0000-0000-0000-000000000001', 'Top Up Game', 'top-up-game'),
    ('C0000000-0000-0000-0000-000000000002', 'Voucher', 'voucher'),
    ('C0000000-0000-0000-0000-000000000003', 'Hiburan', 'hiburan');

-- 3. BRANDS
INSERT IGNORE INTO brands (id, name) VALUES
    ('B0000000-0000-0000-0000-000000000001', 'Mobile Legends'),
    ('B0000000-0000-0000-0000-000000000002', 'Free Fire'),
    ('B0000000-0000-0000-0000-000000000003', 'Netflix');

-- 4. PRODUCTS
INSERT IGNORE INTO products (id, brand_id, slug, name, publisher, description, icon_url, image_url, source_type, price_sell, price_member) VALUES
    ('P0000000-0000-0000-0000-000000000001', 'B0000000-0000-0000-0000-000000000001', 'mobile-legends', 'Mobile Legends: Bang Bang', 'Moonton', 'Top up diamond MLBB murah, aman, dan kilat.', 'https://upload.wikimedia.org/wikipedia/en/thumb/3/30/Mobile_Legends_Bang_Bang_logo.png/220px-Mobile_Legends_Bang_Bang_logo.png', 'https://via.placeholder.com/800x400/101014/C6FF3D?text=MLBB', 'manual', 0, 0),
    ('P0000000-0000-0000-0000-000000000002', 'B0000000-0000-0000-0000-000000000003', 'netflix-premium', 'Netflix Premium', 'Netflix', 'Akun premium netflix resmi.', 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Netflix_2015_logo.svg/220px-Netflix_2015_logo.svg.png', 'https://via.placeholder.com/800x400/101014/FF3D6E?text=NETFLIX', 'auto', 0, 0);

-- 5. CATEGORIES_ITEMS
INSERT IGNORE INTO categories_items (category_id, product_id) VALUES
    ('C0000000-0000-0000-0000-000000000001', 'P0000000-0000-0000-0000-000000000001'),
    ('C0000000-0000-0000-0000-000000000003', 'P0000000-0000-0000-0000-000000000002');

-- 6. PRODUCT_VARIANTS
INSERT IGNORE INTO product_variants (id, product_id, label, original_price, price, is_popular) VALUES
    ('V0000000-0000-0000-0000-000000000001', 'P0000000-0000-0000-0000-000000000001', '86 Diamonds', 25000, 22000, 1),
    ('V0000000-0000-0000-0000-000000000002', 'P0000000-0000-0000-0000-000000000001', '172 Diamonds', 50000, 44000, 0),
    ('V0000000-0000-0000-0000-000000000003', 'P0000000-0000-0000-0000-000000000002', '1 Bulan Premium (Sharing)', 45000, 35000, 1);

-- 7. PRODUCT_REQUIRED_FIELDS
INSERT IGNORE INTO product_required_fields (product_id, field_type_id, sort_order) VALUES
    ('P0000000-0000-0000-0000-000000000001', 'A0000000-0000-0000-0000-000000000001', 1), -- ID
    ('P0000000-0000-0000-0000-000000000001', 'A0000000-0000-0000-0000-000000000004', 2), -- Server
    ('P0000000-0000-0000-0000-000000000002', 'A0000000-0000-0000-0000-000000000002', 1); -- Email

-- 8. PAYMENT_METHODS
INSERT IGNORE INTO payment_methods (id, code, label, is_active) VALUES
    ('PM000000-0000-0000-0000-000000000001', 'qris', 'QRIS All Payment', 1),
    ('PM000000-0000-0000-0000-000000000002', 'gopay', 'GoPay', 1);

-- 9. PRODUCT_PAYMENT_METHODS
INSERT IGNORE INTO product_payment_methods (product_id, payment_method_id) VALUES
    ('P0000000-0000-0000-0000-000000000001', 'PM000000-0000-0000-0000-000000000001'),
    ('P0000000-0000-0000-0000-000000000001', 'PM000000-0000-0000-0000-000000000002'),
    ('P0000000-0000-0000-0000-000000000002', 'PM000000-0000-0000-0000-000000000001');

