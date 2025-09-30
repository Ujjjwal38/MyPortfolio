import express from 'express';
import cors from 'cors';
import nodemailer from 'nodemailer';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(bodyParser.json());

// Contact Form Endpoint
app.post('/contact', async (req, res) => {
  const { name, email, subject, message } = req.body;

  // Validate fields
  if (!name || !email || !subject || !message) {
    return res.status(400).json({ success: false, error: 'All fields are required' });
  }

  try {
    // Nodemailer transporter using your Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,   // your Gmail
        pass: process.env.EMAIL_PASS,   // app password
      },
    });

    // Email options
    const mailOptions = { 
      from: process.env.EMAIL_USER,     // must be your email
      to: process.env.EMAIL_USER_Primary,       // you receive it
      replyTo: email,                   // visitor's email
      subject: `New message from ${name} - ${subject}`,
      text: `You have a new message from your portfolio contact form:

Name: ${name}
Email: ${email}
Subject: ${subject}
Message:
${message}
`,
    };

    // Send email
    await transporter.sendMail(mailOptions);

    res.status(200).json({ success: true, message: 'Message sent!' });
  } catch (error) {
    console.error('Error sending email:', error);
    res.status(500).json({ success: false, error: 'Server error' });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
