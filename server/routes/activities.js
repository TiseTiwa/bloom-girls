const express = require('express');
const router = express.Router();
const Activity = require('../models/Activity');

// GET /api/activities — public
router.get('/', async (req, res, next) => {
  try {
    const { category, featured } = req.query;
    const query = { status: 'published' };

    if (category) query.category = category;
    if (featured === 'true') query.featured = true;

    const activities = await Activity.find(query).sort({ date: -1, createdAt: -1 });

    res.json({ activities });
  } catch (error) {
    next(error);
  }
});

// GET /api/activities/:slug
router.get('/:slug', async (req, res, next) => {
  try {
    const activity = await Activity.findOne({
      slug: req.params.slug,
      status: 'published',
    });

    if (!activity) {
      return res.status(404).json({ error: 'Activity not found' });
    }

    res.json({ activity });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
