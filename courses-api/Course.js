const mongoose = require('mongoose');

// The quoted key keeps the field name exactly as the assignment requires.
const courseSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  'instructor-name': { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true }
});

module.exports = mongoose.model('Course', courseSchema, 'Courses');
