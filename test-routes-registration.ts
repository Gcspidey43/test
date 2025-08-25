import { registerRoutes } from './server/routes.ts';
import express from 'express';

async function testRoutes() {
  try {
    console.log('Testing routes registration...');
    const app = express();
    const server = await registerRoutes(app);
    console.log('Routes registered successfully');
    server.close();
  } catch (error: any) {
    console.error('Error registering routes:', error.message);
  }
}

testRoutes();