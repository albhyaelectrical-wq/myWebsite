# Form Test - Step by Step Debug

## Quick Test Steps

### Step 1: Start Backend Server

**New Terminal:**
```bash
cd server
npm start
```

**Wait for:**
```
✅ Email server is ready to send messages
🚀 Server is running on http://localhost:3001
```

### Step 2: Check Browser Console

1. Open browser DevTools (F12)
2. Go to Console tab
3. Submit form
4. Check for errors

**Kya dikha console mein?**

### Step 3: Check Network Tab

1. Browser DevTools → Network tab
2. Submit form
3. Look for `/api/contact` request
4. Check status:
   - ✅ 200 = Success
   - ❌ 500/400 = Error
   - ❌ Failed = Server not running

**Kya status code dikha?**

### Step 4: Check Server Console

Backend server terminal mein check karo:
- Koi errors?
- "Error sending email" messages?
- Any logs?

**Server terminal mein kya dikha?**

### Step 5: Common Issues

#### Issue 1: "ECONNREFUSED"
**Solution**: Backend server start karo
```bash
cd server && npm start
```

#### Issue 2: "Email transporter error"
**Solution**: 
- Check `.env` file exists
- Verify SMTP credentials
- Check Gmail app password

#### Issue 3: Form submit but no email
**Solution**:
- Check spam folder
- Check server console for errors
- Verify SMTP credentials

## Debug Checklist

- [ ] Backend server running? (`cd server && npm start`)
- [ ] Frontend server running? (`npm run dev`)
- [ ] `.env` file exists in root?
- [ ] SMTP credentials correct in `.env`?
- [ ] Browser console checked?
- [ ] Network tab checked?
- [ ] Server console checked?
- [ ] Email inbox/spam checked?

## Share This Info

1. **Browser Console**: Koi errors dikhe?
2. **Network Tab**: `/api/contact` ka status code?
3. **Server Terminal**: Koi errors?
4. **Email Inbox**: Email aaya ya nahi?

**In sabke answers share karo - phir fix karunga!**

