# SMTP Email Setup - Secure Server-Side Implementation

This project uses server-side SMTP with Express + Nodemailer. **All credentials stay on the server - never exposed to the browser.**

## Architecture

- **Frontend**: React + Vite
- **Backend**: Express server (port 3001)
- **Email**: Nodemailer with Gmail SMTP
- **Proxy**: Vite dev server proxies `/api/*` to backend

## Step 1: Environment Variables

Create `.env` file in **root directory**:

```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=albhyaelectrical@gmail.com
EMAIL_PASS=hoyzpgchpkkvohumuv
PORT=3001
```

**Important**: `.env` is gitignored - credentials never committed!

## Step 2: Install Dependencies

### Root (Frontend)
```bash
npm install
```

### Server (Backend)
```bash
cd server
npm install
```

## Step 3: Start Servers

**Terminal 1 - Backend Server:**
```bash
cd server
npm start
```

You should see:
```
✅ Email server is ready to send messages
🚀 Server is running on http://localhost:3001
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

## Step 4: How It Works

1. User fills contact form → submits
2. Frontend sends POST to `/api/contact` 
3. Vite proxy forwards to `http://localhost:3001/api/contact`
4. Express server validates input
5. Nodemailer sends email via Gmail SMTP
6. Response sent back to frontend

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

## Production Deployment

### Option 1: Same Server
Deploy both frontend and backend on same server/domain:
- Build frontend: `npm run build`
- Serve static files + API from same Express server

### Option 2: Separate Servers
- Frontend: Vercel/Netlify
- Backend: Railway/Render/Heroku
- Update CORS origin in `server/index.js`
- Update `FRONTEND_URL` in `.env`

### Option 3: Serverless
Convert `server/index.js` to serverless function (Vercel/Netlify Functions)

## Troubleshooting

### "Connection refused"
- Make sure backend server is running on port 3001
- Check `npm start` in server directory

### "Email transporter error"
- Verify `.env` file exists in root
- Check EMAIL_USER and EMAIL_PASS are correct
- Verify Gmail app password is valid

### "Too many requests"
- Rate limit: 5 requests per 15 minutes
- Wait or clear rateLimitMap in production (use Redis)

### Email not sending
- Check Gmail app password is correct
- Verify 2FA is enabled on Gmail
- Check server console for error logs

## Gmail Setup

1. Enable 2-Factor Authentication
2. Generate App Password:
   - Google Account → Security
   - 2-Step Verification → App Passwords
   - Generate for "Mail"
   - Use in `EMAIL_PASS`

