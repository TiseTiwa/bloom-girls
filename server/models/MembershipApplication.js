const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  // Section 4 — Member Information
  preferredName: {
    type: String,
    required: [true, 'Please tell us what you would like to be called'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
  },
  phoneContact: {
    type: String,
    required: [true, 'Phone contact is required'],
    trim: true,
  },
  ageRange: {
    type: String,
    required: [true, 'Age range is required'],
    enum: ['13-15', '16-17', '18-24', '25-34', '35+'],
  },
  residesInLagos: {
    type: String,
    required: [true, 'Please let us know if you reside in Lagos'],
    enum: ['yes', 'no'],
  },
  areaOrNeighbourhood: {
    type: String,
    trim: true,
  },
  reasonToJoin: {
    type: String,
    required: [true, 'Please tell us why you would like to join'],
    maxlength: 1000,
  },
  interests: [{
    type: String,
    enum: [
      'Faith & Spiritual Growth',
      'Emotional Growth & Healing',
      'Friendship & Sisterhood',
      'Learning & Development',
      'Journaling & Reflection',
      'Mentorship',
      'Creative Activities',
      'Community Events',
    ],
  }],
  howDidYouHear: {
    type: String,
    trim: true,
  },

  // Section 5 — Talents, Skills & Volunteering
  volunteerInterest: {
    type: String,
    enum: [
      'Yes, I\'d love to volunteer!',
      'I\'d love to, but I\'d like to know more about the opportunities first.',
      'I\'m interested in learning a skill before volunteering.',
      'Not at the moment, but perhaps in the future.',
    ],
  },
  talentsOrSkills: {
    type: String,
    trim: true,
    maxlength: 1000,
  },
  volunteerAreas: [{
    type: String,
    enum: [
      'Creative & Graphics Design',
      'Writing & Content Creation',
      'Social Media & Communications',
      'Photography & Videography',
      'Media & Video Editing',
      'Worship & Music',
      'Event Planning & Coordination',
      'Technical & Website Support',
      'Teaching, Facilitation & Skill Sharing',
      'Welfare & Member Support',
      'Prayer & Spiritual Support',
      'Administration & Organisation',
      'I\'m open to wherever I\'m needed.',
      'Other',
    ],
  }],
  skillsToLearn: {
    type: String,
    trim: true,
    maxlength: 1000,
  },

  // Agreements
  agreedToGuidelines: {
    type: Boolean,
    required: [true, 'You must agree to the community guidelines'],
  },
  agreedToPrivacy: {
    type: Boolean,
    required: [true, 'You must agree to the privacy policy'],
  },

  // Admin fields
  status: {
    type: String,
    enum: [
      'pending',
      'under-review',
      'approved',
      'rejected',
      'more-info-required',
      'invitation-sent',
      'joined',
    ],
    default: 'pending',
  },
  adminNotes: {
    type: String,
    default: '',
  },
  reviewedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Admin',
  },
  reviewDate: Date,
  approvalDate: Date,
  invitationSentDate: Date,
  moreInfoRequest: {
    type: String,
    default: '',
  },

  // Legacy field — kept for backward compatibility with old applications
  fullName: {
    type: String,
    trim: true,
  },
  country: {
    type: String,
    trim: true,
  },
}, { timestamps: true });

applicationSchema.index({ status: 1 });
applicationSchema.index({ email: 1 });
applicationSchema.index({ createdAt: -1 });

module.exports = mongoose.model('MembershipApplication', applicationSchema);
