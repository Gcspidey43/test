// Simple test to understand Express route matching
const express = require('express');

// Create two routers
const router1 = express.Router();
const router2 = express.Router();

// Add routes to router1
router1.get('/test', (req, res) => {
  res.send('Response from router1');
});

// Add routes to router2 (including one that router1 doesn't have)
router2.get('/test', (req, res) => {
  res.send('Response from router2');
});
router2.get('/classes', (req, res) => {
  res.send('Response from router2 classes');
});

// Create app
const app = express();

// Register routers in order
app.use('/api/admin', router1);
app.use('/api/admin', router2);

// Test route matching
console.log('Router registration order:');
console.log('1. router1 with /test');
console.log('2. router2 with /test and /classes');
console.log('');
console.log('For request to /api/admin/test:');
console.log('- router1 will handle it (first match)');
console.log('');
console.log('For request to /api/admin/classes:');
console.log('- router1 has no /classes route, so it calls next()');
console.log('- router2 has /classes route, so it handles the request');