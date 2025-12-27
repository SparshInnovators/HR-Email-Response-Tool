# Simple HR Email Response Tool

A simple web application that helps HR send email responses to job candidates. The application allows users to input candidate details, select their status (Selected/Rejected), and send appropriate email responses using predefined templates.

## Features

- **Simple Form Interface**: Easy-to-use form with radio buttons for status selection and input fields for candidate information
- **Email Templates**: Predefined templates for selection and rejection emails
- **Email Preview**: Preview email content before sending
- **Email Sending**: Send emails directly from the application using SMTP
- **Form Validation**: Client-side validation for all required fields
- **Responsive Design**: Clean, professional, and mobile-responsive interface
- **Error Handling**: Proper error handling and user feedback

## Technical Stack

- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js with Express
- **Email**: Nodemailer for SMTP email sending
- **Environment**: dotenv for configuration management

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm (Node Package Manager)

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <repository-url>
cd HR-Email-Response-Tool
```

### 2. Install Dependencies

```bash
npm install
```

This will install the following packages:
- `express` - Web framework for Node.js
- `nodemailer` - Email sending library
- `dotenv` - Environment variable management

### 3. Configure Email Settings

Create a `.env` file in the root directory of the project:

```env
# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# Server Configuration
PORT=3000
```

### Email Configuration Guide

#### For Gmail:

1. **Enable 2-Factor Authentication** on your Google Account
2. **Generate an App Password**:
   - Go to [Google Account Settings](https://myaccount.google.com/)
   - Navigate to Security → 2-Step Verification → App Passwords
   - Generate a new app password for "Mail"
   - Use this 16-character password in your `.env` file (not your regular Gmail password)

3. **Update `.env` file**:
   ```env
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   EMAIL_USER=your-email@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   ```

#### For Other Email Providers:

**Outlook/Hotmail:**
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
EMAIL_USER=your-email@outlook.com
EMAIL_PASSWORD=your-password
```

**Yahoo Mail:**
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
EMAIL_USER=your-email@yahoo.com
EMAIL_PASSWORD=your-app-password
```

**Custom SMTP Server:**
```env
SMTP_HOST=your-smtp-server.com
SMTP_PORT=587
EMAIL_USER=your-email@domain.com
EMAIL_PASSWORD=your-password
```

### 4. Run the Application

**For Development (with auto-reload):**

```bash
npm install
npm run dev
```

**For Production:**

```bash
npm start
```

The application will be available at `http://localhost:3000`

> **Note:** The `dev` script uses nodemon, which automatically restarts the server when you make changes to your code. This is recommended for development.

## How to Use

1. **Open the Application**: Navigate to `http://localhost:3000` in your web browser

2. **Fill in Candidate Information**:
   - Select the candidate status (Selected or Rejected)
   - Enter the candidate's full name
   - Enter the candidate's email address
   - Enter the position they applied for

3. **Preview Email** (Optional):
   - Click the "Preview Email" button to see the email content before sending
   - Review the email template with the candidate's information filled in

4. **Send Email**:
   - Click the "Send Email" button to send the email
   - Confirm the action when prompted
   - Wait for the success message

5. **Success/Error Messages**: 
   - Green message indicates successful email sending
   - Red message indicates an error (check email configuration)

## Email Templates

### Selection Template

```
Dear [Candidate Name],

We are pleased to inform you that you have been selected for the position of [Position].

Please reply to this email to confirm your acceptance.

Best regards,
HR Team
```

### Rejection Template

```
Dear [Candidate Name],

Thank you for applying for the position of [Position].

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team
```

Templates can be customized in `server.js` in the `EMAIL_TEMPLATES` object.

## Project Structure

```
HR-Email-Response-Tool/
│
├── public/
│   ├── index.html      # Main HTML file
│   ├── styles.css      # CSS styles
│   └── script.js       # Frontend JavaScript
│
├── server.js           # Backend server (Express + Nodemailer)
├── package.json        # Node.js dependencies
├── .env                # Environment variables (create this)
├── .gitignore          # Git ignore file
└── README.md           # This file
```

## Troubleshooting

### Email Not Sending

1. **Check Email Configuration**:
   - Verify your `.env` file has correct SMTP settings
   - For Gmail, ensure you're using an App Password, not your regular password
   - Check that 2FA is enabled on your email account

2. **Check SMTP Settings**:
   - Verify SMTP_HOST and SMTP_PORT are correct for your email provider
   - Ensure your email provider allows SMTP connections

3. **Check Network/Firewall**:
   - Ensure port 587 (or your configured port) is not blocked
   - Check if your network/firewall allows SMTP connections

4. **Check Server Logs**:
   - Look at the console output when starting the server
   - Check for error messages when sending emails

### Common Errors

- **"Email configuration error"**: Check your `.env` file and SMTP settings
- **"Failed to send email"**: Verify email credentials and SMTP configuration
- **"Invalid email format"**: Ensure candidate email address is properly formatted

## Development

### Running in Development Mode

For development with auto-reload on file changes, use:

```bash
npm run dev
```

This uses nodemon which automatically restarts the server when you modify files.

For production, use:

```bash
npm start
```

### Customizing Templates

Edit the `EMAIL_TEMPLATES` object in `server.js`:

```javascript
const EMAIL_TEMPLATES = {
  selected: {
    subject: 'Your Custom Subject',
    body: (candidateName, position) => `Your custom template...`
  },
  rejected: {
    subject: 'Your Custom Subject',
    body: (candidateName, position) => `Your custom template...`
  }
};
```

## Security Notes

- **Never commit your `.env` file** to version control
- **Use App Passwords** instead of regular passwords for email accounts
- **Keep your credentials secure** and don't share them
- The `.env` file is already included in `.gitignore`

## License

ISC

## Author

Built as a simple HR tool for candidate communication.

---

**Note**: This is a simple tool for demonstration purposes. For production use, consider adding:
- Authentication/Authorization
- Email logging/database storage
- Rate limiting
- Additional security measures
- Better error handling and logging
