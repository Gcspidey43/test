#!/usr/bin/env node

import { readdirSync, readFileSync } from 'fs';
import { join } from 'path';

async function listMigrations() {
  try {
    console.log('StudyWise Supabase Migrations');
    console.log('============================\n');
    
    // Get all migration files
    const migrationsDir = join(process.cwd(), 'supabase', 'migrations');
    const migrationFiles = readdirSync(migrationsDir)
      .filter(file => file.endsWith('.sql'))
      .sort();
    
    console.log(`Found ${migrationFiles.length} migrations:\n`);
    
    // List each migration
    for (const file of migrationFiles) {
      console.log(`📁 ${file}`);
      
      // Read the first few lines to get the description
      const content = readFileSync(join(migrationsDir, file), 'utf8');
      const lines = content.split('\n');
      const descriptionLine = lines.find(line => line.includes('Description:'));
      
      if (descriptionLine) {
        const description = descriptionLine.replace('-- Description:', '').trim();
        console.log(`   📝 ${description}`);
      }
      
      console.log('');
    }
    
    console.log('To run these migrations:');
    console.log('1. Go to your Supabase dashboard at https://app.supabase.com');
    console.log('2. Select your project');
    console.log('3. Open the SQL Editor');
    console.log('4. Copy and paste each migration file contents');
    console.log('5. Run the SQL statements\n');
    
    console.log('For detailed instructions, see supabase/README.md');
    
  } catch (error) {
    console.error('Error listing migrations:', error);
    process.exit(1);
  }
}

listMigrations();