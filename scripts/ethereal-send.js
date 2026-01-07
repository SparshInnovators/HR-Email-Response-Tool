const nodemailer = require('nodemailer');

function getTemplate(status, name, position) {
  if (status === 'Selected') {
    return `Dear ${name},\n\nWe are pleased to inform you that you have been selected for the position of ${position}.\n\nPlease reply to this email to confirm your acceptance.\n\nBest regards,\nHR Team`;
  }
  return `Dear ${name},\n\nThank you for applying for the position of ${position}.\n\nWe regret to inform you that we have decided to move forward with other candidates.\n\nBest regards,\nHR Team`;
}

(async () => {
  try {
    const testAccount = await nodemailer.createTestAccount();
    const transporter = nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: { user: testAccount.user, pass: testAccount.pass }
    });

    const mailOptions = {
      from: 'no-reply@example.com',
      to: 'recipient@example.com',
      subject: 'Test Email - Ethereal',
      text: getTemplate('Selected', 'Test User', 'Developer')
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('Message sent, id=', info.messageId);
    console.log('Preview URL:', nodemailer.getTestMessageUrl(info));
  } catch (err) {
    console.error('Ethereal test failed:', err && err.stack ? err.stack : err);
    process.exit(1);
  }
})();
