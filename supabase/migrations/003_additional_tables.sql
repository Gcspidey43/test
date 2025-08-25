-- Migration: 003_additional_tables
-- Date: 2025-08-24
-- Description: Create additional tables for classes, exams, and payments

-- Create Classes table
create table if not exists classes (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  schedule jsonb,
  teacher_id uuid references teachers(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Student Classes junction table
create table if not exists student_classes (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references students(id) not null,
  class_id uuid references classes(id) not null,
  enrolled_at timestamp with time zone default timezone('utc'::text, now()) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  unique(student_id, class_id)
);

-- Create Exams table
create table if not exists exams (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  date date not null,
  start_time time,
  end_time time,
  duration integer, -- in minutes
  subject_id uuid,
  class_id uuid references classes(id),
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Payments table
create table if not exists payments (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references users(id) not null,
  amount numeric(10,2) not null,
  status text check (status in ('pending', 'completed', 'overdue')) default 'pending',
  due_date date,
  payment_date timestamp with time zone,
  description text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Enable Row Level Security (RLS)
alter table classes enable row level security;
alter table student_classes enable row level security;
alter table exams enable row level security;
alter table payments enable row level security;

-- Create indexes for better performance
create index if not exists idx_classes_teacher_id on classes(teacher_id);
create index if not exists idx_student_classes_student_id on student_classes(student_id);
create index if not exists idx_student_classes_class_id on student_classes(class_id);
create index if not exists idx_exams_date on exams(date);
create index if not exists idx_exams_class_id on exams(class_id);
create index if not exists idx_payments_user_id on payments(user_id);
create index if not exists idx_payments_status on payments(status);