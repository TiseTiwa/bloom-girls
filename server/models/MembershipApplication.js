const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: [true, 'Full name is required'],
    trim: true,
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    lowercase: true,
    trim: true,
  },
  ageRange: {
    type: String,
    required: [true, 'Age range is required'],
    enum: ['13-15', '16-17', '18-24', '25-34', '35+'],
  },
  country: {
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
  agreedToGuidelines: {
    type: Boolean,
    required: [true, 'You must agree to the community guidelines'],
  },
  agreedToPrivacy: {
    type: Boolean,
    required: [true, 'You must agree to the privacy policy'],
  },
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
}, { timestamps: true });

applicationSchema.index({ status: 1 });
applicationSchema.index({ email: 1 });
applicationSchema.index({ createdAt: -1 });

module.exports = mongoose.model('MembershipApplication', applicationSchema);
