-- Seed Users and Products
-- Requires tables already created by the app (synchronize or migrations)
BEGIN;

-- Users
INSERT INTO users (id, email, "passwordHash", roles, "isActive", "createdAt", "updatedAt") VALUES
  ('11111111-1111-1111-1111-111111111111', 'admin@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['ADMIN']::users_roles_enum[], true, now(), now())
ON CONFLICT (email) DO NOTHING;

-- 10 sample users
INSERT INTO users (id, email, "passwordHash", roles, "isActive", "createdAt", "updatedAt") VALUES
  ('22222222-2222-2222-2222-222222222201', 'user1@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('22222222-2222-2222-2222-222222222202', 'user2@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('22222222-2222-2222-2222-222222222203', 'user3@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('22222222-2222-2222-2222-222222222204', 'user4@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('22222222-2222-2222-2222-222222222205', 'user5@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('22222222-2222-2222-2222-222222222206', 'user6@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('22222222-2222-2222-2222-222222222207', 'user7@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('22222222-2222-2222-2222-222222222208', 'user8@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('22222222-2222-2222-2222-222222222209', 'user9@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('22222222-2222-2222-2222-222222222210', 'user10@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now())
ON CONFLICT (email) DO NOTHING;

-- Products (15 items)
INSERT INTO products (id, sku, name, description, price, tags, stock, "isPublished", "createdAt", "updatedAt") VALUES
  ('33333333-3333-3333-3333-333333333301', 'LAPTOP-001', 'Gaming Laptop', 'High-performance gaming laptop', 1299.99, ARRAY['electronics','gaming'], 50, true, now(), now()),
  ('33333333-3333-3333-3333-333333333302', 'PHONE-001', 'Smartphone', 'Latest smartphone model', 699.99, ARRAY['electronics','mobile'], 100, true, now(), now()),
  ('33333333-3333-3333-3333-333333333303', 'BOOK-001', 'Programming Book', 'Learn TypeScript programming', 49.99, ARRAY['books','programming'], 200, true, now(), now()),
  ('33333333-3333-3333-3333-333333333304', 'SHIRT-001', 'Cotton T-Shirt', 'Comfortable cotton t-shirt', 19.99, ARRAY['clothing','casual'], 500, true, now(), now()),
  ('33333333-3333-3333-3333-333333333305', 'HEADPHONE-001', 'Wireless Headphones', 'Noise-cancelling wireless headphones', 199.99, ARRAY['electronics','audio'], 75, true, now(), now()),
  ('33333333-3333-3333-3333-333333333306', 'MOUSE-001', 'Gaming Mouse', 'Precision gaming mouse', 79.99, ARRAY['electronics','gaming'], 150, true, now(), now()),
  ('33333333-3333-3333-3333-333333333307', 'KEYBOARD-001', 'Mechanical Keyboard', 'RGB mechanical keyboard', 149.99, ARRAY['electronics','gaming'], 80, true, now(), now()),
  ('33333333-3333-3333-3333-333333333308', 'MONITOR-001', '4K Monitor', '27-inch 4K display', 399.99, ARRAY['electronics','display'], 30, true, now(), now()),
  ('33333333-3333-3333-3333-333333333309', 'TABLET-001', 'Drawing Tablet', 'Digital drawing tablet', 299.99, ARRAY['electronics','creative'], 40, true, now(), now()),
  ('33333333-3333-3333-3333-333333333310', 'CAMERA-001', 'DSLR Camera', 'Professional DSLR camera', 899.99, ARRAY['electronics','photography'], 25, true, now(), now()),
  ('33333333-3333-3333-3333-333333333311', 'SPEAKER-001', 'Bluetooth Speaker', 'Portable Bluetooth speaker', 89.99, ARRAY['electronics','audio'], 120, true, now(), now()),
  ('33333333-3333-3333-3333-333333333312', 'WATCH-001', 'Smart Watch', 'Fitness tracking smart watch', 159.99, ARRAY['electronics','wearable'], 70, true, now(), now()),
  ('33333333-3333-3333-3333-333333333313', 'DRONE-001', 'Quadcopter Drone', 'HD camera drone', 499.99, ARRAY['electronics','drone'], 15, true, now(), now()),
  ('33333333-3333-3333-3333-333333333314', 'CHAIR-001', 'Ergonomic Chair', 'Comfortable ergonomic office chair', 249.99, ARRAY['furniture','office'], 45, true, now(), now()),
  ('33333333-3333-3333-3333-333333333315', 'DESK-001', 'Standing Desk', 'Adjustable standing desk', 349.99, ARRAY['furniture','office'], 20, true, now(), now())
ON CONFLICT (sku) DO NOTHING;

COMMIT;
