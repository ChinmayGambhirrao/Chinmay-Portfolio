import type { NextApiRequest, NextApiResponse } from 'next';

interface ContactFormData {
  name: string;
  email: string;
  message: string;
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, message }: ContactFormData = req.body;

  // Validate input
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  // Basic email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ message: 'Invalid email address' });
  }

  try {
    // Using Resend for email delivery (you'll need to install: npm install resend)
    // Alternative: You can use nodemailer or other email services
    
    // For now, we'll use a simple approach with fetch to Resend API
    // You'll need to set RESEND_API_KEY in your environment variables
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    const TO_EMAIL = 'ccgambhirrao@gmail.com';

    if (!RESEND_API_KEY) {
      // Fallback: Log the message (you can set up email service later)
      console.log('Contact form submission:');
      console.log('Name:', name);
      console.log('Email:', email);
      console.log('Message:', message);
      
      // For development, just return success
      // In production, you should set up RESEND_API_KEY
      return res.status(200).json({ 
        message: 'Message received (email service not configured, check server logs)' 
      });
    }

    // Send email using Resend
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>', // Update with your domain
        to: [TO_EMAIL],
        subject: `New Contact Form Submission from ${name}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Message:</strong></p>
          <p>${message.replace(/\n/g, '<br>')}</p>
        `,
        reply_to: email,
      }),
    });

    if (!emailResponse.ok) {
      const errorData = await emailResponse.json();
      console.error('Resend API error:', errorData);
      throw new Error('Failed to send email');
    }

    return res.status(200).json({ message: 'Email sent successfully' });
  } catch (error) {
    console.error('Error sending email:', error);
    return res.status(500).json({ message: 'Failed to send email. Please try again later.' });
  }
}


