import express from 'express';
import dotenv from 'dotenv';
import { registerRoutes } from './server/routes.ts';
import { serveStatic } from './server/vite.ts';
import { supabase } from './server/supabaseClient.ts';
import { createServer } from 'http';

// Load environment variables
dotenv.config();

async function finalTest() {
  try {
    console.log('Final server test...');
    
    const app = express();
    app.use(express.json());
    app.use(express.urlencoded({ extended: false }));
    
    // Test Supabase connection
    console.log('Testing Supabase connection...');
    const { data: users, error: usersError } = await supabase
      .from('users')
      .select('count')
      .single();
      
    if (usersError) {
      console.log('Supabase users error:', usersError.message);
    } else {
      console.log('Supabase users count:', users);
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
      console.log('Content table count:', content);
    }
    
    // Register routes
    console.log('Registering routes...');
    const server = await registerRoutes(app);
    console.log('Routes registered successfully');
    
    // Setup static files
    console.log('Setting up static files...');
    serveStatic(app);
    console.log('Static files setup completed');
    
    console.log('Final test completed successfully');
    server.close();
    
  } catch (error: any) {
    console.error('Final test error:', error.message);
    console.error('Error stack:', error.stack);
  }
}

finalTest();