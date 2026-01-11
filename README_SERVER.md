# Backend Server Setup for Contact Form

This server handles contact form submissions and sends emails via Gmail SMTP.

## Setup Instructions

### 1. Install Dependencies

Navigate to the server directory and install dependencies:

```bash
cd server
npm install
```

### 2. Start the Server

```bash
npm start
```

Or for development with auto-reload:

```bash
npm run dev
```

The server will run on `http://localhost:3001`

### 3. Start Frontend

In a separate terminal, start the React frontend:

```bash
npm run dev
```

## Email Configuration

The server uses Gmail SMTP with the following credentials:
- **Email**: albhyaelectrical@gmail.com
- **App Password**: hoyzpgchpkkvohumuv

**Note**: The app password is currently hardcoded in the server code. For production, consider using environment variables.

## API Endpoints

### POST /api/contact

Handles contact form submissions.

**Request Body:**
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
  "message": "Error message"
}
```

### GET /api/health

Health check endpoint to verify server is running.

## Production Deployment

For production deployment:

1. Use environment variables for sensitive credentials
2. Set up proper CORS configuration
3. Use a process manager like PM2
4. Set up proper logging
5. Use HTTPS

