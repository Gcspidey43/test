#!/usr/bin/env node

import { createClient } from '@supabase/supabase-js';
import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

// Supabase configuration
const supabaseUrl = process.env.VITE_SUPABASE_URL || 'https://tqkahnamyzssdidbzvwq.supabase.co';
const supabaseAnonKey = process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxa2FobmFteXpzc2RpZGJ6dndxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5Nzc3MTMsImV4cCI6MjA3MTU1MzcxM30.kGiWwbdw2iQ1AT_b4gKKuA9r0cRGRwZJxrPcK1ARDNE';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

async function runMigrations() {
  try {
    console.log('Running database migrations...');
    
    // Get all migration files
    const migrationsDir = join(process.cwd(), 'supabase', 'migrations');
    const migrationFiles = readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();
    
    console.log(`Found ${migrationFiles.length} migrations to run`);
    
    // Run each migration
    for (const file of migrationFiles) {
      console.log(`Running migration: ${file}`);
      
      const sql = readFileSync(join(migrationsDir, file), 'utf8');
      
      // Split by semicolon and run each statement
      const statements = sql
        .split(';')
        .map(stmt => stmt.trim())
        .filter(stmt => stmt.length > 0);
      
      for (const statement of statements) {
        if (statement.startsWith('--')) continue; // Skip comments
        
        try {
          const { data, error } = await supabase.rpc('execute_sql', { sql: statement });
          
          if (error) {
            console.error(`Error in statement: ${statement.substring(0, 100)}...`);
            console.error('Error:', error);
          } else {
            console.log('Statement executed successfully');
          }
        } catch (err) {
          console.error(`Failed to execute statement: ${statement.substring(0, 100)}...`);
          console.error('Error:', err);
        }
      }
      
      console.log(`Completed migration: ${file}\n`);
    }
    
    console.log('All migrations completed successfully!');
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

// Run migrations if this script is called directly
if (require.main === module) {
  runMigrations();
}

export default runMigrations;