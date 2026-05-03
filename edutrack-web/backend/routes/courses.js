const express = require('express');
const auth = require('../middleware/authMiddleware');
const Course = require('../models/Course');

const router = express.Router();

// @route   GET /api/courses
// @desc    Get all courses for user
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const courses = await Course.find({ userId: req.user.id });
    res.json(courses);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/courses
// @desc    Create a course
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { title, description, endDate, skills } = req.body;
    const course = new Course({
      title,
      description,
      endDate,
      skills,
      userId: req.user.id
    });
    await course.save();
    res.json(course);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/courses/:id
// @desc    Update a course
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    let course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    course = await Course.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(course);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE /api/courses/:id
// @desc    Delete a course
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    let course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ message: 'Course not found' });
    if (course.userId.toString() !== req.user.id) return res.status(401).json({ message: 'Not authorized' });

    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: 'Course deleted' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;