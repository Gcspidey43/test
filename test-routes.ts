import express from 'express';
import contentRoutes from './server/routes/contentRoutes.ts';

const app = express();
app.use(express.json());

// Register content routes
app.use('/api/content', contentRoutes);

// Test endpoint
app.get('/test', (req, res) => {
  res.json({ message: 'Test endpoint working' });
});

console.log('Content routes imported successfully');