import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

// Load environment variables
dotenv.config();

const manuallyCreateAdminProfile = async () => {
  try {
    console.log('Connecting to Supabase...');
    
    // Create Supabase client with anon key
    const supabase = createClient(
      process.env.VITE_SUPABASE_URL || 'https://tqkahnamyzssdidbzvwq.supabase.co',
      process.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxa2FobmFteXpzc2RpZGJ6dndxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU5Nzc3MTMsImV4cCI6MjA3MTU1MzcxM30.kGiWwbdw2iQ1AT_b4gKKuA9r0cRGRwZJxrPcK1ARDNE'
    );
    
    console.log('Supabase connected successfully');

    // First, let's sign in to get the user ID
    console.log('Signing in to get user ID...');
    const { data: signInData, error: signInError } = await supabase.auth.signInWithPassword({
      email: 'spideysir@studywise.pk',
      password: 'GcSpidey43!'
    });
    
    if (signInError) {
      console.error('Error signing in:', signInError);
      // Try to get current user without signing in
      const { data: { user }, error: getUserError } = await supabase.auth.getUser();
      if (getUserError || !user) {
        console.error('Cannot get user:', getUserError);
        return;
      }
      console.log('Got user without signing in:', user.id);
    } else {
      console.log('Signed in successfully');
    }
    
    // Get the current user
    const { data: { user }, error: getUserError } = await supabase.auth.getUser();
    if (getUserError || !user) {
      console.error('Cannot get user:', getUserError);
      return;
    }
    
    const userId = user.id;
    console.log('User ID:', userId);

    // Create user profile in users table with admin role
    console.log('Creating user profile with admin role...');
    const { data: userData, error: userError } = await supabase
      .from('users')
      .insert({
        id: userId,
        name: 'Admin User',
        email: 'spideysir@studywise.pk',
        role: 'admin'
      });

    if (userError) {
      console.error('Error creating user profile:', userError);
      // If it's a duplicate key error, try updating instead
      if (userError.code === '23505') {
        console.log('User profile already exists, updating role to admin...');
        const { data: updateData, error: updateError } = await supabase
          .from('users')
          .update({ role: 'admin' })
          .eq('id', userId);
          
        if (updateError) {
          console.error('Error updating user profile:', updateError);
          return;
        }
        console.log('User profile updated successfully');
      } else {
        return;
      }
    } else {
      console.log('User profile created successfully');
    }

    // Create admin profile
    console.log('Creating admin profile...');
    const { data: adminData, error: adminError } = await supabase
      .from('admins')
      .insert({
        user_id: userId,
        privileges: ['manage_users', 'manage_roles', 'view_reports']
      });

    if (adminError) {
      console.error('Error creating admin profile:', adminError);
      // If it's a duplicate key error, that's fine
      if (adminError.code === '23505') {
        console.log('Admin profile already exists');
      } else {
        return;
      }
    } else {
      console.log('Admin profile created successfully');
    }

    console.log('\nAdmin profile creation completed!');
    console.log('Email: spideysir@studywise.pk');
    console.log('User ID:', userId);
    console.log('Role: admin');

  } catch (error: any) {
    console.error('Error:', error);
    console.error('Error message:', error.message);
  }
};

manuallyCreateAdminProfile();