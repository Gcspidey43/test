-- Create Exams table
create table exams (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  class_id uuid references classes(id),
  subject_id uuid references subjects(id),
  date date not null,
  start_time time,
  end_time time,
  duration interval,
  max_marks numeric,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create Payments table
create table payments (
  id uuid primary key default uuid_generate_v4(),
  student_id uuid references students(id) not null,
  amount numeric not null,
  currency text default 'PKR',
  payment_type text check (payment_type in ('tuition', 'exam_fee', 'other')) default 'tuition',
  status text check (status in ('pending', 'completed', 'failed', 'overdue')) default 'pending',
  due_date date,
  paid_date timestamp with time zone,
  transaction_id text,
  notes text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Create indexes for better performance
create index idx_exams_date on exams(date);
create index idx_exams_class on exams(class_id);
create index idx_exams_subject on exams(subject_id);
create index idx_payments_student on payments(student_id);
create index idx_payments_status on payments(status);
create index idx_payments_due_date on payments(due_date);

-- Enable Row Level Security (RLS)
alter table exams enable row level security;
alter table payments enable row level security;

-- Add RLS policies for exams
create policy "Exams are viewable by admins" on exams
  for select using (exists (
    select 1 from users where id = auth.uid() and role = 'admin'
  ));

create policy "Exams can be inserted by admins" on exams
  for insert with check (exists (
    select 1 from users where id = auth.uid() and role = 'admin'
  ));

create policy "Exams can be updated by admins" on exams
  for update using (exists (
    select 1 from users where id = auth.uid() and role = 'admin'
  ));

create policy "Exams can be deleted by admins" on exams
  for delete using (exists (
    select 1 from users where id = auth.uid() and role = 'admin'
  ));

-- Add RLS policies for payments
create policy "Payments are viewable by admins" on payments
  for select using (exists (
    select 1 from users where id = auth.uid() and role = 'admin'
  ));

create policy "Payments are viewable by students" on payments
  for select using (exists (
    select 1 from students where id = student_id and user_id = auth.uid()
  ));

create policy "Payments can be inserted by admins" on payments
  for insert with check (exists (
    select 1 from users where id = auth.uid() and role = 'admin'
  ));

create policy "Payments can be updated by admins" on payments
  for update using (exists (
    select 1 from users where id = auth.uid() and role = 'admin'
  ));

create policy "Payments can be deleted by admins" on payments
  for delete using (exists (
    select 1 from users where id = auth.uid() and role = 'admin'
  ));

-- Create updated_at trigger function (if not exists)
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Create triggers for updated_at
create trigger update_exams_updated_at before update on exams
  for each row execute procedure update_updated_at_column();
  
create trigger update_payments_updated_at before update on payments
  for each row execute procedure update_updated_at_column();