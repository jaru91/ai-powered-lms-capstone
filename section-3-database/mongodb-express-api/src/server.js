require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const courseRoutes = require('./routes/courseRoutes');

const app = express();
const PORT = process.env.PORT || 6000;

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', function (req, res) {
  res.json({
    message: 'MongoDB Express API for AI-Powered LMS is running',
  });
});

// Routes
app.use('/api/mongo-courses', courseRoutes);

// Start server
app.listen(PORT, function () {
  console.log(`MongoDB API server running on http://localhost:${PORT}`);
});
