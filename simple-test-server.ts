import express from 'express';
import contentRoutes from './server/routes/contentRoutes.ts';

const app = express();
app.use(express.json());

// Test endpoint
app.get('/test', (req, res) => {
  res.json({ message: 'Test endpoint working' });
});

// Register content routes
app.use('/api/content', contentRoutes);

console.log('Routes registered successfully');

// Start server
const port = 3000;
app.listen(port, () => {
  console.log(`Test server running on port ${port}`);
});