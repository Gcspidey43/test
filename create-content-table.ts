import { supabase } from './server/supabaseClient.ts';

async function createContentTable() {
  try {
    console.log('Creating content table...');
    
    // Create the content table
    const { error } = await supabase.rpc('exec_sql', {
      sql: `
        CREATE TABLE IF NOT EXISTS content (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          title TEXT NOT NULL,
          description TEXT,
          type TEXT NOT NULL,
          category TEXT,
          subject TEXT NOT NULL,
          grade TEXT NOT NULL,
          chapter TEXT,
          class TEXT,
          teacher TEXT,
          file_path TEXT,
          youtube_url TEXT,
          access_level TEXT DEFAULT 'public',
          tags TEXT[],
          views INTEGER DEFAULT 0,
          downloads INTEGER DEFAULT 0,
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
        
        -- Create indexes for better performance
        CREATE INDEX IF NOT EXISTS idx_content_subject ON content(subject);
        CREATE INDEX IF NOT EXISTS idx_content_grade ON content(grade);
        CREATE INDEX IF NOT EXISTS idx_content_type ON content(type);
        CREATE INDEX IF NOT EXISTS idx_content_access ON content(access_level);
        CREATE INDEX IF NOT EXISTS idx_content_created_at ON content(created_at);
      `
    });
    
    if (error) {
      console.error('Error creating content table:', error.message);
      return false;
    }
    
    console.log('Content table created successfully');
    return true;
  } catch (error) {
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