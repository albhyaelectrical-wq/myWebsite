# Contact Form Troubleshooting Guide

## Error: "Failed to send message. Please try again later."

### Step 1: Check Browser Console

1. Open browser DevTools (F12 or Right-click > Inspect)
2. Go to **Console** tab
3. Try submitting the form again
4. Look for error messages

### Step 2: Check Environment Variables

Make sure `.env` file has all three values:

```env
VITE_EMAILJS_SERVICE_ID=service_3hzrdhr
VITE_EMAILJS_TEMPLATE_ID=template_phfp0uh
VITE_EMAILJS_PUBLIC_KEY=T0ns-lQntN6OQ2g_H
```

**Important**: 
- After updating `.env`, **restart dev server** (Ctrl+C, then `npm run dev`)
- Vite only reads `.env` on startup

### Step 3: Verify EmailJS Configuration

1. Go to: https://dashboard.emailjs.com/admin
2. Check **Email Services**:
   - Service `service_3hzrdhr` should be active
   - Gmail should be connected
3. Check **Email Templates**:
   - Template `template_phfp0uh` should exist
   - Template should use these variables:
     - `{{from_name}}`
     - `{{from_email}}`
     - `{{phone}}`
     - `{{message}}`
     - `{{reply_to}}`
4. Check **Account** > **General**:
   - Public Key should match: `T0ns-lQntN6OQ2g_H`

### Step 4: Check Template Variables

EmailJS template should have these exact variables:

- `{{from_name}}` ✅
- `{{from_email}}` ✅
- `{{phone}}` ✅
- `{{message}}` ✅
- `{{reply_to}}` ✅

**Do NOT use**: `to_email`, `subject`, `html_content` (these are not template variables)

### Step 5: Test EmailJS Service

1. Go to EmailJS dashboard
2. Click **Email Services** > `service_3hzrdhr`
3. Click **Test** button
4. Check if test email sends successfully

### Step 6: Check EmailJS Quota

1. Go to EmailJS dashboard
2. Check **Usage** or **Quota**
3. Free tier: 200 emails/month
4. If quota exceeded, wait for reset or upgrade

### Step 7: Common Issues

#### Issue: Environment variables not loading
**Solution**: 
- Restart dev server after changing `.env`
- Check variable names start with `VITE_`
- Check for typos in variable names

#### Issue: Template variables mismatch
**Solution**:
- Template must use exact variable names: `{{from_name}}`, `{{from_email}}`, etc.
- Don't add extra variables in template params

#### Issue: Service not connected
**Solution**:
- Reconnect Gmail service in EmailJS dashboard
- Verify Gmail app password is correct

#### Issue: CORS error
**Solution**:
- This should not happen with EmailJS
- Check browser console for CORS errors
- Try different browser

### Step 8: Debug Mode

Open browser console and check for:
- `serviceId`: Should show `service_3hzrdhr`
- `templateId`: Should show `template_phfp0uh`
- `publicKey`: Should show `Set` (not `Missing`)
- Error details: Check `errorText` and `errorStatus`

### Step 9: Manual Test

Test EmailJS directly in browser console:

```javascript
emailjs.send(
  'service_3hzrdhr',
  'template_phfp0uh',
  {
    from_name: 'Test User',
    from_email: 'test@example.com',
    phone: '1234567890',
    message: 'Test message',
    reply_to: 'test@example.com'
  },
  'T0ns-lQntN6OQ2g_H'
).then(
  (response) => console.log('Success!', response),
  (error) => console.error('Error!', error)
);
```

### Quick Checklist

- [ ] `.env` file exists in root directory
- [ ] All three EmailJS variables are set
- [ ] Dev server restarted after `.env` changes
- [ ] EmailJS service is active and connected
- [ ] Template exists and uses correct variables
- [ ] Public key matches dashboard
- [ ] EmailJS quota not exceeded
- [ ] Browser console checked for errors

### Still Not Working?

1. Check EmailJS dashboard for error logs
2. Verify all credentials one more time
3. Try creating a new template
4. Check EmailJS status page for outages
5. Contact EmailJS support if issue persists

