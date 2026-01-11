# Quick Start - Backend Server

## Error: "ECONNREFUSED"

This error means the backend server is not running. You need to start it!

## Solution

### Step 1: Install Server Dependencies

Open Terminal and run:

```bash
cd server
npm install
```

### Step 2: Start Backend Server

**Important**: You need to run this in a **separate terminal window**:

```bash
cd server
npm start
```

You should see:
```
✅ Email server is ready to send messages
🚀 Server is running on http://localhost:3001
📧 Email service configured
```

### Step 3: Keep Both Servers Running

**Terminal 1** - Backend (keep running):
```bash
cd server
npm start
```

**Terminal 2** - Frontend (keep running):
```bash
npm run dev
```

**Both terminals must be open!**

## Quick Check

1. Backend running? Check Terminal 1 for "Server is running on http://localhost:3001"
2. Frontend running? Check Terminal 2 for "Local: http://localhost:5173/"
3. Both running? Form should work now!

## Troubleshooting

### "Cannot find module"
- Run `cd server && npm install`

### "Missing email configuration"
- Check `.env` file exists in root directory
- Verify EMAIL_USER and EMAIL_PASS are set

### Port 3001 already in use
- Another process is using port 3001
- Kill it or change PORT in .env

