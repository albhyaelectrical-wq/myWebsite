import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { sendContactEmail } from './email.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Load environment variables from .env file in root
dotenv.config({ path: join(__dirname, '..', '.env') });

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: process.env.NODE_ENV === 'production' 
    ? process.env.FRONTEND_URL 
    : 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Rate limiting (completely disabled for now - enable in production)
// const rateLimitMap = new Map();
// const RATE_LIMIT_WINDOW = 15 * 60 * 1000; // 15 minutes
// const RATE_LIMIT_MAX = 20; // 20 requests per window

function rateLimit(req, res, next) {
  // Rate limiting disabled - allow all requests
  // TODO: Enable in production with proper Redis-based rate limiting
  return next();
}

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// Rate limit cleared endpoint (no longer needed but kept for compatibility)
app.post('/api/clear-rate-limit', (req, res) => {
  res.json({ status: 'OK', message: 'Rate limiting is disabled' });
});

// Contact form endpoint (rate limiting removed for testing)
app.post('/api/contact', async (req, res) => {
  try {
    const result = await sendContactEmail(req.body);
    res.json(result);
  } catch (error) {
    console.error('Error in contact endpoint:', error);
    res.status(400).json({
      success: false,
      message: error.message || 'Failed to send email. Please try again later.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
  console.log(`📧 SMTP email service configured`);
});
