const express = require('express');
const router = express.Router();
const Article = require('../models/Article');

// GET /api/journal — public published articles
router.get('/', async (req, res, next) => {
  try {
    const { category, page = 1, limit = 9 } = req.query;
    const query = { status: 'published' };

    if (category) query.category = category;

    const articles = await Article.find(query)
      .select('title slug excerpt featuredImage category author publishedAt readingTime')
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Article.countDocuments(query);

    res.json({
      articles,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/journal/categories
router.get('/categories', async (req, res) => {
  res.json({
    categories: [
      'Faith', 'Growth', 'Healing', 'Friendship',
      'Becoming', 'Self-discovery', 'Encouragement', 'Reflections',
    ],
  });
});

// GET /api/journal/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    const article = await Article.findOne({
      slug: req.params.slug,
      status: 'published',
    });

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    // Get related articles
    const related = await Article.find({
      category: article.category,
      _id: { $ne: article._id },
      status: 'published',
    })
      .select('title slug excerpt featuredImage category readingTime')
      .limit(3)
      .sort({ publishedAt: -1 });

    res.json({ article, related });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
