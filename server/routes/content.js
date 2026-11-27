const express = require('express');
const router = express.Router();
const WebsiteSettings = require('../models/WebsiteSettings');

// Helper to get or create settings
const getSettings = async () => {
  let settings = await WebsiteSettings.findOne();
  if (!settings) {
    settings = await WebsiteSettings.create({});
  }
  return settings;
};

// GET /api/content/home
router.get('/home', async (req, res, next) => {
  try {
    const settings = await getSettings();
    res.json({
      hero: settings.hero,
      brand: settings.brand,
      seo: settings.seo,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/content/about
router.get('/about', async (req, res, next) => {
  try {
    const settings = await getSettings();
    res.json({
      brand: settings.brand,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/content/welcome-letter
router.get('/welcome-letter', async (req, res, next) => {
  try {
    const settings = await getSettings();
    res.json({
      welcomeLetter: settings.welcomeLetter,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/content/guidelines
router.get('/guidelines', async (req, res, next) => {
  try {
    const settings = await getSettings();
    res.json({
      communityGuidelines: settings.communityGuidelines,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/content/privacy
router.get('/privacy', async (req, res, next) => {
  try {
    const settings = await getSettings();
    res.json({
      privacyPolicy: settings.privacyPolicy,
    });
  } catch (error) {
    next(error);
  }
});

// GET /api/content/footer
router.get('/footer', async (req, res, next) => {
  try {
    const settings = await getSettings();
    res.json({
      brand: settings.brand,
      social: settings.social,
      contact: settings.contact,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
