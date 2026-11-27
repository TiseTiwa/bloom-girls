const mongoose = require('mongoose');
const slugify = require('slugify');

const articleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  slug: {
    type: String,
    unique: true,
  },
  excerpt: {
    type: String,
    required: [true, 'Excerpt is required'],
    maxlength: 300,
  },
  body: {
    type: String,
    required: [true, 'Article body is required'],
  },
  featuredImage: {
    type: String,
    default: '',
  },
  category: {
    type: String,
    required: [true, 'Category is required'],
    enum: [
      'Faith',
      'Growth',
      'Healing',
      'Friendship',
      'Becoming',
      'Self-discovery',
      'Encouragement',
      'Reflections',
    ],
  },
  author: {
    type: String,
    default: 'Bloom Girls',
  },
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft',
  },
  publishedAt: Date,
  readingTime: {
    type: Number,
    default: 0,
  },
  seo: {
    metaTitle: String,
    metaDescription: String,
  },
}, { timestamps: true });

articleSchema.pre('save', function (next) {
  if (this.isModified('title')) {
    this.slug = slugify(this.title, { lower: true, strict: true });
  }
  if (this.isModified('body')) {
    const wordCount = this.body.split(/\s+/).length;
    this.readingTime = Math.ceil(wordCount / 200);
  }
  next();
});

// slug index already created by unique: true on the field
articleSchema.index({ status: 1, publishedAt: -1 });
articleSchema.index({ category: 1 });

module.exports = mongoose.model('Article', articleSchema);
