# Database Migrations

This document explains how to manage database schema changes in the StudyWise application using Supabase migrations.

## Migration System

We use a simple file-based migration system where each migration is a SQL file numbered sequentially. Due to Supabase's security model, migrations must be run manually through the Supabase dashboard.

## Directory Structure

```
supabase/
├── migrations/
│   ├── 001_initial_tables.sql
│   ├── 002_updated_at_triggers.sql
│   └── ... (future migrations)
├── migrate.js
└── README.md
```

## Creating a New Migration

1. **Create a new migration file**:
   ```bash
   touch supabase/migrations/003_your_migration_name.sql
   ```

2. **Add your SQL changes**:
   ```sql
   -- Migration: 003_your_migration_name
   -- Date: 2025-08-23
   -- Description: Brief description of what this migration does

   -- Your SQL statements here
   ALTER TABLE users ADD COLUMN phone TEXT;
   ```

3. **Run the migration manually**:
   - Go to your Supabase dashboard
   - Open the SQL editor
   - Copy and paste your migration SQL
   - Run the SQL

## Migration Naming Convention

- Use sequential numbering (001, 002, 003, etc.)
- Use descriptive names (e.g., `003_add_user_phone_column.sql`)
- Include a header comment with date and description

## Example Migration

```sql
-- Migration: 003_add_user_phone_column
-- Date: 2025-08-23
-- Description: Add phone column to users table for contact information

ALTER TABLE users ADD COLUMN phone TEXT;
```

## Running Migrations

Since Supabase doesn't allow programmatic schema changes through the JavaScript client for security reasons, you need to run migrations manually:

1. **Go to Supabase Dashboard**:
   - Visit https://app.supabase.com
   - Select your project

2. **Open SQL Editor**:
   - Click on "SQL Editor" in the left sidebar

3. **Run Migration**:
   - Copy the contents of your migration file
   - Paste into the SQL editor
   - Click "Run"

## Best Practices

1. **Always backup** your database before running migrations in production
2. **Test migrations** locally first using a separate Supabase project
3. **Keep migrations small** and focused on specific changes
4. **Never modify** existing migration files - create new ones for changes
5. **Include rollback** instructions in comments for complex migrations

## Common Migration Operations

### Adding a Column
```sql
ALTER TABLE users ADD COLUMN phone TEXT;
```

### Removing a Column
```sql
ALTER TABLE users DROP COLUMN phone;
```

### Adding a Table
```sql
CREATE TABLE IF NOT EXISTS new_table (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
```

### Adding an Index
```sql
CREATE INDEX idx_users_email ON users(email);
```

### Adding a Constraint
```sql
ALTER TABLE users ADD CONSTRAINT unique_email UNIQUE (email);
```

## Troubleshooting

### Migration Fails
1. Check the error message
2. Fix the SQL in the migration file
3. Re-run the migration

### Need to Rollback
1. Create a new migration that reverses the changes
2. Run the new migration

### Check Migration Status
- View tables in Supabase dashboard
- Run queries to verify schema changes

## Development Workflow

1. **Create migration files** in `supabase/migrations/`
2. **Test locally** by running SQL in your development Supabase project
3. **Commit migration files** to version control
4. **Run in production** by executing SQL in your production Supabase project

## Production Deployment

When deploying to production:

1. Review all migration files
2. Test migrations on a staging environment
3. Execute migrations on production database
4. Deploy application code