require("dotenv").config();

const express = require("express");
const nodemailer = require("nodemailer");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "10kb" }));
app.use(express.static(path.join(__dirname, "public")));

// Create predefined email templates.
function createEmail(candidateName, position, status) {
  if (status === "Selected") {
    return {
      subject: `Selection Update - ${position}`,
      text: `Dear ${candidateName},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team`
    };
  }

  return {
    subject: `Application Update - ${position}`,
    text: `Dear ${candidateName},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team`
  };
}

// Send candidate email.
app.post("/api/send-email", async (req, res) => {
  const {
    candidateName,
    candidateEmail,
    position,
    status
  } = req.body || {};

  const name =
    typeof candidateName === "string"
      ? candidateName.trim()
      : "";

  const email =
    typeof candidateEmail === "string"
      ? candidateEmail.trim()
      : "";

  const jobPosition =
    typeof position === "string"
      ? position.trim()
      : "";

  // Validate required fields.
  if (!name || !email || !jobPosition || !status) {
    return res.status(400).json({
      message: "Please provide all candidate details."
    });
  }

  // Validate field lengths and prevent header injection.
  if (
    name.length > 100 ||
    email.length > 254 ||
    jobPosition.length > 100 ||
    /[\r\n]/.test(name + email + jobPosition)
  ) {
    return res.status(400).json({
      message: "One or more fields contain invalid input."
    });
  }

  // Validate email format.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    return res.status(400).json({
      message: "Please enter a valid candidate email address."
    });
  }

  // Allow only supported statuses.
  if (!["Selected", "Rejected"].includes(status)) {
    return res.status(400).json({
      message: "Status must be Selected or Rejected."
    });
  }

  const {
    SMTP_HOST,
    SMTP_USER,
    SMTP_PASS,
    SMTP_FROM_EMAIL
  } = process.env;

  // Check SMTP configuration.
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    return res.status(503).json({
      message:
        "Email is not configured. Check your SMTP credentials in the .env file."
    });
  }

  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpSecure = process.env.SMTP_SECURE === "true";

  if (
    !Number.isInteger(smtpPort) ||
    smtpPort < 1 ||
    smtpPort > 65535 ||
    (smtpSecure && smtpPort !== 465) ||
    (!smtpSecure && smtpPort === 465)
  ) {
    return res.status(500).json({
      message: "Invalid SMTP port or security configuration."
    });
  }

  const senderEmail = SMTP_FROM_EMAIL || SMTP_USER;

  try {
    const transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port: smtpPort,
      secure: smtpSecure,
      auth: {
        user: SMTP_USER,
        pass: SMTP_PASS
      }
    });

    const template = createEmail(name, jobPosition, status);

    await transporter.sendMail({
      from: {
        name: process.env.HR_FROM_NAME || "HR Team",
        address: senderEmail
      },
      to: email,
      subject: template.subject,
      text: template.text
    });

    return res.json({
      message: `Email sent successfully to ${email}.`
    });
  } catch (error) {
    // Never return SMTP credentials or internal errors to the browser.
    console.error("Email sending failed:", error.message);

    return res.status(502).json({
      message:
        "Email could not be sent. Check your SMTP credentials, verified sender and provider settings."
    });
  }
});

// Handle unknown API routes.
app.use("/api", (req, res) => {
  res.status(404).json({
    message: "API endpoint not found."
  });
});

// Start server.
app.listen(PORT, () => {
  console.log(
    `HR Email Response Tool running at http://localhost:${PORT}`
  );
});
                        