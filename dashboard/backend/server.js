// Import packages
const express = require('express');
const cors = require('cors');

// Create express app
const app = express();
const PORT = process.env.PORT || 5000;  // Use environment port for deployment

// Use cors
app.use(cors());

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Backend is working!' });
});

// Sensor data route
app.get('/api/sensors', (req, res) => {
  // Generate random sensor values
  const sensors = {
    temperature: Number((70 + Math.random() * 15).toFixed(1)),
    pressure: Number((95 + Math.random() * 25).toFixed(1)),
    flow: Number((25 + Math.random() * 15).toFixed(1))
  };
  
  res.json(sensors);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});