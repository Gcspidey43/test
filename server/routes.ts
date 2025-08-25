import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import authRoutes from "./routes/authRoutes";
import studentRoutes from "./routes/studentRoutes";
import studentPortalRoutes from "./routes/studentPortalRoutes";
import teacherRoutes from "./routes/teacherRoutes";
import parentRoutes from "./routes/parentRoutes";
import adminRoutes from "./routes/adminRoutes";
import adminExtendedRoutes from "./routes/adminExtendedRoutes";
import settingsRoutes from "./routes/settingsRoutes";
import contentRoutes from "./routes/contentRoutes";
import classRoutes from "./routes/classRoutes";
import announcementRoutes from "./routes/announcementRoutes";
import examRoutes from "./routes/examRoutes";

export async function registerRoutes(app: Express): Promise<Server> {
  // put application routes here
  // prefix all routes with /api

  // use storage to perform CRUD operations on the storage interface
  // e.g. storage.insertUser(user) or storage.getUserByUsername(username)

  // Health check endpoint
  app.get("/api/health", (req: Request, res: Response) => {
    res.json({ status: "OK", message: "StudyWise API is running" });
  });

  // Simple open test endpoint
  app.get("/api/open-test", (req: Request, res: Response) => {
    console.log("Open test endpoint hit");
    res.json({ message: "Open test endpoint working", timestamp: new Date().toISOString() });
  });

  // Register all routes
  // Note: Order matters! More specific routes should come before general ones
  console.log("Registering auth routes");
  app.use("/api/auth", authRoutes);
  console.log("Registering student routes");
  app.use("/api/student", studentRoutes);
  app.use("/api/student", studentPortalRoutes);
  console.log("Registering teacher routes");
  app.use("/api/teacher", teacherRoutes);
  console.log("Registering parent routes");
  app.use("/api/parent", parentRoutes);
  console.log("Registering admin routes");
  app.use("/api/admin", adminRoutes);
  console.log("Registering admin extended routes");
  app.use("/api/admin", adminExtendedRoutes);
  console.log("Registering other routes");
  app.use("/api/settings", settingsRoutes);
  app.use("/api/admin/content", contentRoutes);
  app.use("/api/announcements", announcementRoutes);
  app.use("/api/exams", examRoutes);
  // Keep classRoutes last to avoid conflicts with /api/admin/classes
  app.use("/api/classes", classRoutes);
  console.log("All routes registered");

  const httpServer = createServer(app);

  return httpServer;
}
