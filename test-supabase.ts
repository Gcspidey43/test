import { supabase } from './server/supabaseClient.ts';

async function testSupabaseConnection() {
  try {
    console.log('Testing Supabase connection...');
    
    // Test connection by querying users table
    const { data, error } = await supabase
      .from('users')
      .select('count')
      .single();
    
    if (error) {
      console.error('Supabase connection error:', error.message);
      return false;
    }
    
    console.log('Supabase connected successfully');
    console.log('Users count:', data);
    return true;
  } catch (error: any) {
    console.error('Unexpected error:', error.message);
    return false;
  }
}

testSupabaseConnection().then(success => {
  if (success) {
    console.log('Connection test completed successfully');
  } else {
    console.log('Connection test failed');
  }
});