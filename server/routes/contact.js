const express = require('express');
const router = express.Router();
const ContactSubmission = require('../models/ContactSubmission');

// POST /api/contact
router.post('/', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required.' });
    }

    const submission = await ContactSubmission.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      message: 'Your message has been received. We will get back to you soon.',
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
