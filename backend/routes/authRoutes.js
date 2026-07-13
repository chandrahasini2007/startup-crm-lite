import express from 'express';
import { body } from 'express-validator';
import { register, login, getProfile, updateProfile } from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';

const router = express.Router();

// ──────────────────────────────────────────────────────────────────────────────
// PRODUCTION NOTE: Apply express-rate-limit to these public routes to prevent
// credential-stuffing and brute-force attacks:
//   import rateLimit from 'express-rate-limit';
//   const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
//   router.use('/login',    authLimiter);
//   router.use('/register', authLimiter);
// ──────────────────────────────────────────────────────────────────────────────

// ── Validation rule sets ────────────────────────────────────────────────────

/** Validation rules applied to the registration endpoint. */
const registerRules = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
    .isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
];

/** Validation rules applied to the login endpoint. */
const loginRules = [
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email address')
    .normalizeEmail(),
  body('password')
    .notEmpty().withMessage('Password is required')
];

/** Validation rules applied to the profile update endpoint. */
const updateProfileRules = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('newPassword')
    .optional()
    .isLength({ min: 6 }).withMessage('New password must be at least 6 characters'),
  body('currentPassword')
    .optional()
    .notEmpty().withMessage('Current password cannot be empty')
];

// ── Route definitions ───────────────────────────────────────────────────────

/**
 * @route   POST /api/auth/register
 * @desc    Create a new user account and issue a JWT
 * @access  Public
 */
router.post('/register', validate(registerRules), register);

/**
 * @route   POST /api/auth/login
 * @desc    Authenticate user credentials and issue a JWT
 * @access  Public
 */
router.post('/login', validate(loginRules), login);

/**
 * @route   GET /api/auth/profile
 * @desc    Retrieve the currently authenticated user's profile
 * @access  Private
 */
router.get('/profile', protect, getProfile);

/**
 * @route   PUT /api/auth/profile
 * @desc    Update the authenticated user's name or password
 * @access  Private
 */
router.put('/profile', protect, validate(updateProfileRules), updateProfile);

/**
 * @route   GET /api/auth/me
 * @desc    Alias for /profile — kept for backward compatibility
 * @access  Private
 */
router.get('/me', protect, getProfile);

export default router;
