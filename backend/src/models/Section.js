const mongoose = require('mongoose');

const sectionSchema = new mongoose.Schema({
  sectionCode: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String
  },
  capacity: {
    type: Number,
    default: 0
  },
  currentOccupancy: {
    type: Number,
    default: 0
  },
  level: {
    type: String,
    enum: ['ground', 'lower', 'middle', 'upper'],
    required: true
  },
  status: {
    type: String,
    enum: ['active', 'closed', 'evacuation'],
    default: 'active'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Section', sectionSchema);
