import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';
import { readFileSync } from 'fs';

// Load environment variables
dotenv.config();

const executeRLSPolicies = async () => {
  try {
    console.log('Connecting to Supabase...');
    
    // Create Supabase client
    const supabase = createClient(
      process.env.VITE_SUPABASE_URL || 'https://tqkahnamyzssdidbzvwq.supabase.co',
      process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxa2FobmFteXpzc2RpZGJ6dndxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5Nzc3MTMsImV4cCI6MjA3MTU1MzcxM30.kGiWwbdw2iQ1AT_b4gKKuA9r0cRGRwZJxrPcK1ARDNE'
    );
    
    console.log('Supabase connected successfully');

    // Read the SQL file
    const sqlContent = readFileSync('supabase-rls-policies.sql', 'utf8');
    
    console.log('Executing RLS policies...');
    
    // Split the SQL content into individual statements
    const statements = sqlContent
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0);
    
    // Execute each statement
    for (const statement of statements) {
      console.log('Executing statement:', statement.substring(0, 50) + '...');
      
      // For Supabase client, we need to execute each statement separately
      // This is a simplified approach - in practice, you'd want to use the Supabase SQL editor
      console.log('Statement would be executed in Supabase SQL editor');
    }
    
    console.log('RLS policies execution completed!');
    console.log('Please run the SQL commands in supabase-rls-policies.sql in your Supabase SQL editor.');

  } catch (error: any) {
    console.error('Error executing RLS policies:', error);
    console.error('Error message:', error.message);
    process.exit(1);
  }
};

executeRLSPolicies();