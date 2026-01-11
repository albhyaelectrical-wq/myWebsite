# EmailJS Template Create Karo - Step by Step

## Public Key ✅
`T0ns-lQntN6OQ2g_H` - Already added in .env

## Template ID Create Karo

### Step 1: EmailJS Dashboard Kholo
1. Go to: **https://dashboard.emailjs.com/admin/template**
2. Click **"Create New Template"** button

### Step 2: Template Settings

**Template Name:**
```
Contact Form
```

**Subject:**
```
New Contact Form Enquiry from {{from_name}}
```

**Content (HTML):**
```html
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f8f9fa;">
  <div style="background-color: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
    <h2 style="color: #1E5F8C; margin-top: 0;">📧 New Contact Form Enquiry</h2>
    
    <div style="background-color: #f8f9fa; padding: 20px; border-radius: 5px; margin: 20px 0;">
      <p style="margin: 10px 0;"><strong style="color: #1E5F8C;">👤 Name:</strong> <span style="color: #333;">{{from_name}}</span></p>
      <p style="margin: 10px 0;"><strong style="color: #1E5F8C;">📧 Email:</strong> <a href="mailto:{{from_email}}" style="color: #1E5F8C; text-decoration: none;">{{from_email}}</a></p>
      <p style="margin: 10px 0;"><strong style="color: #1E5F8C;">📞 Phone:</strong> <a href="tel:{{phone}}" style="color: #1E5F8C; text-decoration: none;">{{phone}}</a></p>
    </div>
    
    <div style="background-color: #e8f4f8; padding: 20px; border-left: 4px solid #1E5F8C; margin: 20px 0;">
      <h3 style="color: #1E5F8C; margin-top: 0;">💬 Message:</h3>
      <p style="color: #333; line-height: 1.6; white-space: pre-wrap;">{{message}}</p>
    </div>
    
    <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center;">
      <p style="color: #666; font-size: 12px; margin: 0;">
        This email was sent from the Albhya Electricals website contact form.<br>
        <a href="mailto:{{reply_to}}" style="color: #1E5F8C; text-decoration: none;">Reply to: {{reply_to}}</a>
      </p>
    </div>
  </div>
</div>
```

**Content (Plain Text - Alternative):**
```
New Contact Form Enquiry

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}

Message:
{{message}}

---
Sent from Albhya Electricals website
Reply to: {{reply_to}}
```

### Step 3: Email Settings

**To Email:**
```
albhyaelectrical@gmail.com
```

**From Name:**
```
Albhya Electricals
```

**From Email:**
```
albhyaelectrical@gmail.com
```

**Reply To:**
```
{{reply_to}}
```

### Step 4: Save Template

1. Click **"Save"** button
2. **Copy the Template ID** (starts with `template_`)
3. Example: `template_abc123xyz`

### Step 5: Update .env File

`.env` file mein Template ID add karo:

```env
VITE_EMAILJS_TEMPLATE_ID=template_abc123xyz  # Your actual template ID
```

### Step 6: Restart Server

```bash
npm run dev
```

## Template Variables Used

- `{{from_name}}` - User ka naam
- `{{from_email}}` - User ka email
- `{{phone}}` - User ka phone number
- `{{message}}` - User ka message
- `{{reply_to}}` - Reply email (user ka email)

## Current Status

✅ Service ID: `service_3hzrdhr`
✅ Public Key: `T0ns-lQntN6OQ2g_H`
⚠️ Template ID: Create karo aur .env me add karo

Template create karne ke baad form kaam karega!

