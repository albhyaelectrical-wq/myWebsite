# SMTP Setup - vQsystems Style (Complete)

EmailJS removed. Now using SMTP with Nodemailer (like vQsystems).

## Architecture

- **Frontend**: React + Vite
- **Backend**: Express server (port 3001) with Nodemailer
- **Email**: Direct SMTP (Gmail)
- **Proxy**: Vite dev server proxies `/api/*` to backend

## .env File (Root Directory)

```env
# SMTP Server Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=albhyaelectrical@gmail.com
SMTP_PASS=hoyzpgchpkkvohumuv
SMTP_FROM_NAME=Albhya Electricals
SMTP_TO_EMAIL=albhyaelectrical@gmail.com
PORT=3001
```

## Step 1: Install Dependencies

### Root (Frontend)
```bash
npm install
```

### Server (Backend)
```bash
cd server
npm install
```

## Step 2: Start Servers

**Terminal 1 - Backend Server:**
```bash
cd server
npm start
```

You should see:
```
✅ Email server is ready to send messages
🚀 Server is running on http://localhost:3001
📧 SMTP email service configured
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

**Both terminals must be running!**

## Step 3: How It Works

1. User fills contact form → submits
2. Frontend sends POST to `/api/contact`
3. Vite proxy forwards to `http://localhost:3001/api/contact`
4. Express server validates input
5. Nodemailer sends email via Gmail SMTP
6. Email sent to `albhyaelectrical@gmail.com`
7. Response sent back to frontend

## Security Features

✅ **Server-side only**: SMTP credentials never exposed to browser
✅ **Input validation**: Email format, length limits, sanitization
✅ **Header injection prevention**: Inputs sanitized before use
✅ **Rate limiting**: 5 requests per 15 minutes per IP
✅ **CORS protection**: Only allowed origins
✅ **Error handling**: No sensitive info leaked

## API Endpoint

### POST `/api/contact`

**Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "1234567890",
  "message": "Your message here"
}
```

**Success Response:**
```json
{
  "success": true,
  "message": "Thank you for your enquiry! We will get back to you soon."
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message here"
}
```

## File Structure

```
/
├── .env                    # SMTP credentials (gitignored)
├── server/
│   ├── index.js           # Express server
│   ├── email.js           # Nodemailer + validation
│   └── package.json
├── src/
│   └── pages/
│       └── Contact.jsx    # Form sends to /api/contact
└── vite.config.js         # Proxy configuration
```

## Gmail App Password

1. Enable 2-Factor Authentication
2. Generate App Password:
   - Google Account → Security
   - 2-Step Verification → App Passwords
   - Generate password for "Mail"
   - Use this password in `SMTP_PASS`

## Troubleshooting

### "Connection refused"
- Make sure backend server is running on port 3001
- Check `npm start` in server directory

### "Email transporter error"
- Verify `.env` file exists in root
- Check SMTP_USER and SMTP_PASS are correct
- Verify Gmail app password is valid
- Check Gmail account has 2FA enabled

### "Too many requests"
- Rate limit: 5 requests per 15 minutes
- Wait or clear rateLimitMap in production (use Redis)

### Email not sending
- Check Gmail app password is correct
- Verify 2FA is enabled on Gmail
- Check server console for error logs
- Verify SMTP_TO_EMAIL is correct

### Environment variables not loading
- Check `.env` file is in root directory
- Restart backend server after changing `.env`
- Variable names must match exactly

## Production Deployment

### Option 1: Same Server
Deploy both frontend and backend on same server/domain

### Option 2: Separate Servers
- Frontend: Vercel/Netlify
- Backend: Railway/Render/Heroku
- Update CORS origin in `server/index.js`
- Update `FRONTEND_URL` in `.env`

## Changes from EmailJS

✅ **Removed**: EmailJS dependency
✅ **Added**: Express server with Nodemailer
✅ **Updated**: Contact form now uses `/api/contact`
✅ **Added**: Vite proxy configuration
✅ **Security**: All credentials server-side only

## Quick Start

1. Install dependencies (root + server)
2. Start backend server (`cd server && npm start`)
3. Start frontend (`npm run dev`)
4. Test form submission
5. Check email inbox

**Done!** 🎉

