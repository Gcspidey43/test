-- Verification Queries
-- Run these queries in your Supabase SQL Editor to verify the setup

-- Check if all tables exist
SELECT table_name FROM information_schema.tables WHERE table_schema = 'public' AND table_name IN ('users', 'students', 'teachers', 'parents', 'admins');

-- Check if triggers exist
SELECT tgname FROM pg_trigger WHERE tgname LIKE 'update_%';

-- Check if trigger function exists
SELECT proname FROM pg_proc WHERE proname = 'update_updated_at_column';

-- Check table structures (use SELECT statements instead of \d)
SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'users' 
ORDER BY ordinal_position;

SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'students' 
ORDER BY ordinal_position;

SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'teachers' 
ORDER BY ordinal_position;

SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'parents' 
ORDER BY ordinal_position;

SELECT column_name, data_type, is_nullable 
FROM information_schema.columns 
WHERE table_name = 'admins' 
ORDER BY ordinal_position;