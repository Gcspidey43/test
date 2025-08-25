import express from 'express';
import { setupVite } from './server/vite.ts';
import { createServer } from 'http';

async function testVite() {
  try {
    console.log('Testing Vite setup...');
    const app = express();
    const server = createServer(app);
    
    console.log('Calling setupVite...');
    await setupVite(app, server);
    console.log('Vite setup completed successfully');
    
    server.close();
  } catch (error: any) {
    console.error('Vite setup error:', error.message);
    console.error('Error stack:', error.stack);
  }
}

testVite();