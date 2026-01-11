# Debug Email Issue - Step by Step

## Quick Checks

### 1. Check Browser Console (Important!)

1. Open browser DevTools (F12)
2. Go to **Console** tab
3. Submit the form
4. Look for:
   - Red errors
   - `Error sending email:` message
   - Error details with `serviceId`, `templateId`, etc.

**Screenshot ya copy karke bhejo agar error dikhe!**

### 2. Verify Environment Variables

Open `.env` file and check:

```env
VITE_EMAILJS_SERVICE_ID=service_3hzrdhr
VITE_EMAILJS_TEMPLATE_ID=template_phfp0uh
VITE_EMAILJS_PUBLIC_KEY=T0ns-lQntN6OQ2g_H
```

**Important**: After changing `.env`, **restart dev server** (Ctrl+C, then `npm run dev`)

### 3. Check EmailJS Dashboard

1. Go to: **https://dashboard.emailjs.com/admin**
2. Check **Email Services**:
   - Service `service_3hzrdhr` should be **active** (green)
   - Click on it → Check if Gmail is connected
   - Test button se test email bhejo
3. Check **Email Templates**:
   - Template `template_phfp0uh` should exist
   - Click on it → Check template content
   - Verify these variables are in template:
     - `{{from_name}}`
     - `{{from_email}}`
     - `{{phone}}`
     - `{{message}}`
     - `{{reply_to}}`
4. Check **Activity Log**:
   - Go to Activity/Logs section
   - Check if any emails were attempted
   - Check error messages

### 4. Test EmailJS Directly

Open browser console and run:

```javascript
// First, make sure emailjs is loaded
console.log(window.emailjs || 'EmailJS not loaded');

// Test email send
emailjs.send(
  'service_3hzrdhr',
  'template_phfp0uh',
  {
    from_name: 'Test User',
    from_email: 'test@example.com',
    phone: '1234567890',
    message: 'Test message from console',
    reply_to: 'test@example.com'
  },
  'T0ns-lQntN6OQ2g_H'
).then(
  (response) => {
    console.log('✅ Success!', response);
    console.log('Status:', response.status);
    console.log('Text:', response.text);
  },
  (error) => {
    console.error('❌ Error!', error);
    console.error('Status:', error.status);
    console.error('Text:', error.text);
  }
);
```

### 5. Common Issues & Solutions

#### Issue 1: "Invalid service ID"
**Solution**: 
- Check service ID in EmailJS dashboard
- Verify it's exactly `service_3hzrdhr`
- Make sure service is active

#### Issue 2: "Invalid template ID"
**Solution**:
- Check template ID in EmailJS dashboard
- Verify it's exactly `template_phfp0uh`
- Make sure template exists

#### Issue 3: "Invalid public key"
**Solution**:
- Go to EmailJS dashboard → Account → General
- Copy public key again
- Update `.env` file
- Restart dev server

#### Issue 4: "Template variables mismatch"
**Solution**:
- Check template content in EmailJS dashboard
- Template should have these exact variables:
  - `{{from_name}}`
  - `{{from_email}}`
  - `{{phone}}`
  - `{{message}}`
  - `{{reply_to}}`
- Don't use any other variables

#### Issue 5: "Email quota exceeded"
**Solution**:
- Free tier: 200 emails/month
- Check EmailJS dashboard for quota
- Wait for reset or upgrade plan

#### Issue 6: "Gmail service not connected"
**Solution**:
- Go to Email Services → service_3hzrdhr
- Reconnect Gmail
- Verify Gmail app password is correct

#### Issue 7: "Environment variables not loading"
**Solution**:
- Check `.env` file is in root directory
- Variable names start with `VITE_`
- Restart dev server after changing `.env`
- Check browser console for `undefined` values

### 6. Step-by-Step Debugging

1. **Check Console Error**:
   - What exact error message?
   - Copy the full error text

2. **Check Environment Variables**:
   - Run in browser console:
   ```javascript
   console.log('Service ID:', import.meta.env.VITE_EMAILJS_SERVICE_ID);
   console.log('Template ID:', import.meta.env.VITE_EMAILJS_TEMPLATE_ID);
   console.log('Public Key:', import.meta.env.VITE_EMAILJS_PUBLIC_KEY ? 'Set' : 'Missing');
   ```
   - All three should show values (not `undefined`)

3. **Check EmailJS Service**:
   - Is service active?
   - Is Gmail connected?
   - Test button works?

4. **Check Template**:
   - Template exists?
   - Variables match?
   - To email is `albhyaelectrical@gmail.com`?

5. **Check EmailJS Dashboard Logs**:
   - Any failed attempts?
   - What error messages?

### 7. What to Share

If still not working, share:
1. Browser console error (screenshot or text)
2. Environment variables status (from console.log)
3. EmailJS dashboard status (service active? template exists?)
4. Any errors from EmailJS Activity Log

### 8. Quick Test Script

Add this to browser console and run:

```javascript
// Debug script
const serviceId = 'service_3hzrdhr';
const templateId = 'template_phfp0uh';
const publicKey = 'T0ns-lQntN6OQ2g_H';

console.log('=== EmailJS Debug ===');
console.log('Service ID:', serviceId);
console.log('Template ID:', templateId);
console.log('Public Key:', publicKey ? 'Set' : 'Missing');

emailjs.send(
  serviceId,
  templateId,
  {
    from_name: 'Debug Test',
    from_email: 'debug@test.com',
    phone: '9999999999',
    message: 'This is a debug test message',
    reply_to: 'debug@test.com'
  },
  publicKey
).then(
  (response) => console.log('✅ SUCCESS:', response),
  (error) => console.error('❌ ERROR:', error)
);
```

## Most Likely Issues

1. **Dev server not restarted** after `.env` changes
2. **Template variables mismatch** (extra variables in code)
3. **EmailJS service not active** or Gmail not connected
4. **Environment variables not loading** (check console)

Check these first!

