const express = require('express');
const router = express.Router();
const { protect, superAdminOnly } = require('../middleware/auth');
const MembershipApplication = require('../models/MembershipApplication');
const Article = require('../models/Article');
const Activity = require('../models/Activity');
const ContactSubmission = require('../models/ContactSubmission');
const WebsiteSettings = require('../models/WebsiteSettings');
const Admin = require('../models/Admin');
const { sendEmail, templates } = require('../services/emailService');

// All admin routes require authentication
router.use(protect);

// =====================
// DASHBOARD OVERVIEW
// =====================
router.get('/overview', async (req, res, next) => {
  try {
    const [
      totalApplications,
      pendingApplications,
      approvedApplications,
      rejectedApplications,
      newContacts,
      publishedArticles,
      publishedActivities,
    ] = await Promise.all([
      MembershipApplication.countDocuments(),
      MembershipApplication.countDocuments({ status: { $in: ['pending', 'under-review'] } }),
      MembershipApplication.countDocuments({ status: { $in: ['approved', 'invitation-sent', 'joined'] } }),
      MembershipApplication.countDocuments({ status: 'rejected' }),
      ContactSubmission.countDocuments({ status: 'new' }),
      Article.countDocuments({ status: 'published' }),
      Activity.countDocuments({ status: 'published' }),
    ]);

    const recentApplications = await MembershipApplication.find()
      .sort({ createdAt: -1 })
      .limit(5)
      .select('fullName email status createdAt');

    res.json({
      stats: {
        totalApplications,
        pendingApplications,
        approvedApplications,
        rejectedApplications,
        newContacts,
        publishedArticles,
        publishedActivities,
      },
      recentApplications,
    });
  } catch (error) {
    next(error);
  }
});

// =====================
// MEMBERSHIP MANAGEMENT
// =====================
router.get('/applications', async (req, res, next) => {
  try {
    const { status, search, page = 1, limit = 20 } = req.query;
    const query = {};

    if (status) query.status = status;
    if (search) {
      query.$or = [
        { fullName: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
      ];
    }

    const applications = await MembershipApplication.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit))
      .populate('reviewedBy', 'name');

    const total = await MembershipApplication.countDocuments(query);

    res.json({
      applications,
      pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) },
    });
  } catch (error) {
    next(error);
  }
});

router.get('/applications/:id', async (req, res, next) => {
  try {
    const application = await MembershipApplication.findById(req.params.id)
      .populate('reviewedBy', 'name');
    if (!application) return res.status(404).json({ error: 'Application not found' });
    res.json({ application });
  } catch (error) {
    next(error);
  }
});

router.patch('/applications/:id', async (req, res, next) => {
  try {
    const { adminNotes } = req.body;
    const application = await MembershipApplication.findByIdAndUpdate(
      req.params.id,
      { adminNotes, reviewedBy: req.admin._id, reviewDate: new Date() },
      { new: true }
    );
    if (!application) return res.status(404).json({ error: 'Application not found' });
    res.json({ application });
  } catch (error) {
    next(error);
  }
});

router.post('/applications/:id/approve', async (req, res, next) => {
  try {
    const application = await MembershipApplication.findById(req.params.id);
    if (!application) return res.status(404).json({ error: 'Application not found' });

    application.status = 'approved';
    application.reviewedBy = req.admin._id;
    application.reviewDate = new Date();
    application.approvalDate = new Date();
    await application.save();

    // Send approval email
    try {
      const settings = await WebsiteSettings.findOne();
      const emailData = templates.applicationApproved(
        application.fullName,
        settings?.membership?.invitationMessage,
        process.env.WHATSAPP_COMMUNITY_LINK
      );
      await sendEmail({ to: application.email, ...emailData });
      application.status = 'invitation-sent';
      application.invitationSentDate = new Date();
      await application.save();
    } catch (emailError) {
      console.error('Failed to send approval email:', emailError.message);
    }

    res.json({ application, message: 'Application approved successfully' });
  } catch (error) {
    next(error);
  }
});

router.post('/applications/:id/reject', async (req, res, next) => {
  try {
    const application = await MembershipApplication.findById(req.params.id);
    if (!application) return res.status(404).json({ error: 'Application not found' });

    application.status = 'rejected';
    application.reviewedBy = req.admin._id;
    application.reviewDate = new Date();
    if (req.body.adminNotes) application.adminNotes = req.body.adminNotes;
    await application.save();

    try {
      const emailData = templates.applicationRejected(application.fullName);
      await sendEmail({ to: application.email, ...emailData });
    } catch (emailError) {
      console.error('Failed to send rejection email:', emailError.message);
    }

    res.json({ application, message: 'Application rejected' });
  } catch (error) {
    next(error);
  }
});

