const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
require('dotenv').config(); // Load environment variables

const app = express();

// Define allowed origins
const allowedOrigins = ['http://localhost:5173', 'http://localhost:5174'];

// Enable CORS before routes
app.use(cors({
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// Connect to MongoDB
connectDB(); // Call the connectDB function

// Middleware to handle JSON requests
app.use(express.json());

// Routes
const eventRoutes = require('./eventroutes'); // This imports event routes
app.use('/api/events', eventRoutes);

// Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
