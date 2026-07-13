import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

// ──────────────────────────────────────────────────────────────────────────────
// HELPER — JWT TOKEN GENERATOR
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Signs and returns a JSON Web Token embedding the user's database ID.
 *
 * @param {string|import('mongoose').Types.ObjectId} userId - The _id of the user document.
 * @returns {string} Signed JWT string.
 */
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// ──────────────────────────────────────────────────────────────────────────────
// ROUTE HANDLERS
// ──────────────────────────────────────────────────────────────────────────────

/**
 * @desc    Register a new user account
 * @route   POST /api/auth/register
 * @access  Public
 *
 * Steps:
 *  1. Check if a user with the supplied email already exists.
 *  2. Create a new User document (password is auto-hashed by pre-save hook).
 *  3. Issue a signed JWT.
 *  4. Return 201 with the token and the sanitised user object (no password).
 */
export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;

    // ── Duplicate-email guard ───────────────────────────────────────────────
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'Email already exists'
      });
    }

    // ── Create user (password hashed by pre-save middleware) ─────────────────
    const user = await User.create({ name, email, password });

    // ── Issue token ─────────────────────────────────────────────────────────
    const token = generateToken(user._id);

    // toJSON override strips password automatically
    return res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Authenticate user and issue JWT
 * @route   POST /api/auth/login
 * @access  Public
 *
 * Security notes:
 *  • The error message "Invalid credentials" is intentionally vague —
 *    it never reveals whether the email or the password was wrong.
 *  • The password field has `select: false` on the schema, so we must
 *    explicitly request it with `.select('+password')`.
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // ── Find user and explicitly include the password hash ──────────────────
    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // ── Verify password ─────────────────────────────────────────────────────
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // ── Check if account is active ──────────────────────────────────────────
    if (!user.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Account is deactivated'
      });
    }

    // ── Issue token ─────────────────────────────────────────────────────────
    const token = generateToken(user._id);

    // toJSON override strips password automatically
    return res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Return the currently authenticated user's profile
 * @route   GET /api/auth/profile
 * @access  Private (requires protect middleware)
 *
 * req.user is already populated by the protect middleware with password excluded.
 */
export const getProfile = async (req, res, next) => {
  try {
    return res.status(200).json({
      success: true,
      user: req.user
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update the authenticated user's profile
 * @route   PUT /api/auth/profile
 * @access  Private (requires protect middleware)
 *
 * Allowed updates:
 *  • name  — always editable.
 *  • password — only if the caller also supplies the correct currentPassword.
 *
 * Email changes are intentionally excluded here because a production app should
 * require a verification flow (send confirmation link to the new address).
 */
export const updateProfile = async (req, res, next) => {
  try {
    // Re-fetch user with password so we can verify currentPassword if needed
    const user = await User.findById(req.user._id).select('+password');

    if (!user) {
      return res.status(404).json({
        success: false,
        message: 'User not found'
      });
    }

    // ── Update name ─────────────────────────────────────────────────────────
    if (req.body.name) {
      user.name = req.body.name;
    }

    // ── Update password (requires current password verification) ─────────────
    if (req.body.newPassword) {
      // Caller must supply their current password for verification
      if (!req.body.currentPassword) {
        return res.status(400).json({
          success: false,
          message: 'Current password is required to set a new password'
        });
      }

      const isCurrentValid = await user.comparePassword(req.body.currentPassword);
      if (!isCurrentValid) {
        return res.status(401).json({
          success: false,
          message: 'Current password is incorrect'
        });
      }

      // Assign new password — pre-save hook will hash it automatically
      user.password = req.body.newPassword;
    }

    // ── Persist changes ─────────────────────────────────────────────────────
    await user.save();

    // toJSON override strips password automatically
    return res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      user
    });
  } catch (error) {
    next(error);
  }
};
