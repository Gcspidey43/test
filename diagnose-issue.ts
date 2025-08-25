import { supabase } from './server/supabaseClient.ts';

async function diagnoseIssue() {
  console.log('Diagnosing Supabase connection...');
  
  try {
    // Test basic connection
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('count')
      .single();
      
    if (usersError) {
      console.log('Users table error:', usersError.message);
    } else {
      console.log('Users table working, count:', users);
    }
    
    // Test content table
    console.log('Testing content table...');
    const { data: content, error: contentError } = await supabase
      .from('content')
      .select('count')
      .single();
      
    if (contentError) {
      console.log('Content table error:', contentError.message);
    } else {
      console.log('Content table working, count:', content);
    }
    
  } catch (error: any) {
    console.error('Unexpected error:', error.message);
  }
}

diagnoseIssue();