import { createClient } from '@supabase/supabase-js'

// Supabase URL and API Key from environment variables
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://tqkahnamyzssdidbzvwq.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxa2FobmFteXpzc2RpZGJ6dndxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5Nzc3MTMsImV4cCI6MjA3MTU1MzcxM30.kGiWwbdw2iQ1AT_b4gKKuA9r0cRGRwZJxrPcK1ARDNE'

// Validate environment variables
if (!supabaseUrl) {
  throw new Error('Missing VITE_SUPABASE_URL environment variable')
}

if (!supabaseAnonKey) {
  throw new Error('Missing VITE_SUPABASE_ANON_KEY environment variable')
}

// Create Supabase client
export const supabase = createClient(supabaseUrl, supabaseAnonKey)