router.post('/applications/:id/request-information', async (req, res, next) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ error: 'Message is required' });

    const application = await MembershipApplication.findById(req.params.id);
    if (!application) return res.status(404).json({ error: 'Application not found' });

    application.status = 'more-info-required';
    application.moreInfoRequest = message;
    application.reviewedBy = req.admin._id;
    application.reviewDate = new Date();
    await application.save();

    try {
      const emailData = templates.moreInfoRequired(application.fullName, message);
      await sendEmail({ to: application.email, ...emailData });
    } catch (emailError) {
      console.error('Failed to send info request email:', emailError.message);
    }

    res.json({ application, message: 'Information request sent' });
  } catch (error) {
    next(error);
  }
});

router.post('/applications/:id/send-invitation', async (req, res, next) => {
  try {
    const application = await MembershipApplication.findById(req.params.id);
    if (!application) return res.status(404).json({ error: 'Application not found' });

    const settings = await WebsiteSettings.findOne();
    const emailData = templates.applicationApproved(
      application.fullName,
      settings?.membership?.invitationMessage,
      process.env.WHATSAPP_COMMUNITY_LINK
    );
    await sendEmail({ to: application.email, ...emailData });

    application.status = 'invitation-sent';
    application.invitationSentDate = new Date();
    await application.save();

    res.json({ application, message: 'Invitation sent successfully' });
  } catch (error) {
    next(error);
  }
});

// =====================
// ARTICLES (JOURNAL)
// =====================
router.get('/articles', async (req, res, next) => {
  try {
    const { status, category, page = 1, limit = 20 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (category) query.category = category;

    const articles = await Article.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Article.countDocuments(query);
    res.json({ articles, pagination: { page: parseInt(page), limit: parseInt(limit), total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    next(error);
  }
});

router.post('/articles', async (req, res, next) => {
  try {
    const article = await Article.create(req.body);
    if (article.status === 'published' && !article.publishedAt) {
      article.publishedAt = new Date();
      await article.save();
    }
    res.status(201).json({ article });
  } catch (error) {
    next(error);
  }
});

router.get('/articles/:id', async (req, res, next) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json({ article });
  } catch (error) {
    next(error);
  }
});

router.put('/articles/:id', async (req, res, next) => {
  try {
    if (req.body.status === 'published') {
      req.body.publishedAt = req.body.publishedAt || new Date();
    }
    const article = await Article.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json({ article });
  } catch (error) {
    next(error);
  }
});

router.delete('/articles/:id', async (req, res, next) => {
  try {
    const article = await Article.findByIdAndDelete(req.params.id);
    if (!article) return res.status(404).json({ error: 'Article not found' });
    res.json({ message: 'Article deleted' });
  } catch (error) {
    next(error);
  }
});

// =====================
// ACTIVITIES
// =====================
router.get('/activities', async (req, res, next) => {
  try {
    const activities = await Activity.find().sort({ createdAt: -1 });
    res.json({ activities });
  } catch (error) {
    next(error);
  }
});

router.post('/activities', async (req, res, next) => {
  try {
    const activity = await Activity.create(req.body);
    res.status(201).json({ activity });
  } catch (error) {
    next(error);
  }
});

router.put('/activities/:id', async (req, res, next) => {
  try {
    const activity = await Activity.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!activity) return res.status(404).json({ error: 'Activity not found' });
    res.json({ activity });
  } catch (error) {
    next(error);
  }
});

router.delete('/activities/:id', async (req, res, next) => {
  try {
    const activity = await Activity.findByIdAndDelete(req.params.id);
    if (!activity) return res.status(404).json({ error: 'Activity not found' });
    res.json({ message: 'Activity deleted' });
  } catch (error) {
    next(error);
  }
});

// =====================
// CONTACT SUBMISSIONS
// =====================
router.get('/contacts', async (req, res, next) => {
  try {
    const { status } = req.query;
    const query = {};
    if (status) query.status = status;

    const contacts = await ContactSubmission.find(query).sort({ createdAt: -1 });
    res.json({ contacts });
  } catch (error) {
    next(error);
  }
});

router.patch('/contacts/:id', async (req, res, next) => {
  try {
    const contact = await ContactSubmission.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    if (!contact) return res.status(404).json({ error: 'Contact not found' });
    res.json({ contact });
  } catch (error) {
    next(error);
  }
});

// =====================
// WEBSITE SETTINGS
// =====================
router.get('/settings', async (req, res, next) => {
  try {
    let settings = await WebsiteSettings.findOne();
    if (!settings) settings = await WebsiteSettings.create({});
    res.json({ settings });
  } catch (error) {
    next(error);
  }
});

router.put('/settings', async (req, res, next) => {
  try {
    let settings = await WebsiteSettings.findOne();
    if (!settings) {
      settings = await WebsiteSettings.create(req.body);
    } else {
      Object.assign(settings, req.body);
      await settings.save();
    }
    res.json({ settings, message: 'Settings updated successfully' });
  } catch (error) {
    next(error);
  }
});

// =====================
// ADMIN MANAGEMENT
// =====================
router.get('/admins', superAdminOnly, async (req, res, next) => {
  try {
    const admins = await Admin.find().select('-password');
    res.json({ admins });
  } catch (error) {
    next(error);
  }
});

router.post('/admins', superAdminOnly, async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const admin = await Admin.create({ name, email, password, role });
    res.status(201).json({
      admin: { id: admin._id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
