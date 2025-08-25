-- Migration: 001_initial_tables
-- Date: 2025-08-23
-- Description: Create initial tables for StudyWise application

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