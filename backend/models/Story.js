const mongoose = require('mongoose');

const StorySchema = new mongoose.Schema({
  genre: {
    type: String,
    required: true,
    trim: true
  },
  style: {
    type: String,
    required: true,
    trim: true
  },
  characters: {
    type: String,
    trim: true,
    default: ''
  },
  length: {
    type: String,
    required: true,
    enum: ['Short', 'Medium', 'Long'],
    default: 'Medium'
  },
  prompt: {
    type: String,
    required: true,
    trim: true
  },
  storyText: {
    type: String,
    required: true
  },
  title: {
    type: String,
    trim: true,
    default: 'Untitled Story'
  },

//   auth - not added now
  userId: {
    type: String,
    default: 'anonymous'
  },
  wordCount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Calculate word count
StorySchema.pre('save', function(next) {
  if (this.storyText) {
    this.wordCount = this.storyText.split(/\s+/).filter(word => word.length > 0).length;
  }
  next();
});

module.exports = mongoose.model('Story', StorySchema);