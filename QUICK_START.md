# Quick Start - SMTP Email Setup

## EmailJS Removed ✅

EmailJS completely removed. Now using SMTP with Nodemailer (like vQsystems).

## Step 1: Install Dependencies

**Root directory:**
```bash
npm install
```

**Server directory:**
```bash
cd server
npm install
```

## Step 2: Start Servers

### Terminal 1 - Backend Server (Required!)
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

**Important**: Keep this terminal open!

### Terminal 2 - Frontend
```bash
npm run dev
```

## Step 3: Test

1. Go to `/contact` page
2. Fill the form
3. Submit
4. Check `albhyaelectrical@gmail.com` inbox

## .env File (Already Created)

Located in root directory:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=albhyaelectrical@gmail.com
SMTP_PASS=hoyzpgchpkkvohumuv
SMTP_FROM_NAME=Albhya Electricals
SMTP_TO_EMAIL=albhyaelectrical@gmail.com
PORT=3001
```

## Important Notes

✅ **Backend server required** - Must run `cd server && npm start`
✅ **Both servers needed** - Backend (3001) + Frontend (5173)
✅ **SMTP credentials** - Already in `.env` file
✅ **Security** - All credentials server-side only

## Troubleshooting

### "Connection refused"
- Backend server running? Check Terminal 1
- Port 3001 free? Check `npm start` in server directory

### "Email transporter error"
- Check `.env` file exists in root
- Verify SMTP_USER and SMTP_PASS are correct
- Check Gmail app password is valid

### Email not sending
- Check Gmail app password
- Verify 2FA enabled on Gmail
- Check server console for errors

## Done! 🎉

Setup complete. Start both servers and test the form!

