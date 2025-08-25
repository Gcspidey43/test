import express, { type Request, Response, NextFunction } from "express";
import dotenv from "dotenv";
import { registerRoutes } from "./server/routes";
import { serveStatic } from "./server/vite";
import { supabase } from "./server/supabaseClient";

// Load environment variables
dotenv.config();

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Simple logging middleware
app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  
  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      console.log(`${req.method} ${path} ${res.statusCode} in ${duration}ms`);
    }
  });

  next();
});

// Health check endpoint
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "OK", message: "StudyWise API is running" });
});

(async () => {
  try {
    // Test Supabase connection
    console.log('Starting server...');
    console.log('Testing Supabase connection...');
    const { data, error } = await supabase.from('users').select('count').single();
    if (error) {
      console.log('Supabase connection error:', error.message);
    } else {
      console.log('Supabase connected successfully');
    }
    
    const server = await registerRoutes(app);

    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";

      console.error('Unhandled error:', err);
      res.status(status).json({ message });
    });

    // Setup static files
    serveStatic(app);

    // Start server
    const port = parseInt(process.env.PORT || '5000', 10);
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
})();