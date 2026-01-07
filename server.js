const express = require("express");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(express.static("public"));

let transporter;

async function createTransporter() {
  // If user provided a generic SMTP host, use it (supports providers other than Gmail)
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const port = process.env.SMTP_PORT ? parseInt(process.env.SMTP_PORT, 10) : 587;
    const secure = (process.env.SMTP_SECURE || 'false').toLowerCase() === 'true';
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
    });
    console.log(`Using SMTP host ${process.env.SMTP_HOST} as transporter`);
    return;
  }

  // If user provided only EMAIL_USER/EMAIL_PASS, assume Gmail service by default
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
    });
    console.log('Using Gmail transporter for', process.env.EMAIL_USER);
    return;
  }

  // Fallback to Ethereal for local testing when no credentials are provided
  const testAccount = await nodemailer.createTestAccount();
  transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false,
    auth: { user: testAccount.user, pass: testAccount.pass }
  });
  console.log('Using Ethereal test account:', testAccount.user);
}

/* EMAIL TEMPLATES */
function getTemplate(status, name, position) {
  if (status === "Selected") {
    return `
Dear ${name},

We are pleased to inform you that you have been selected for the position of ${position} at Aruvaa.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team
`;
  } else {
    return `
Dear ${name},

Thank you for applying for the position of ${position} at Aruvaa.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team
`;
  }
}

/* SEND EMAIL */
app.post("/send-email", async (req, res) => {
  const { name, email, position, status } = req.body;

  console.log('POST /send-email body:', JSON.stringify(req.body));

  if (!name || !email || !position || !status) {
    return res.status(400).json({ message: "All fields are required" });
  }

  if (!transporter) {
    console.error('Transporter not ready');
    return res.status(500).json({ message: 'Email transporter not initialized' });
  }

  const mailOptions = {
    from: process.env.EMAIL_USER || 'no-reply@example.com',
    to: email,
    subject: `Application Status - ${position}`,
    text: getTemplate(status, name, position)
  };

  console.log('Sending mail with options:', JSON.stringify({
    from: mailOptions.from,
    to: mailOptions.to,
    subject: mailOptions.subject,
    textPreview: mailOptions.text && mailOptions.text.substring(0, 200)
  }, null, 2));

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log('Mail sent, messageId=', info.messageId);

    // If using Ethereal, provide a preview URL to help test delivery
    const previewUrl = nodemailer.getTestMessageUrl(info);
    const response = { message: "Email sent successfully" };
    if (previewUrl) response.preview = previewUrl;

    if (previewUrl) console.log('Ethereal preview URL:', previewUrl);

    res.json(response);
  } catch (error) {
    console.error('Error sending mail:', error && error.stack ? error.stack : error);
    const response = { message: "Failed to send email", error: error.message || String(error) };
    if (process.env.NODE_ENV !== 'production') response.stack = error.stack;
    res.status(500).json(response);
  }
});

// Preview template server-side without sending
app.post('/preview', (req, res) => {
  const { name, position, status } = req.body;
  if (!name || !position || !status) {
    return res.status(400).json({ message: 'name, position and status are required' });
  }
  const text = getTemplate(status, name, position);
  res.json({ preview: text });
});

createTransporter()
  .then(() => {
    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch(err => {
    console.error('Failed to create transporter:', err);
    process.exit(1);
  });
