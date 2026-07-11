const express = require('express');
const courses = require('../data/courses');

const router = express.Router();

// GET /api/recommend?interest=ai
router.get('/', function (req, res) {
  const interest = req.query.interest;

  if (!interest) {
    return res.status(400).json({
      message:
        'Please provide an interest query. Example: /api/recommend?interest=ai',
    });
  }

  const searchTerm = interest.toLowerCase();

  const recommendedCourses = courses.filter(function (course) {
    const titleMatch = course.title.toLowerCase().includes(searchTerm);
    const categoryMatch = course.category.toLowerCase().includes(searchTerm);
    const descriptionMatch = course.description
      .toLowerCase()
      .includes(searchTerm);

    const keywordMatch = course.keywords.some(function (keyword) {
      return keyword.toLowerCase().includes(searchTerm);
    });

    return titleMatch || categoryMatch || descriptionMatch || keywordMatch;
  });

  res.json({
    message: 'Recommended courses retrieved successfully',
    searchTerm: interest,
    data: recommendedCourses,
  });
});

module.exports = router;
