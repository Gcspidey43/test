import { supabase } from './server/supabaseClient.ts';

async function createContentTableStructure() {
  try {
    console.log('Creating content table structure...');
    
    // Check if content table exists
    const { data: checkData, error: checkError } = await supabase
      .from('content')
      .select('id')
      .limit(1);
    
    if (checkError && checkError.message.includes('does not exist')) {
      console.log('Content table does not exist, creating structure...');
      
      // Create table structure by inserting a temporary record
      const { data, error } = await supabase
        .from('content')
        .insert({
          title: 'temp_record',
          description: 'Temporary record to create table structure',
          type: 'document',
          subject: 'Sample',
          grade: 'Sample'
        })
        .select();
        
      if (error) {
        console.error('Error creating table structure:', error.message);
        return false;
      }
      
      console.log('Table structure created with temporary record:', data[0].id);
      
      // Delete the temporary record
      const { error: deleteError } = await supabase
        .from('content')
        .delete()
        .eq('id', data[0].id);
        
      if (deleteError) {
        console.error('Error deleting temporary record:', deleteError.message);
      } else {
        console.log('Temporary record deleted successfully');
      }
      
      console.log('Content table structure created successfully');
      return true;
    } else if (checkError) {
      console.error('Error checking table:', checkError.message);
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

createContentTableStructure().then(success => {
  if (success) {
    console.log('Table structure creation completed successfully');
  } else {
    console.log('Table structure creation failed');
  }
});