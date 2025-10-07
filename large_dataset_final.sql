-- Large Dataset for Performance Testing (Final)
BEGIN;

-- Generate 1000 users
INSERT INTO users (id, email, "passwordHash", roles, "isActive", "createdAt", "updatedAt")
SELECT 
  gen_random_uuid(),
  'user' || generate_series || '@example.com',
  '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c',
  ARRAY['USER']::users_roles_enum[],
  (random() > 0.1), -- 90% active
  now() - (random() * interval '365 days'),
  now() - (random() * interval '30 days')
FROM generate_series(1001, 2000);

-- Generate 500 products
INSERT INTO products (id, sku, name, description, price, tags, stock, "isPublished", "createdAt", "updatedAt")
SELECT 
  gen_random_uuid(),
  'PROD-' || lpad(generate_series::text, 6, '0'),
  CASE (generate_series % 20)
    WHEN 0 THEN 'Gaming Laptop ' || generate_series
    WHEN 1 THEN 'Smartphone ' || generate_series
    WHEN 2 THEN 'Wireless Headphones ' || generate_series
    WHEN 3 THEN 'Mechanical Keyboard ' || generate_series
    WHEN 4 THEN 'Gaming Mouse ' || generate_series
    WHEN 5 THEN '4K Monitor ' || generate_series
    WHEN 6 THEN 'Bluetooth Speaker ' || generate_series
    WHEN 7 THEN 'Smart Watch ' || generate_series
    WHEN 8 THEN 'Tablet ' || generate_series
    WHEN 9 THEN 'Camera ' || generate_series
    WHEN 10 THEN 'Router ' || generate_series
    WHEN 11 THEN 'Printer ' || generate_series
    WHEN 12 THEN 'Webcam ' || generate_series
    WHEN 13 THEN 'Microphone ' || generate_series
    WHEN 14 THEN 'Desk Lamp ' || generate_series
    WHEN 15 THEN 'Backpack ' || generate_series
    WHEN 16 THEN 'USB Cable ' || generate_series
    WHEN 17 THEN 'Power Bank ' || generate_series
    WHEN 18 THEN 'Laptop Stand ' || generate_series
    ELSE 'Generic Product ' || generate_series
  END,
  'High-quality product description for item ' || generate_series,
  round((random() * 2000 + 10)::numeric, 2), -- Price between 10-2010
  CASE (generate_series % 8)
    WHEN 0 THEN ARRAY['electronics','gaming']
    WHEN 1 THEN ARRAY['electronics','mobile']
    WHEN 2 THEN ARRAY['electronics','audio']
    WHEN 3 THEN ARRAY['electronics','office']
    WHEN 4 THEN ARRAY['furniture','office']
    WHEN 5 THEN ARRAY['accessories','travel']
    WHEN 6 THEN ARRAY['clothing','casual']
    WHEN 7 THEN ARRAY['books','programming']
  END,
  floor(random() * 1000 + 10), -- Stock between 10-1010
  (random() > 0.2), -- 80% published
  now() - (random() * interval '180 days'),
  now() - (random() * interval '30 days')
FROM generate_series(1001, 1500);

-- Generate 2000 orders
INSERT INTO orders (id, "userId", status, total, "createdAt", "updatedAt")
SELECT 
  gen_random_uuid(),
  (SELECT id FROM users WHERE "deletedAt" IS NULL ORDER BY random() LIMIT 1),
  CASE (floor(random() * 4))
    WHEN 0 THEN 'PENDING'::orders_status_enum
    WHEN 1 THEN 'PAID'::orders_status_enum
    WHEN 2 THEN 'SHIPPED'::orders_status_enum
    ELSE 'CANCELED'::orders_status_enum
  END,
  round((random() * 500 + 20)::numeric, 2), -- Total between 20-520
  now() - (random() * interval '90 days'),
  now() - (random() * interval '7 days')
FROM generate_series(1, 2000);

-- Generate order items (3-5 items per order on average)
INSERT INTO order_items (id, "orderId", "productId", quantity, "unitPrice")
SELECT 
  gen_random_uuid(),
  o.id,
  (SELECT id FROM products WHERE "deletedAt" IS NULL ORDER BY random() LIMIT 1),
  floor(random() * 3 + 1), -- Quantity 1-3
  round((random() * 200 + 10)::numeric, 2) -- Unit price 10-210
FROM orders o
CROSS JOIN generate_series(1, floor(random() * 3 + 2)); -- 2-4 items per order

COMMIT;
