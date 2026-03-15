// Import 
const express = require('express');
const cors = require('cors');

// Create the express app
const app = express();
const PORT = 5000;

// Use cors 
app.use(cors());

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.use(cors());

// Test route (keep this)
app.get('/', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// NEW: Sensor data route
app.get('/api/sensors', (req, res) => {
  // Generate random sensor values
  const sensors = {
    temperature: Number((70 + Math.random() * 15).toFixed(1)),
    pressure: Number((95 + Math.random() * 25).toFixed(1)),
    flow: Number((25 + Math.random() * 15).toFixed(1))
  };
  
  res.json(sensors);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});