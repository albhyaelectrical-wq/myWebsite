# EmailJS Quick Setup - Service ID Added ✅

## Current Status

✅ **Service ID Added**: `service_3hzrdhr`
❌ **Template ID Needed**: Get from EmailJS dashboard
❌ **Public Key Needed**: Get from EmailJS dashboard

## Next Steps

### Step 1: Get Template ID

1. Go to **https://dashboard.emailjs.com/admin/template**
2. Click on your contact form template
3. **Copy the Template ID** (starts with `template_`)

### Step 2: Get Public Key

1. Go to **https://dashboard.emailjs.com/admin**
2. Click **Account** > **General**
3. Scroll to **API Keys** section
4. **Copy the Public Key**

### Step 3: Update .env File

Update `.env` file with Template ID and Public Key:

```env
VITE_EMAILJS_SERVICE_ID=service_3hzrdhr
VITE_EMAILJS_TEMPLATE_ID=template_xxxxx  # Replace with your template ID
VITE_EMAILJS_PUBLIC_KEY=xxxxxxxxxxxxx    # Replace with your public key
```

### Step 4: Create Email Template (if not done)

If you haven't created a template yet:

1. Go to **https://dashboard.emailjs.com/admin/template**
2. Click **Create New Template**
3. Template Name: `Contact Form`
4. Subject: `New Contact Form Enquiry from {{from_name}}`
5. Content:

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

6. To Email: `albhyaelectrical@gmail.com`
7. Save and copy Template ID

### Step 5: Restart Dev Server

```bash
# Stop current server (Ctrl+C)
npm run dev
```

### Step 6: Test

1. Fill contact form
2. Submit
3. Check `albhyaelectrical@gmail.com` inbox

## Current .env Configuration

```env
VITE_EMAILJS_SERVICE_ID=service_3hzrdhr
VITE_EMAILJS_TEMPLATE_ID=your_template_id_here  # ⚠️ UPDATE THIS
VITE_EMAILJS_PUBLIC_KEY=your_public_key_here     # ⚠️ UPDATE THIS
```

**Once you add Template ID and Public Key, the form will work!**

