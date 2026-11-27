const mongoose = require('mongoose');

const settingsSchema = new mongoose.Schema({
  hero: {
    headline: { type: String, default: 'Somewhere, you can finally breathe.' },
    subtext: {
      type: String,
      default: 'Some stories remain untold, some wounds unattended to, and some words unspoken simply because the heart hasn\'t found the right home.\n\nBloom Girls is that home. A safe space to be seen, heard, loved, grow and bloom—one season at a time.',
    },
    ctaPrimary: { type: String, default: 'Find Your Place Here' },
    ctaSecondary: { type: String, default: 'Discover Bloom Girls' },
    backgroundImage: { type: String, default: '' },
  },
  images: {
    logo: { type: String, default: '' },
    aboutHero: { type: String, default: '' },
    communityHero: { type: String, default: '' },
    ogImage: { type: String, default: '' },
  },
  brand: {
    tagline: { type: String, default: 'You can breathe here.' },
    purpose: {
      type: String,
      default: 'To create a safe, welcoming and intentional environment where girls can grow spiritually, emotionally, socially and intellectually through faith, friendship, honest conversations, learning, healing and meaningful relationships.',
    },
    vision: {
      type: String,
      default: '[Your vision statement here — editable by admin]',
    },
    description: {
      type: String,
      default: 'Bloom Girls is a home for the weak, the strong, the empty, the hopeful, the healing and the becoming. It is a place where girls can be seen, heard, loved and grow.',
    },
  },
  welcomeLetter: {
    title: { type: String, default: 'Welcome to Bloom Girls' },
    body: {
      type: String,
      default: `Welcome to Bloom Girls. 🌹

You can breathe here.

Bloom Girls is a home for all. A place to bloom in the process. It is a safe space for girls to break out of their shells, a community where girls can become who they are meant to be.

We are glad you found your way here.`,
    },
  },
  contact: {
    email: { type: String, default: '' },
    phone: { type: String, default: '' },
  },
  social: {
    instagram: { type: String, default: '' },
    twitter: { type: String, default: '' },
    facebook: { type: String, default: '' },
    tiktok: { type: String, default: '' },
    youtube: { type: String, default: '' },
  },
  communityGuidelines: {
    type: String,
    default: `# Community Guidelines

Bloom Girls is a safe space built on mutual respect, trust and love. By joining our community, you agree to:

1. **Treat everyone with kindness and respect.** We come from different backgrounds and experiences. Honour that diversity.

2. **Keep conversations safe.** What is shared in our community stays in our community. Respect everyone's privacy.

3. **Be supportive, not judgmental.** We are all growing. Encourage each other without comparison or criticism.

4. **Respect boundaries.** Not everyone is ready to share everything. Give people the grace to open up in their own time.

5. **No bullying, harassment or hate speech.** This is a zero-tolerance space for any form of discrimination, bullying or abusive behaviour.

6. **Protect the community.** Do not share private community links, conversations or personal information of other members outside the group.

7. **Engage authentically.** Be yourself. You don't need to perform or pretend here.

8. **Safeguarding.** If you become aware of any safeguarding concern, please report it to the community leaders. We take the safety of all members seriously.

*Bloom Girls is not a substitute for professional medical, mental health, crisis or counselling services. If you or someone you know needs professional help, please seek appropriate support.*`,
  },
  privacyPolicy: {
    type: String,
    default: `# Privacy Policy

Bloom Girls is committed to protecting your privacy and personal information.

## Information We Collect
We collect only the information necessary to manage your membership and provide a safe community experience, including your name, email address, age range and interests.

## How We Use Your Information
Your information is used solely to manage your membership, communicate with you about community activities and ensure the safety of our community.

## Data Protection
We take reasonable measures to protect your personal information. We do not sell, trade or share your personal data with third parties.

## Your Rights
You may request access to, correction of, or deletion of your personal information at any time by contacting us.

## Contact
If you have questions about this privacy policy, please contact us through the website.

*This policy may be updated from time to time. We will notify members of any significant changes.*`,
  },
  membership: {
    invitationMessage: {
      type: String,
      default: 'Welcome to Bloom Girls! We are so glad to have you. Here are your joining instructions.',
    },
  },
  seo: {
    siteTitle: { type: String, default: 'Bloom Girls | You Can Breathe Here' },
    siteDescription: {
      type: String,
      default: 'Bloom Girls is a welcoming community where girls grow spiritually, emotionally, socially and intellectually through faith, friendship, honest conversations, learning and meaningful relationships.',
    },
  },
}, { timestamps: true });

module.exports = mongoose.model('WebsiteSettings', settingsSchema);
