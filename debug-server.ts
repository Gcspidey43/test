import express, { type Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import { registerRoutes } from "./server/routes";
import { supabase } from "./server/supabaseClient";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Simple logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// Health check endpoint
app.get("/api/health", (req: Request, res: Response) => {
  console.log('Health endpoint called');
  res.json({ status: "OK", message: "StudyWise API is running" });
});

// Error handling middleware
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal Server Error";

  console.error('Unhandled error:', err);
  res.status(status).json({ message });
});

async function startServer() {
  try {
    console.log('Starting server...');
    
    // Test Supabase connection
    try {
      console.log('Testing Supabase connection...');
      const { data, error } = await supabase.from('users').select('count').single();
      if (error) {
        console.log('Supabase connection error:', error.message);
      } else {
        console.log('Supabase connected successfully, users count:', data);
      }
    } catch (error: any) {
      console.log('Supabase connection failed:', error.message);
    }
    
    // Register routes
    console.log('Registering routes...');
    const server = await registerRoutes(app);
    console.log('Routes registered successfully');
    
    // Start server
    const port = parseInt(process.env.PORT || '5000', 10);
    console.log(`Starting server on port ${port}...`);
    
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true,
    }, () => {
      console.log(`Server running on port ${port}`);
    });
    
  } catch (error: any) {
    console.error('Server startup error:', error.message);
    console.error('Error stack:', error.stack);
  }
}

startServer();