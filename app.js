const express = require('express');
const app = express();
const path = require("path");
const nodemailer = require("nodemailer");
require("dotenv").config();


app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

app.post('/mail', async (req, res) => {
    try {
        const { email, name, post, status } = req.body;

        if (!email || !name || !post || !status) {
            return res.redirect('/?error=missing');
        }

        let body = "";

        if (status === 'selected') {
            body = `
Dear ${name},

We are pleased to inform you that you have been selected for the position of ${post}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team
            `;
        } else {
            body = `
Dear ${name},

Thank you for applying for the position of ${post}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team
            `;
        }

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
            subject: `Application Status for ${post}`,
            text: body
        });

   
        res.redirect('/?success=1');

    } catch (error) {
        console.error(error);
   
        res.redirect('/?error=sendfail');
    }
});


app.listen(8000, () => {
    console.log("App is listening on port 8000");
});
