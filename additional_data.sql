-- Additional Users and Products
BEGIN;

-- 20 more users
INSERT INTO users (id, email, "passwordHash", roles, "isActive", "createdAt", "updatedAt") VALUES
  ('66666666-6666-6666-6666-666666666601', 'john.doe@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666602', 'jane.smith@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666603', 'mike.wilson@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666604', 'sarah.johnson@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666605', 'david.brown@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666606', 'lisa.davis@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666607', 'chris.miller@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666608', 'emma.garcia@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666609', 'alex.rodriguez@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666610', 'sophia.martinez@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666611', 'ryan.anderson@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666612', 'olivia.taylor@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666613', 'james.thomas@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666614', 'ava.jackson@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666615', 'noah.white@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666616', 'mia.harris@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666617', 'william.clark@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666618', 'charlotte.lewis@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666619', 'benjamin.lee@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now()),
  ('66666666-6666-6666-6666-666666666620', 'amelia.walker@example.com', '$argon2id$v=19$m=65536,t=3,p=4$mbhATi0uibVUq9WJ24HpqQ$HJG3jHxUzxocOzemhlbYHIs+dIq6kn01yLytoGpZX+c', ARRAY['USER']::users_roles_enum[], true, now(), now())
ON CONFLICT (email) DO NOTHING;

-- 10 more products
INSERT INTO products (id, sku, name, description, price, tags, stock, "isPublished", "createdAt", "updatedAt") VALUES
  ('77777777-7777-7777-7777-777777777701', 'ROUTER-001', 'WiFi Router', 'High-speed wireless router', 89.99, ARRAY['electronics','networking'], 60, true, now(), now()),
  ('77777777-7777-7777-7777-777777777702', 'PRINTER-001', 'Laser Printer', 'Black and white laser printer', 199.99, ARRAY['electronics','office'], 35, true, now(), now()),
  ('77777777-7777-7777-7777-777777777703', 'SCANNER-001', 'Document Scanner', 'High-resolution document scanner', 149.99, ARRAY['electronics','office'], 25, true, now(), now()),
  ('77777777-7777-7777-7777-777777777704', 'WEBCAM-001', 'HD Webcam', '1080p HD webcam for video calls', 79.99, ARRAY['electronics','video'], 80, true, now(), now()),
  ('77777777-7777-7777-7777-777777777705', 'MICROPHONE-001', 'USB Microphone', 'Professional USB microphone', 129.99, ARRAY['electronics','audio'], 45, true, now(), now()),
  ('77777777-7777-7777-7777-777777777706', 'LAMP-001', 'LED Desk Lamp', 'Adjustable LED desk lamp', 39.99, ARRAY['furniture','lighting'], 90, true, now(), now()),
  ('77777777-7777-7777-7777-777777777707', 'BACKPACK-001', 'Laptop Backpack', 'Waterproof laptop backpack', 59.99, ARRAY['accessories','travel'], 120, true, now(), now()),
  ('77777777-7777-7777-7777-777777777708', 'CABLE-001', 'USB-C Cable', 'High-speed USB-C cable', 19.99, ARRAY['electronics','cables'], 200, true, now(), now()),
  ('77777777-7777-7777-7777-777777777709', 'POWERBANK-001', 'Portable Charger', '10000mAh portable power bank', 49.99, ARRAY['electronics','mobile'], 85, true, now(), now()),
  ('77777777-7777-7777-7777-777777777710', 'STAND-001', 'Laptop Stand', 'Adjustable aluminum laptop stand', 29.99, ARRAY['accessories','office'], 70, true, now(), now())
ON CONFLICT (sku) DO NOTHING;

COMMIT;
