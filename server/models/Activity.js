const mongoose = require('mongoose');
const slugify = require('slugify');

const activitySchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  description: {
    type: String,
    required: [true, 'Description is required'],
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Faith Conversations',
      'Bible Study',
      'Honest Conversations',
      'Friendship & Sisterhood',
      'Learning Sessions',
      'Personal Development',
      'Workshops',
      'Journaling',
      'Community Gatherings',
      'Creative Activities',
      'Healing & Reflection',
      'Mentorship',
      'Social Activities',
      'Events',
    ],
  },
  image: {
    type: String,
    default: '',
  },
  date: Date,
  location: {
    type: String,
    default: '',
  },
  format: {
    type: String,
    enum: ['in-person', 'online', 'hybrid'],
    default: 'in-person',
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft',
  },
  registrationUrl: {
    type: String,
    default: '',
  },
  featured: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

activitySchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  next();
});

activitySchema.index({ status: 1, date: -1 });

module.exports = mongoose.model('Activity', activitySchema);
