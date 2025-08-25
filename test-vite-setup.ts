import express from 'express';
import { setupVite, serveStatic } from './server/vite.ts';
import { createServer } from 'http';

async function testViteSetup() {
  try {
    console.log('Testing Vite setup...');
    const app = express();
    const server = createServer(app);
    
    // Test serveStatic function
    console.log('Testing serveStatic...');
    serveStatic(app);
    console.log('serveStatic completed successfully');
    
    console.log('Vite setup test completed successfully');
  } catch (error: any) {
    console.error('Vite setup error:', error.message);
  }
}

testViteSetup();