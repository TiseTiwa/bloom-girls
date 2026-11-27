const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });
const mongoose = require('mongoose');
const Admin = require('../models/Admin');
const WebsiteSettings = require('../models/WebsiteSettings');

const seed = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Create default admin
    const existingAdmin = await Admin.findOne({ email: process.env.ADMIN_EMAIL });
    if (!existingAdmin) {
      await Admin.create({
        name: process.env.ADMIN_NAME || 'Admin',
        email: process.env.ADMIN_EMAIL || 'admin@bloomgirls.com',
        password: process.env.ADMIN_PASSWORD || 'changeme123',
        role: 'super-admin',
      });
      console.log('Admin account created');
    } else {
      console.log('Admin account already exists');
    }

    // Create default settings
    const existingSettings = await WebsiteSettings.findOne();
    if (!existingSettings) {
      await WebsiteSettings.create({});
      console.log('Default website settings created');
    } else {
      console.log('Website settings already exist');
    }

    console.log('\nSeed complete!');
    console.log(`Admin email: ${process.env.ADMIN_EMAIL}`);
    console.log('Admin password: [as set in .env]\n');

    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error);
    process.exit(1);
  }
};

seed();
