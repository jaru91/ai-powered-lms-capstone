const express = require('express');
const cors = require('cors');

const courseRoutes = require('./routes/courseRoutes');
const enrollmentRoutes = require('./routes/enrollmentRoutes');
const recommendationRoutes = require('./routes/recommendationRoutes');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get('/', function (req, res) {
  res.json({
    message: 'AI-Powered LMS Express API is running',
  });
});

// API routes
app.use('/api/courses', courseRoutes);
app.use('/api/enroll', enrollmentRoutes);
app.use('/api/recommend', recommendationRoutes);

// Start server
app.listen(PORT, function () {
  console.log(`Server is running on http://localhost:${PORT}`);
});
