// Test if we can import and register routes without errors
import express from 'express';
import { registerRoutes } from './server/routes.ts';

async function testServerStartup() {
  try {
    console.log('Testing server startup...');
    const app = express();
    app.use(express.json());
    
    // Test health endpoint
    app.get("/api/health", (req, res) => {
      res.json({ status: "OK", message: "StudyWise API is running" });
    });
    
    const server = await registerRoutes(app);
    console.log('Routes registered successfully');
    
    // Test if server is listening
    console.log('Server object:', typeof server);
    
    // Close server if it's running
    if (server && typeof server.close === 'function') {
      server.close();
      console.log('Server closed successfully');
    }
    
    console.log('Server startup test completed successfully');
  } catch (error: any) {
    console.error('Server startup error:', error.message);
    console.error('Error stack:', error.stack);
  }
}

testServerStartup();