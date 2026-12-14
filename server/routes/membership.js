const express = require('express');
const router = express.Router();
const MembershipApplication = require('../models/MembershipApplication');
const { sendEmail, templates } = require('../services/emailService');

// POST /api/membership/apply
router.post('/apply', async (req, res, next) => {
  try {
    const {
      // New fields from brief
      preferredName,
      phoneContact,
      residesInLagos,
      areaOrNeighbourhood,
      volunteerInterest,
      talentsOrSkills,
      volunteerAreas,
      skillsToLearn,
      // Core fields
      email,
      ageRange,
      reasonToJoin,
      interests,
      howDidYouHear,
      agreedToGuidelines,
      agreedToPrivacy,
      // Legacy fields (backward compat)
      fullName,
      country,
    } = req.body;

    // Check for existing application
    const existing = await MembershipApplication.findOne({
      email,
      status: { $nin: ['rejected'] },
    });

    if (existing) {
      return res.status(400).json({
        error: 'An application with this email address already exists.',
      });
    }

    const application = await MembershipApplication.create({
      preferredName,
      phoneContact,
      residesInLagos,
      areaOrNeighbourhood,
      volunteerInterest,
      talentsOrSkills,
      volunteerAreas,
      skillsToLearn,
      email,
      ageRange,
      reasonToJoin,
      interests,
      howDidYouHear,
      agreedToGuidelines,
      agreedToPrivacy,
      fullName,
      country,
    });

    // Send confirmation email — use preferredName, fall back to fullName
    const displayName = preferredName || fullName || 'Bloom Girl';
    try {
      const emailData = templates.registrationReceived(displayName);
      await sendEmail({ to: email, ...emailData });
    } catch (emailError) {
      console.error('Failed to send confirmation email:', emailError.message);
    }

    res.status(201).json({
      message: 'Your application has been received.',
      applicationId: application._id,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
