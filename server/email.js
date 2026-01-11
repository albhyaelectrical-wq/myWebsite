import nodemailer from 'nodemailer';

// Create reusable transporter object using SMTP
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Verify transporter configuration
export async function verifyEmailConfig() {
  try {
    await transporter.verify();
    console.log('✅ Email server is ready to send messages');
    return true;
  } catch (error) {
    console.error('❌ Email transporter error:', error);
    return false;
  }
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Sanitize input to prevent header injection
function sanitizeInput(input) {
  if (typeof input !== 'string') return '';
  return input
    .replace(/\r/g, '')
    .replace(/\n/g, ' ')
    .replace(/\r\n/g, ' ')
    .trim()
    .substring(0, 1000); // Limit length
}

// Validate and sanitize form data
function validateFormData(data) {
  const { name, email, phone, message } = data;

  if (!name || !email || !phone || !message) {
    return { valid: false, error: 'All fields are required' };
  }

  if (name.trim().length < 2 || name.trim().length > 100) {
    return { valid: false, error: 'Name must be between 2 and 100 characters' };
  }

  if (!isValidEmail(email)) {
    return { valid: false, error: 'Invalid email format' };
  }

  if (phone.trim().length < 10 || phone.trim().length > 20) {
    return { valid: false, error: 'Phone number must be between 10 and 20 characters' };
  }

  if (message.trim().length < 10 || message.trim().length > 5000) {
    return { valid: false, error: 'Message must be between 10 and 5000 characters' };
  }

  return {
    valid: true,
    data: {
      name: sanitizeInput(name),
      email: email.trim().toLowerCase(),
      phone: sanitizeInput(phone),
      message: sanitizeInput(message),
    },
  };
}

// Send email function
export async function sendContactEmail(formData) {
  try {
    // Validate form data
    const validation = validateFormData(formData);
    if (!validation.valid) {
      throw new Error(validation.error);
    }

    const { name, email, phone, message } = validation.data;

    // Get email settings from environment variables
    const fromName = process.env.SMTP_FROM_NAME || 'Albhya Electricals';
    const toEmail = process.env.SMTP_TO_EMAIL || 'albhyaelectrical@gmail.com';

    // Prepare email content
    const mailOptions = {
      from: `"${fromName}" <${process.env.SMTP_USER}>`,
      to: toEmail,
      replyTo: email,
      subject: `New Contact Form Enquiry from ${name}`,
      html: `
        <div style="font-family: system-ui, sans-serif, Arial; font-size: 12px">
          <div>A message by ${name} has been received. Kindly respond at your earliest convenience.</div>
          <div
            style="
              margin-top: 20px;
              padding: 15px 0;
              border-width: 1px 0;
              border-style: dashed;
              border-color: lightgrey;
            "
          >
            <table role="presentation" style="width: 100%;">
              <tr>
                <td style="vertical-align: top">
                  <div
                    style="
                      padding: 6px 10px;
                      margin: 0 10px;
                      background-color: aliceblue;
                      border-radius: 5px;
                      font-size: 26px;
                    "
                    role="img"
                  >
                    👤
                  </div>
                </td>
                <td style="vertical-align: top; width: 100%;">
                  <div style="color: #2c3e50; font-size: 16px">
                    <strong>${name}</strong>
                  </div>
                  <div style="color: #cccccc; font-size: 13px">${email} | ${phone}</div>
                  <div style="margin-top: 10px; padding: 15px; background-color: #f8f9fa; border-radius: 5px;">
                    <p style="font-size: 16px; margin: 0; white-space: pre-wrap;">${message.replace(/\n/g, '<br>')}</p>
                  </div>
                  <div style="margin-top: 10px; color: #666; font-size: 12px;">
                    Reply to: <a href="mailto:${email}" style="color: #1E5F8C; text-decoration: none;">${email}</a>
                  </div>
                </td>
              </tr>
            </table>
          </div>
          <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #eee; color: #999; font-size: 11px; text-align: center;">
            This email was sent from the Albhya Electricals website contact form.
          </div>
        </div>
      `,
      text: `
New Contact Form Enquiry

Name: ${name}
Email: ${email}
Phone: ${phone}

Message:
${message}

---
Sent from Albhya Electricals website
Reply to: ${email}
      `,
    };

    // Send email
    const info = await transporter.sendMail(mailOptions);
    return {
      success: true,
      message: 'Thank you for your enquiry! We will get back to you soon.',
      messageId: info.messageId,
    };
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
}
