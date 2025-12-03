import express from "express";
import cors from "cors";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Email templates
const selectionTemplate = (name, position) => `
Dear ${name},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team
`;

const rejectionTemplate = (name, position) => `
Dear ${name},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team
`;

// API Endpoint
app.post("/send-email", async (req, res) => {
  const { name, email, position, status } = req.body;

  if (!name || !email || !position || !status) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }

  const subject =
    status === "selected"
      ? `Congratulations, ${name}!`
      : `Regarding your application for ${position}`;

  const body =
    status === "selected"
      ? selectionTemplate(name, position)
      : rejectionTemplate(name, position);

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"HR Team" <${process.env.EMAIL_USER}>`,
      to: email,
      subject,
      text: body
    });

    res.json({ success: true, message: "Email sent successfully" });
  } catch (err) {
    console.error("Error sending email:", err);
    res.status(500).json({ success: false, message: "Failed to send email" });
  }
});

// Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
