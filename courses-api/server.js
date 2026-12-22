require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const Course = require('./Course');

const app = express();
app.use(express.json());

// Return a simple message for invalid MongoDB IDs instead of a database error.
function isValidId(id) {
  return mongoose.isValidObjectId(id);
}

// Put search before /:id so the word "search" is not treated as an ID.
app.get('/courses/search', async (req, res) => {
  const name = req.query.name;
  if (!name) return res.status(400).json({ error: 'Add a name query, for example ?name=math' });

  try {
    const courses = await Course.find({ name: { $regex: name, $options: 'i' } });
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: 'Could not search courses' });
  }
});

// Return every course in the Courses collection.
app.get('/courses', async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: 'Could not get courses' });
  }
});

// Return one course, or a 404 if that ID is not in the collection.
app.get('/courses/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid course ID' });
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: 'Could not get course' });
  }
});

// Create a course from the JSON object sent in the request body.
app.post('/courses', async (req, res) => {
  try {
    const course = await Course.create(req.body);
    res.status(201).json(course);
  } catch (error) {
    res.status(400).json({ error: 'Send name, instructor-name, and description' });
  }
});

// Replace a course's fields with the values in the JSON request body.
app.put('/courses/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid course ID' });
  try {
    const course = await Course.findById(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    // Assign every required field, so PUT replaces the course values.
    course.name = req.body.name;
    course['instructor-name'] = req.body['instructor-name'];
    course.description = req.body.description;
    await course.save();
    res.json(course);
  } catch (error) {
    res.status(400).json({ error: 'Could not update course. Check the required fields.' });
  }
});

// Delete the course with this ID.
app.delete('/courses/:id', async (req, res) => {
  if (!isValidId(req.params.id)) return res.status(400).json({ error: 'Invalid course ID' });
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json({ message: 'Course deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Could not delete course' });
  }
});

// Start only when this file is run directly, so app can be checked separately.
if (require.main === module) {
  const port = process.env.PORT || 3000;
  mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/CoursesDB')
    .then(() => console.log('Connected to MongoDB'))
    .catch((error) => console.error('MongoDB connection failed:', error.message));

  app.listen(port, () => console.log(`Server is running on port ${port}`));
}

module.exports = app;
