import { supabase } from '../server/supabaseClient';

async function testClassesTable() {
  try {
    console.log('Testing classes table...');
    
    // Try to query the classes table
    const { data, error } = await supabase
      .from('classes')
      .select('*')
      .limit(5);
    
    if (error) {
      console.error('Error querying classes table:', error);
      return;
    }
    
    console.log('Classes table data:', data);
    
    // Check table structure
    const { data: tableInfo, error: tableError } = await supabase
      .from('information_schema.columns')
      .select('*')
      .eq('table_name', 'classes');
    
    if (tableError) {
      console.error('Error getting table info:', tableError);
      return;
    }
    
    console.log('Classes table structure:');
    tableInfo?.forEach(column => {
      console.log(`- ${column.column_name} (${column.data_type})`);
    });
  } catch (error) {
    console.error('Test error:', error);
  }
}

testClassesTable();