# Backend Server Start Guide

## Error: "ECONNREFUSED"

This error means the backend server is not running on port 3001.

## Solution

### Start Backend Server

Open a **new terminal window** and run:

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

### Both Servers Required

**Terminal 1** - Backend (port 3001):
```bash
cd server
npm start
```

**Terminal 2** - Frontend (Vite):
```bash
npm run dev
```

**Both terminals must be running!**

## Quick Check

1. Backend running? Check Terminal 1 for "Server is running on http://localhost:3001"
2. Frontend running? Check Terminal 2 for "Local: http://localhost:5173/"
3. Both running? Form should work now!

## Troubleshooting

### "Cannot find module"
- Run `cd server && npm install`

### "Port 3001 already in use"
- Another process is using port 3001
- Kill it or change PORT in .env

### "Email transporter error"
- Check `.env` file exists in root directory
- Verify SMTP_USER and SMTP_PASS are correct

