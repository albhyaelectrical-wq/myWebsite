# SMTP Setup (vQsystems Style) - Frontend Only with EmailJS

This setup mimics vQsystems.com approach but uses EmailJS for frontend-only email (since Vite doesn't have API routes like Next.js).

## .env File Structure (like vQsystems)

```env
# SMTP Server Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=albhyaelectrical@gmail.com
SMTP_PASS=hoyzpgchpkkvohumuv
SMTP_FROM_NAME=Albhya Electricals
SMTP_TO_EMAIL=albhyaelectrical@gmail.com

# EmailJS Configuration (for frontend-only)
VITE_EMAILJS_SERVICE_ID=your_service_id_here
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
```

## How vQsystems Does It vs Our Approach

### vQsystems (Next.js):
- Uses Next.js API routes (server-side)
- SMTP credentials in `.env.local`
- API route handles email sending
- Frontend calls `/api/contact`

### Our Approach (Vite React):
- Uses EmailJS (frontend-only service)
- SMTP credentials configured on EmailJS dashboard
- Public keys in `.env` (safe for Vercel)
- Frontend calls EmailJS API directly

**Both approaches are frontend-only from developer perspective!**

## Step 1: Setup EmailJS with Custom SMTP

Since EmailJS doesn't use .env SMTP directly, we configure SMTP on their dashboard:

1. Go to **https://www.emailjs.com/**
2. Sign up / Login
3. Go to **Email Services**
4. Click **Add New Service**
5. Select **SMTP** (not Gmail)
6. Configure:
   - **SMTP Host**: `smtp.gmail.com`
   - **SMTP Port**: `587`
   - **SMTP Username**: `albhyaelectrical@gmail.com`
   - **SMTP Password**: `hoyzpgchpkkvohumuv`
   - **From Name**: `Albhya Electricals`
   - **From Email**: `albhyaelectrical@gmail.com`
7. **Copy the Service ID**

## Step 2: Create Email Template

1. Go to **Email Templates**
2. Click **Create New Template**
3. Template:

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
Sent from Albhya Electricals website
Reply to: {{reply_to}}
```

4. **To Email**: `albhyaelectrical@gmail.com`
5. **Copy the Template ID**

## Step 3: Get Public Key

1. Go to **Account** > **General**
2. Copy **Public Key**

## Step 4: Update .env File

```env
# SMTP Configuration (for reference - configured on EmailJS dashboard)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=albhyaelectrical@gmail.com
SMTP_PASS=hoyzpgchpkkvohumuv
SMTP_FROM_NAME=Albhya Electricals
SMTP_TO_EMAIL=albhyaelectrical@gmail.com

# EmailJS Configuration (for Vite frontend)
VITE_EMAILJS_SERVICE_ID=service_abc123
VITE_EMAILJS_TEMPLATE_ID=template_xyz789
VITE_EMAILJS_PUBLIC_KEY=abcdefghijklmnop
```

## Step 5: For Vercel Deployment

Add these environment variables in Vercel:

| Name | Value |
|------|-------|
| `VITE_EMAILJS_SERVICE_ID` | Your Service ID |
| `VITE_EMAILJS_TEMPLATE_ID` | Your Template ID |
| `VITE_EMAILJS_PUBLIC_KEY` | Your Public Key |

**Note**: SMTP credentials stay on EmailJS dashboard (secure), only public keys go to Vercel.

## Security

✅ **SMTP credentials**: On EmailJS dashboard (not in code)
✅ **Environment variables**: Only public keys (safe for Vercel)
✅ **No backend needed**: Pure frontend solution
✅ **Same structure**: Like vQsystems but adapted for Vite

## Testing

1. Fill contact form
2. Submit
3. Check `albhyaelectrical@gmail.com` inbox
4. Email should arrive!

## Difference from vQsystems

| Feature | vQsystems (Next.js) | Our Setup (Vite) |
|---------|---------------------|------------------|
| Framework | Next.js | Vite React |
| Email Service | API Route + Nodemailer | EmailJS |
| SMTP Config | `.env.local` | EmailJS Dashboard |
| Environment Vars | Server-side | Client-side (VITE_ prefix) |
| Deployment | Vercel (handles API routes) | Vercel (static site) |

**Result**: Both work the same from user perspective - frontend-only email sending!

