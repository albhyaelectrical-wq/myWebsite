# Email Setup - Frontend Only (vQsystems Style with EmailJS)

Contact form uses EmailJS for frontend-only email sending. Setup similar to vQsystems.com but adapted for Vite React (no backend server required!)

## How It Works

1. User fills form → submits
2. Frontend sends JSON data to EmailJS API
3. EmailJS uses your SMTP configuration (set on their dashboard)
4. Email sent to `albhyaelectrical@gmail.com`
5. Success message shown

**All credentials are secure** - only public keys in frontend, SMTP config on EmailJS dashboard.

## Step 1: Create EmailJS Account

1. Go to: **https://www.emailjs.com/**
2. Sign up (free account)
3. Verify your email

## Step 2: Add Email Service (Gmail SMTP)

1. Go to **Email Services** in EmailJS dashboard
2. Click **Add New Service**
3. Select **Gmail**
4. Click **Connect Account**
5. Sign in with: `albhyaelectrical@gmail.com`
6. Grant permissions
7. **Copy the Service ID** (you'll need it)

## Step 3: Create Email Template

1. Go to **Email Templates** in EmailJS dashboard
2. Click **Create New Template**
3. Use this template:

**Template Name:** Contact Form

**Subject:**
```
New Contact Form Enquiry from {{from_name}}
```

**Content:**
```
Hello,

You have received a new contact form enquiry:

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}

Message:
{{message}}

---
This email was sent from the Albhya Electricals website contact form.
Reply to: {{reply_to}}
```

4. **Copy the Template ID**

## Step 4: Get Public Key

1. Go to **Account** > **General**
2. Find **Public Key** section
3. **Copy the Public Key**

## Step 5: Environment Variables

### For Localhost (.env file)

Create `.env` file in root directory:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

### For Vercel Deployment

1. Go to your Vercel project
2. Go to **Settings** > **Environment Variables**
3. Add these variables:

| Name | Value |
|------|-------|
| `VITE_EMAILJS_SERVICE_ID` | Your Service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | Your Template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | Your Public Key |

4. Select environments: **Production**, **Preview**, **Development**
5. Click **Save**
6. Redeploy your site

## Step 6: Install Dependencies

```bash
npm install
```

## Step 7: Test

1. Fill the contact form
2. Submit
3. Check `albhyaelectrical@gmail.com` inbox
4. Email should arrive!

## Security

✅ **Secure**: SMTP credentials stored on EmailJS dashboard (not in code)
✅ **Safe for Vercel**: Only public keys in environment variables
✅ **No backend needed**: Pure frontend solution
✅ **JSON format**: Form data sent as JSON

## Free Tier

- 200 emails/month (free tier)
- Paid plans available for more

## Troubleshooting

### "Email configuration missing"
- Check `.env` file exists (localhost)
- Verify Vercel environment variables (production)
- Restart dev server after changing .env

### Email not sending
- Verify EmailJS service is connected
- Check template ID is correct
- Verify public key is correct
- Check EmailJS dashboard for error logs

### Production not working
- Verify Vercel environment variables are set
- Redeploy after adding environment variables
- Check variable names match exactly (VITE_ prefix required)

