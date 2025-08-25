-- Supabase Initial Setup - Final Version
-- Run this SQL in your Supabase SQL Editor to set up the initial database schema

-- First, run the initial tables migration
-- Copy and paste the contents of supabase/migrations/001_initial_tables.sql here:

-- Create Users table
create table if not exists users (
  id uuid references auth.users on delete cascade not null primary key,
  name text,
  email text unique,
  role text check (role in ('student', 'teacher', 'parent', 'admin')),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Students table
create table if not exists students (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users on delete cascade not null,
  class text,
  status text check (status in ('pending', 'approved', 'rejected')) default 'pending',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Teachers table
create table if not exists teachers (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users on delete cascade not null,
  subjects text[],
  assigned_students uuid[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Parents table
create table if not exists parents (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users on delete cascade not null,
  children uuid[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Admins table
create table if not exists admins (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users on delete cascade not null,
  privileges text[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS) - these are safe to run multiple times
alter table users enable row level security;
alter table students enable row level security;
alter table teachers enable row level security;
alter table parents enable row level security;
alter table admins enable row level security;

-- Then, run the triggers migration
-- Copy and paste the contents of supabase/migrations/002_updated_at_triggers.sql here:

-- Create updated_at trigger function
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Drop existing triggers if they exist, then create new ones
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
DROP TRIGGER IF EXISTS update_students_updated_at ON students;
DROP TRIGGER IF EXISTS update_teachers_updated_at ON teachers;
DROP TRIGGER IF EXISTS update_parents_updated_at ON parents;
DROP TRIGGER IF EXISTS update_admins_updated_at ON admins;

-- Create triggers for updated_at
create trigger update_users_updated_at before update on users
  for each row execute procedure update_updated_at_column();
  
create trigger update_students_updated_at before update on students
  for each row execute procedure update_updated_at_column();
  
create trigger update_teachers_updated_at before update on teachers
  for each row execute procedure update_updated_at_column();
  
create trigger update_parents_updated_at before update on parents
  for each row execute procedure update_updated_at_column();
  
create trigger update_admins_updated_at before update on admins
  for each row execute procedure update_updated_at_column();