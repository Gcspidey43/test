import express from 'express';
import { registerRoutes } from './server/routes.ts';
import { serveStatic } from './server/vite.ts';
import { createServer } from 'http';

async function testFullServer() {
  try {
    console.log('Testing full server startup...');
    const app = express();
    
    // Add basic middleware
    app.use(express.json());
    app.use(express.urlencoded({ extended: false }));
    
    // Add health endpoint
    app.get('/api/health', (req, res) => {
      res.json({ status: 'OK', message: 'Server is running' });
    });
    
    // Register routes
    console.log('Registering routes...');
    const server = await registerRoutes(app);
    console.log('Routes registered successfully');
    
    // Setup static files
    console.log('Setting up static files...');
    serveStatic(app);
    console.log('Static files setup completed');
    
    console.log('Full server startup test completed successfully');
    server.close(); // Close the server immediately
    
  } catch (error: any) {
    console.error('Full server startup error:', error.message);
    console.error('Error stack:', error.stack);
  }
}

testFullServer();