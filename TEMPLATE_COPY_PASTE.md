# EmailJS Template - Copy Paste Ready

## EmailJS Dashboard Mein Ye Paste Karo

### Step 1: Go to EmailJS Dashboard
1. Open: **https://dashboard.emailjs.com/admin/template**
2. Click **"Create New Template"** or edit existing template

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
<div style="font-family: system-ui, sans-serif, Arial; font-size: 12px">
  <div>A message by {{from_name}} has been received. Kindly respond at your earliest convenience.</div>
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
            <strong>{{from_name}}</strong>
          </div>
          <div style="color: #cccccc; font-size: 13px">{{from_email}} | {{phone}}</div>
          <div style="margin-top: 10px; padding: 15px; background-color: #f8f9fa; border-radius: 5px;">
            <p style="font-size: 16px; margin: 0; white-space: pre-wrap;">{{message}}</p>
          </div>
          <div style="margin-top: 10px; color: #666; font-size: 12px;">
            Reply to: <a href="mailto:{{reply_to}}" style="color: #1E5F8C; text-decoration: none;">{{reply_to}}</a>
          </div>
        </td>
      </tr>
    </table>
  </div>
  <div style="margin-top: 20px; padding-top: 15px; border-top: 1px solid #eee; color: #999; font-size: 11px; text-align: center;">
    This email was sent from the Albhya Electricals website contact form.
  </div>
</div>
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

### Step 4: Save & Copy Template ID

1. Click **"Save"** button
2. **Copy the Template ID** (starts with `template_`)
3. Example: `template_abc123xyz`

### Step 5: Update .env File

`.env` file mein Template ID add karo:

```env
VITE_EMAILJS_TEMPLATE_ID=template_abc123xyz  # Your actual template ID
```

### Step 6: Restart Dev Server

```bash
npm run dev
```

## Template Variables Used

- `{{from_name}}` - User ka naam
- `{{from_email}}` - User ka email
- `{{phone}}` - User ka phone number
- `{{message}}` - User ka message
- `{{reply_to}}` - Reply email (user ka email)

## Done! 🎉

Template create karne ke baad form kaam karega aur email interactive format mein jayega!

