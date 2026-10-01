import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;
const RECIPIENT_EMAIL = 'iqra05.azam@gmail.com';

// Trust proxy for Render / Cloud deployment
app.set('trust proxy', 1);

// HTTP Security Headers via Helmet
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com'],
        imgSrc: ["'self'", 'data:', 'https://raw.githubusercontent.com', 'https://avatars.githubusercontent.com'],
        connectSrc: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
        baseUri: ["'self'"],
        formAction: ["'self'"],
      },
    },
    crossOriginEmbedderPolicy: false,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  })
);

// CORS configuration - allow same origin by default, or explicitly configured origins
const allowedOrigins = process.env.ALLOWED_ORIGIN 
  ? process.env.ALLOWED_ORIGIN.split(',').map((s) => s.trim()) 
  : [];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (e.g. same-origin, curl, mobile requests)
      if (!origin) return callback(null, true);
      if (allowedOrigins.length === 0 || allowedOrigins.includes(origin) || allowedOrigins.includes('*')) {
        return callback(null, true);
      }
      return callback(new Error('Blocked by CORS policy'));
    },
    methods: ['GET', 'POST'],
  })
);

// Payload size limits to prevent DoS attacks
app.use(express.json({ limit: '50kb' }));
app.use(express.urlencoded({ extended: false, limit: '50kb' }));

// Global Rate Limiting: 300 requests per 15 minutes per IP
const globalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many requests from this IP. Please try again later.' },
});
app.use(globalLimiter);

// Specific Contact Form Rate Limiting: 5 submissions per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: 'Too many contact submissions. Please wait 15 minutes before sending another message.' },
});

// Basic email sanitization and validation helper
function isValidEmail(email) {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return typeof email === 'string' && email.length <= 120 && emailRegex.test(email);
}

function sanitizeText(str) {
  if (typeof str !== 'string') return '';
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#x27;')
    .trim();
}

// Health Check Endpoint
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
  });
});

// Secure Contact Form Handler
app.post('/api/contact', contactLimiter, async (req, res) => {
  try {
    const { name, email, subject, message, _honey } = req.body;

    // Anti-Spam Honeypot check: If bot filled hidden field, return fake success
    if (_honey) {
      return res.status(200).json({ success: true, note: 'Processed' });
    }

    // Input Validation
    if (!name || typeof name !== 'string' || name.trim().length === 0 || name.length > 100) {
      return res.status(400).json({ error: 'Valid name is required (max 100 characters).' });
    }

    if (!isValidEmail(email)) {
      return res.status(400).json({ error: 'A valid email address is required.' });
    }

    if (!message || typeof message !== 'string' || message.trim().length === 0 || message.length > 2000) {
      return res.status(400).json({ error: 'Message content is required (max 2000 characters).' });
    }

    const sanitizedName = sanitizeText(name);
    const sanitizedEmail = email.trim().toLowerCase();
    const sanitizedSubject = sanitizeText(subject || 'Portfolio Inquiry');
    const rawMessage = message.trim();

    // Check if SMTP configuration is available
    const hasSmtpConfig = Boolean(
      process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS
    );

    if (!hasSmtpConfig) {
      // Prompt requirement: If SMTP is NOT configured, do NOT pretend the message was sent.
      // Return a clear 503 service-unavailable response and log safe diagnostics server-side.
      console.warn('[Contact Service] SMTP credentials not configured in environment. Rejecting submission with 503.');
      return res.status(503).json({
        error: 'Direct contact messaging is currently offline. Please email Iqra directly at iqra05.azam@gmail.com',
      });
    }

    // If SMTP is configured, dispatch using Nodemailer
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT || '587', 10),
      secure: process.env.SMTP_SECURE === 'true',
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"${sanitizedName} via Portfolio" <${process.env.SMTP_USER}>`,
      replyTo: sanitizedEmail,
      to: RECIPIENT_EMAIL,
      subject: `[Portfolio Contact] ${sanitizedSubject} - ${sanitizedName}`,
      text: `New contact submission from portfolio website:

Name: ${sanitizedName}
Email: ${sanitizedEmail}
Subject: ${sanitizedSubject}
Timestamp: ${new Date().toISOString()}

Message:
${rawMessage}
`,
    });

    return res.status(200).json({ success: true, message: 'Message sent successfully.' });
  } catch (error) {
    // Production errors NEVER leak internal stack traces or environment paths
    console.error('Contact handler error:', error.message || 'Internal failure');
    return res.status(500).json({
      error: 'An internal error occurred while dispatching your message. Please email directly at iqra05.azam@gmail.com.',
    });
  }
});

// Serve frontend static build in production
const distPath = path.join(__dirname, 'dist');
app.use(express.static(distPath, { maxAge: '1d', etag: true }));

// Single Page Application routing fallback
app.use((req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

// Generic safe error handler
app.use((err, req, res, next) => {
  console.error('Unhandled server error:', err.message);
  res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Portfolio server is running securely on port ${PORT}`);
});
