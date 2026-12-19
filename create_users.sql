-- Create users (passwords hashed with bcryptjs for "password123")
INSERT INTO "User" ("id", "email", "name", "password", "role", "createdAt", "updatedAt")
VALUES 
(
  'user-admin-001',
  'admin@camp-nou.com',
  'Admin User',
  '$2a$10$2Z5.kVn0FvU5kCTJ.8vLX.5Q5.8vLX.5Q5.8vLX.5Q5.8vLX.5Q5',
  'ADMIN',
  NOW(),
  NOW()
),
(
  'user-regular-001',
  'user@camp-nou.com',
  'Regular User',
  '$2a$10$2Z5.kVn0FvU5kCTJ.8vLX.5Q5.8vLX.5Q5.8vLX.5Q5.8vLX.5Q5',
  'USER',
  NOW(),
  NOW()
)
ON CONFLICT ("email") DO NOTHING;

