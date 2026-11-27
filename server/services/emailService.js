const nodemailer = require('nodemailer');

const createTransporter = () => {
  if (!process.env.EMAIL_HOST || !process.env.EMAIL_USER) {
    console.warn('Email not configured. Emails will be logged to console.');
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST,
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: parseInt(process.env.EMAIL_PORT) === 465,
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const brandStyles = `
  <style>
    body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #F8F4EF; margin: 0; padding: 0; }
    .email-container { max-width: 600px; margin: 0 auto; background-color: #FFFCF9; border-radius: 12px; overflow: hidden; }
    .email-header { background: linear-gradient(135deg, #D9B6BD, #C9BEDB); padding: 40px 30px; text-align: center; }
    .email-header h1 { color: #5C4658; font-size: 24px; margin: 0; font-weight: 300; letter-spacing: 1px; }
    .email-header p { color: #79645B; font-size: 14px; margin-top: 8px; font-style: italic; }
    .email-body { padding: 40px 30px; color: #5C4658; line-height: 1.8; font-size: 15px; }
    .email-body h2 { color: #876A73; font-size: 20px; font-weight: 400; }
    .email-footer { background-color: #F5E9E3; padding: 24px 30px; text-align: center; color: #9A8177; font-size: 13px; }
    .btn { display: inline-block; padding: 14px 32px; background-color: #D9B6BD; color: #5C4658; text-decoration: none; border-radius: 8px; font-size: 14px; letter-spacing: 0.5px; margin-top: 16px; }
  </style>
`;

const emailWrapper = (content) => `
<!DOCTYPE html>
<html>
<head>${brandStyles}</head>
<body>
  <div style="padding: 20px;">
    <div class="email-container">
      <div class="email-header">
        <h1>Bloom Girls 🌹</h1>
        <p>You can breathe here.</p>
      </div>
      <div class="email-body">
        ${content}
      </div>
      <div class="email-footer">
        <p>May you always find room to grow, rest and begin again.</p>
        <p>Bloom Girls 🌹</p>
      </div>
    </div>
  </div>
</body>
</html>
`;

const sendEmail = async ({ to, subject, html }) => {
  const transporter = createTransporter();

  if (!transporter) {
    console.log('\n--- Email (not sent — email not configured) ---');
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log('--- End Email ---\n');
    return { success: true, preview: true };
  }

  const info = await transporter.sendMail({
    from: process.env.EMAIL_FROM || '"Bloom Girls" <noreply@bloomgirls.com>',
    to,
    subject,
    html: emailWrapper(html),
  });

  return { success: true, messageId: info.messageId };
};

const templates = {
  registrationReceived: (name) => ({
    subject: 'We received your Bloom Girls application 🌷',
    html: `
      <h2>Dear ${name},</h2>
      <p>Thank you for taking the first step towards Bloom Girls.</p>
      <p>Your registration has been received and will be reviewed by our team.</p>
      <p>We are glad you found us.</p>
      <br />
      <p><em>You can breathe here.</em></p>
      <br />
      <p>With love,<br />Bloom Girls 🌹</p>
    `,
  }),

  applicationApproved: (name, invitationMessage, whatsappLink) => ({
    subject: 'You have a place at Bloom Girls 🌹',
    html: `
      <h2>Dear ${name},</h2>
      <p>Your application has been reviewed, and we are delighted to welcome you to Bloom Girls.</p>
      <p>We are excited for the friendships, growth, conversations and beautiful moments ahead.</p>
      <br />
      <p>${invitationMessage || 'Your joining instructions are below.'}</p>
      ${whatsappLink ? `<p><a href="${whatsappLink}" class="btn">Join Our Community</a></p>` : ''}
      <br />
      <p>With love,<br />Bloom Girls 🌹</p>
    `,
  }),

  moreInfoRequired: (name, message) => ({
    subject: 'A quick note from Bloom Girls 🌸',
    html: `
      <h2>Dear ${name},</h2>
      <p>Thank you for your interest in Bloom Girls. We are reviewing your application and would love a little more information from you.</p>
      <br />
      <p>${message}</p>
      <br />
      <p>Please reply to this email with the requested information.</p>
      <p>We appreciate your patience and look forward to getting to know you better.</p>
      <br />
      <p>With warmth,<br />Bloom Girls 🌹</p>
    `,
  }),

  applicationRejected: (name) => ({
    subject: 'An update on your Bloom Girls application',
    html: `
      <h2>Dear ${name},</h2>
      <p>Thank you for your interest in joining Bloom Girls. We truly appreciate you taking the time to apply.</p>
      <p>After careful review, we are unable to offer a place in the community at this time.</p>
      <p>This does not reflect your worth or value. We encourage you to continue growing, exploring and finding spaces that feel like home.</p>
      <br />
      <p>Wishing you all the best,<br />Bloom Girls 🌹</p>
    `,
  }),
};

module.exports = { sendEmail, templates };
