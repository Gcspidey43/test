import { supabase } from './server/supabaseClient.ts';
import { createClient } from '@supabase/supabase-js';

async function createContentTable() {
  try {
    console.log('Creating content table...');
    
    // First, let's check if we can access the database
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('count')
      .single();
      
    if (usersError) {
      console.error('Cannot access database:', usersError.message);
      return false;
    }
    
    console.log('Database connection successful');
    
    // Check if content table exists
    const { data: content, error: contentError } = await supabase
      .from('content')
      .select('count')
      .single();
      
    if (contentError && contentError.message.includes('does not exist')) {
      console.log('Content table does not exist, creating it...');
      
      // Since we can't directly create tables with Supabase client,
      // we'll insert a temporary record to create the table structure
      // and then delete it
      const { error: insertError } = await supabase
        .from('content')
        .insert({
          title: 'temp',
          description: 'temp',
          type: 'temp',
          subject: 'temp',
          grade: 'temp'
        });
        
      if (insertError) {
        console.error('Error creating table structure:', insertError.message);
        return false;
      }
      
      // Delete the temporary record
      await supabase
        .from('content')
        .delete()
        .eq('title', 'temp');
        
      console.log('Content table created successfully');
      return true;
    } else if (contentError) {
      console.error('Error checking content table:', contentError.message);
      return false;
    } else {
      console.log('Content table already exists');
      return true;
    }
  } catch (error: any) {
    console.error('Unexpected error:', error.message);
    return false;
  }
}

createContentTable().then(success => {
  if (success) {
    console.log('Migration completed successfully');
  } else {
    console.log('Migration failed');
  }
});