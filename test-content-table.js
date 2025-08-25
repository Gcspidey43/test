import { supabase } from './server/supabaseClient.js';

async function testContentTable() {
  try {
    console.log('Testing content table...');
    
    // Test if content table exists
    const { data, error } = await supabase
      .from('content')
      .select('count')
      .single();
    
    if (error) {
      console.log('Error accessing content table:', error.message);
      console.log('This is expected if the table does not exist yet');
    } else {
      console.log('Content table exists, record count:', data);
    }
  } catch (error) {
    console.error('Unexpected error:', error.message);
  }
}

testContentTable();