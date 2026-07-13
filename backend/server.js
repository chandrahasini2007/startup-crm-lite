import dns from 'dns';
// Set stable DNS resolvers to ensure atlas database cluster connection resolves correctly
dns.setServers(['8.8.8.8', '1.1.1.1']);

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import mongoose from 'mongoose';

import connectDB from './config/database.js';
import errorHandler from './middleware/errorHandler.js';
import authRoutes from './routes/authRoutes.js';
import leadRoutes from './routes/leadRoutes.js';

// Load environment variables from .env file
dotenv.config();

// ── 1. ENVIRONMENT VALIDATION ON STARTUP ─────────────────────────────────────
/**
 * Ensures that vital environmental variables are configured before initialization.
 * Exits with process.exit(1) if any required vars are missing to prevent deploying misconfigured apps.
 */
const checkRequiredEnvVars = () => {
  const REQUIRED_VARS = ['MONGODB_URI', 'JWT_SECRET'];
  const missingVars = REQUIRED_VARS.filter((key) => !process.env[key]);

  if (missingVars.length > 0) {
    console.error(
      `\x1b[31m[FATAL STARTUP ERROR] Missing required environment variables: ${missingVars.join(', ')}\x1b[0m`
    );
    process.exit(1);
  }
};

// Check env requirements prior to database connection
checkRequiredEnvVars();

// Establish database connection
connectDB();

const app = express();

// Enable trust proxy so Express knows it is behind a reverse proxy (like Render, Heroku)
// and reads the correct client IP address from the 'X-Forwarded-For' header.
app.set('trust proxy', 1);

// ── 2. REQUEST LOGGING BY ENVIRONMENT ────────────────────────────────────────
const MODE = process.env.NODE_ENV || 'development';
// In production, 'combined' formats contain full apache/nginx details. In development, 'dev' format is concise/colored.
app.use(morgan(MODE === 'production' ? 'combined' : 'dev'));

// ── 3. CORS CONFIGURATION ────────────────────────────────────────────────────
// Allow:
//  - Any localhost port (local dev with Vite)
//  - Any *.vercel.app subdomain (Vercel preview & production deployments)
//  - The explicit FRONTEND_URL env var (custom domains / other platforms)

const allowedOriginPatterns = [
  /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/,   // any localhost port
  /^https:\/\/[a-z0-9-]+-hasini31\.vercel\.app$/,  // Vercel deployments for this team
  /^https:\/\/startup-crm-lite.*\.vercel\.app$/,   // all startup-crm-lite Vercel URLs
];

app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (curl, Postman, mobile apps, SSR)
      if (!origin) return callback(null, true);

      // Check against explicit FRONTEND_URL env var
      const frontendUrl = process.env.FRONTEND_URL?.trim();
      if (frontendUrl && origin === frontendUrl) {
        return callback(null, true);
      }

      // Check against allowed patterns
      if (allowedOriginPatterns.some((pattern) => pattern.test(origin))) {
        return callback(null, true);
      }

      callback(new Error(`CORS policy: Origin ${origin} is not allowed`));
    },
    credentials: true
  })
);


// Security Headers: helmet sets security-related HTTP headers
app.use(helmet());

// ── 4. RATE LIMITING ─────────────────────────────────────────────────────────
// General rate limiter: 500 requests per 15 minutes per real client IP.
// skipFailedRequests means only successful responses count against the limit.
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 500,
  skipFailedRequests: true,
  skip: () => process.env.NODE_ENV !== 'production',
  message: {
    success: false,
    message: 'Too many requests, please try again later.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Auth rate limiter: 100 attempts per 15 minutes per real client IP.
// skipFailedRequests: false — we do want failed login attempts to count.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  skipFailedRequests: false,
  skip: () => process.env.NODE_ENV !== 'production',
  message: {
    success: false,
    message: 'Too many auth attempts. Please try again in 15 minutes.'
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// Apply general limiter to all API endpoints
app.use('/api/', generalLimiter);

// Apply strict limiter specifically to authentication attempts
app.use('/api/auth/', authLimiter);

// ── 5. MONGODB INJECTION PROTECTION ──────────────────────────────────────────
// express-mongo-sanitize is incompatible with Express 5 (req.query is read-only).
// This lightweight custom middleware sanitizes req.body by stripping any keys that
// start with '$' or contain '.', which are MongoDB operator injection vectors.
const sanitizeObject = (obj) => {
  if (typeof obj !== 'object' || obj === null) return;
  for (const key of Object.keys(obj)) {
    if (key.startsWith('$') || key.includes('.')) {
      delete obj[key];
    } else {
      sanitizeObject(obj[key]); // recurse into nested objects
    }
  }
};
app.use((req, _res, next) => {
  if (req.body) sanitizeObject(req.body);
  next();
});


// Body Parsers: Limit payload size to 10kb to prevent Denial of Service attacks
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true }));

/**
 * Health Check Endpoint
 * @route   GET /api/health
 * @access  Public
 */
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date()
  });
});

// Mount Application Routes
app.use('/api/auth', authRoutes);
app.use('/api/leads', leadRoutes);

// Register the global centralized Error Handler middleware LAST (after mounting routes)
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Start Server Listening
const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT} in ${MODE} mode`);
});

// ── 6. GRACEFUL SHUTDOWN ─────────────────────────────────────────────────────
/**
 * Shuts down the HTTP server and cleans up MongoDB database connections.
 * @param {string} signal - The signal received (SIGINT or SIGTERM)
 */
const handleGracefulShutdown = async (signal) => {
  console.log(`\n[SHUTDOWN] Received ${signal}. Server shutting down gracefully...`);
  
  // Close HTTP server to stop accepting new requests
  server.close(async () => {
    console.log('HTTP server closed.');
    
    try {
      // Disconnect Mongoose from MongoDB cluster
      await mongoose.connection.close();
      console.log('MongoDB connection closed.');
      console.log('Server shutting down gracefully');
      process.exit(0);
    } catch (error) {
      console.error('Error during MongoDB connection close:', error);
      process.exit(1);
    }
  });

  // Timeout safety fallback: Force exit if shutdown takes too long (e.g. 10 seconds)
  setTimeout(() => {
    console.error('Forced shutdown due to timeout.');
    process.exit(1);
  }, 10000);
};

// Intercept SIGINT (Ctrl+C) and SIGTERM (System Termination)
process.on('SIGINT', () => handleGracefulShutdown('SIGINT'));
process.on('SIGTERM', () => handleGracefulShutdown('SIGTERM'));
