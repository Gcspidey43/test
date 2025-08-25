import express from 'express';

const app = express();
app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "StudyWise API is running" });
});

// Simple test endpoint
app.get("/api/test", (req, res) => {
  res.json({ message: "Test endpoint working" });
});

const port = 3001;
app.listen(port, () => {
  console.log(`Test server running on port ${port}`);
});