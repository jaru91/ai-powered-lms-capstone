const express = require('express');
const Course = require('../models/Course');

const router = express.Router();

// GET /api/mongo-courses
router.get('/', async function (req, res) {
  try {
    const courses = await Course.find().sort({ createdAt: -1 });

    res.json({
      message: 'MongoDB courses retrieved successfully',
      data: courses,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve courses',
      error: error.message,
    });
  }
});

// POST /api/mongo-courses
router.post('/', async function (req, res) {
  try {
    const { title, category, level, description, tags } = req.body;

    if (!title || !category || !level || !description) {
      return res.status(400).json({
        message: 'title, category, level, and description are required',
      });
    }

    const newCourse = await Course.create({
      title,
      category,
      level,
      description,
      tags,
    });

    res.status(201).json({
      message: 'MongoDB course created successfully',
      data: newCourse,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create course',
      error: error.message,
    });
  }
});

// GET /api/mongo-courses/search?keyword=ai
router.get('/search', async function (req, res) {
  try {
    const keyword = req.query.keyword;

    if (!keyword) {
      return res.status(400).json({
        message:
          'Please provide a keyword. Example: /api/mongo-courses/search?keyword=ai',
      });
    }

    const courses = await Course.find({
      $or: [
        { title: { $regex: keyword, $options: 'i' } },
        { category: { $regex: keyword, $options: 'i' } },
        { description: { $regex: keyword, $options: 'i' } },
        { tags: { $regex: keyword, $options: 'i' } },
      ],
    });

    res.json({
      message: 'MongoDB course search completed successfully',
      keyword,
      data: courses,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to search courses',
      error: error.message,
    });
  }
});

// PUT /api/mongo-courses/:id
router.put('/:id', async function (req, res) {
  try {
    const updatedCourse = await Course.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );

    if (!updatedCourse) {
      return res.status(404).json({
        message: 'Course not found',
      });
    }

    res.json({
      message: 'MongoDB course updated successfully',
      data: updatedCourse,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update course',
      error: error.message,
    });
  }
});

// DELETE /api/mongo-courses/:id
router.delete('/:id', async function (req, res) {
  try {
    const deletedCourse = await Course.findByIdAndDelete(req.params.id);

    if (!deletedCourse) {
      return res.status(404).json({
        message: 'Course not found',
      });
    }

    res.json({
      message: 'MongoDB course deleted successfully',
      data: deletedCourse,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete course',
      error: error.message,
    });
  }
});

module.exports = router;
