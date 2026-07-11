const express = require('express');
const courses = require('../data/courses');

const router = express.Router();

// GET /api/courses
router.get('/', function (req, res) {
  res.json({
    message: 'Courses retrieved successfully',
    data: courses,
  });
});

// GET /api/courses/:id
router.get('/:id', function (req, res) {
  const courseId = parseInt(req.params.id);
  const course = courses.find(function (item) {
    return item.id === courseId;
  });

  if (!course) {
    return res.status(404).json({
      message: 'Course not found',
    });
  }

  res.json({
    message: 'Course retrieved successfully',
    data: course,
  });
});

module.exports = router;
