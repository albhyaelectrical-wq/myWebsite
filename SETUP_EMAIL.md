# Email Setup Instructions

## Step 1: Create .env File

Navigate to the `server` directory and create a `.env` file:

```bash
cd server
```

Create a file named `.env` with the following content:

```
EMAIL_USER=albhyaelectrical@gmail.com
EMAIL_APP_PASSWORD=hoyzpgchpkkvohumuv
PORT=3001
```

**On Mac/Linux:**
```bash
cat > .env << 'EOF'
EMAIL_USER=albhyaelectrical@gmail.com
EMAIL_APP_PASSWORD=hoyzpgchpkkvohumuv
PORT=3001
EOF
```

**On Windows (PowerShell):**
```powershell
@"
EMAIL_USER=albhyaelectrical@gmail.com
EMAIL_APP_PASSWORD=hoyzpgchpkkvohumuv
PORT=3001
"@ | Out-File -FilePath .env -Encoding utf8
```

**Or manually create the file:**
1. Open the `server` folder
2. Create a new file named `.env` (make sure it starts with a dot)
3. Copy and paste the content above

## Step 2: Install Dependencies

```bash
cd server
npm install
```

## Step 3: Start the Server

```bash
npm start
```

You should see:
```
✅ Email server is ready to send messages
🚀 Server is running on http://localhost:3001
```

## Step 4: Start Frontend (in another terminal)

```bash
npm run dev
```

## Troubleshooting

### Error: "Failed to send message"
1. Make sure the `.env` file exists in the `server` directory
2. Check that the email and app password are correct
3. Verify the server is running on port 3001
4. Check server console for error messages

### Error: "Cannot find module"
Run `npm install` in the server directory

### Email not sending
- Verify Gmail app password is correct
- Check that "Less secure app access" is enabled (or use App Password)
- Make sure the server console shows "✅ Email server is ready"

