-- Migration: 002_create_updated_at_triggers
-- Date: 2025-08-23
-- Description: Create triggers for automatic updated_at updates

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