const express = require('express');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

// Email templates
const EMAIL_TEMPLATES = {
  selected: {
    subject: 'Congratulations! You have been selected',
    body: (candidateName, position) => `Dear ${candidateName},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team`
  },
  rejected: {
    subject: 'Thank you for your application',
    body: (candidateName, position) => `Dear ${candidateName},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team`
  }
};

// Check if email credentials are configured
const emailUser = process.env.EMAIL_USER;
const emailPassword = process.env.EMAIL_PASSWORD;

if (!emailUser || !emailPassword) {
  console.warn('⚠️  WARNING: Email credentials not configured!');
  console.warn('Please create a .env file with EMAIL_USER and EMAIL_PASSWORD');
  console.warn('See README.md for setup instructions');
}

// Create reusable transporter object using SMTP transport
// Only create transporter if credentials are provided
let transporter = null;

if (emailUser && emailPassword) {
  transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'smtp.gmail.com',
    port: parseInt(process.env.SMTP_PORT) || 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: emailUser,
      pass: emailPassword
    }
  });

  // Verify email configuration
  transporter.verify(function (error, success) {
    if (error) {
      console.log('❌ Email configuration error:', error.message);
      console.log('Please check your email settings in .env file');
    } else {
      console.log('✅ Email server is ready to send messages');
    }
  });
} else {
  console.log('ℹ️  Email sending is disabled until credentials are configured');
}

// Route to serve the main page
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Route to preview email
app.post('/api/preview', (req, res) => {
  try {
    const { status, candidateName, position } = req.body;

    // Validate inputs
    if (!status || !candidateName || !position) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    if (status !== 'selected' && status !== 'rejected') {
      return res.status(400).json({ error: 'Invalid status' });
    }

    const template = EMAIL_TEMPLATES[status];
    const emailBody = template.body(candidateName, position);

    res.json({
      subject: template.subject,
      body: emailBody
    });
  } catch (error) {
    console.error('Preview error:', error);
    res.status(500).json({ error: 'Error generating preview' });
  }
});

// Route to send email
app.post('/api/send', async (req, res) => {
  try {
    const { status, candidateName, candidateEmail, position } = req.body;

    // Validate inputs
    if (!status || !candidateName || !candidateEmail || !position) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(candidateEmail)) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    if (status !== 'selected' && status !== 'rejected') {
      return res.status(400).json({ error: 'Invalid status' });
    }

    // Check if transporter is configured
    if (!transporter) {
      return res.status(500).json({
        error: 'Email service is not configured',
        details: 'Please configure EMAIL_USER and EMAIL_PASSWORD in your .env file. See README.md for instructions.'
      });
    }

    const template = EMAIL_TEMPLATES[status];
    const emailBody = template.body(candidateName, position);

    // Send email
    const info = await transporter.sendMail({
      from: emailUser || 'noreply@example.com',
      to: candidateEmail,
      subject: template.subject,
      text: emailBody
    });

    console.log('Email sent:', info.messageId);

    res.json({
      success: true,
      message: 'Email sent successfully',
      messageId: info.messageId
    });
  } catch (error) {
    console.error('Send email error:', error);
    res.status(500).json({
      error: 'Failed to send email',
      details: error.message
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Make sure to configure email settings in .env file');
});

