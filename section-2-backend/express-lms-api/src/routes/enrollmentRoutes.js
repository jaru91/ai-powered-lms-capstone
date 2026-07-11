const express = require('express');
const courses = require('../data/courses');

const router = express.Router();

const enrollments = [];

// POST /api/enroll
router.post('/', function (req, res) {
  const { userId, studentName, courseId } = req.body;

  if (!userId || !studentName || !courseId) {
    return res.status(400).json({
      message: 'userId, studentName, and courseId are required',
    });
  }

  const selectedCourse = courses.find(function (course) {
    return course.id === Number(courseId);
  });

  if (!selectedCourse) {
    return res.status(404).json({
      message: 'Course not found',
    });
  }

  const newEnrollment = {
    id: enrollments.length + 1,
    userId: Number(userId),
    studentName,
    courseId: Number(courseId),
    courseTitle: selectedCourse.title,
    enrolledAt: new Date().toISOString(),
  };

  enrollments.push(newEnrollment);

  res.status(201).json({
    message: 'Enrollment created successfully',
    data: newEnrollment,
  });
});

// GET /api/enroll/user/:id/courses
router.get('/user/:id/courses', function (req, res) {
  const userId = Number(req.params.id);

  const userEnrollments = enrollments.filter(function (enrollment) {
    return enrollment.userId === userId;
  });

  res.json({
    message: 'User enrollments retrieved successfully',
    data: userEnrollments,
  });
});

module.exports = router;
