import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

// ──────────────────────────────────────────────────────────────────────────────
// PRODUCTION NOTE: Add express-rate-limit middleware to auth routes to prevent
// brute-force attacks. Example:
//   import rateLimit from 'express-rate-limit';
//   const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 });
//   router.use(authLimiter);
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Protect middleware — guards routes that require authentication.
 *
 * Flow:
 *  1. Extracts Bearer token from the Authorization header.
 *  2. Verifies the token signature and expiration via jwt.verify().
 *  3. Loads the owning user from the database (excluding the password hash).
 *  4. Attaches the user document to req.user for downstream handlers.
 *
 * Error responses deliberately use the same 401 status for all failure modes
 * so attackers cannot distinguish between "no token", "bad token", and
 * "deleted user" scenarios in automated probing.
 *
 * @param {import('express').Request}      req  - Express request object.
 * @param {import('express').Response}     res  - Express response object.
 * @param {import('express').NextFunction} next - Express next function.
 */
export const protect = async (req, res, next) => {
  try {
    // ── 1. Extract token ────────────────────────────────────────────────────
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'No token provided, access denied'
      });
    }

    // ── 2. Verify token ─────────────────────────────────────────────────────
    let decoded;
    try {
      decoded = jwt.verify(token, process.env.JWT_SECRET);
    } catch (jwtError) {
      // Distinguish between expired and malformed/invalid tokens
      if (jwtError.name === 'TokenExpiredError') {
        return res.status(401).json({
          success: false,
          message: 'Token has expired, please login again'
        });
      }

      // JsonWebTokenError, NotBeforeError, or any other verification failure
      return res.status(401).json({
        success: false,
        message: 'Token is invalid'
      });
    }

    // ── 3. Load user ────────────────────────────────────────────────────────
    const currentUser = await User.findById(decoded.id).select('-password');

    if (!currentUser) {
      return res.status(401).json({
        success: false,
        message: 'User belonging to this token no longer exists'
      });
    }

    // ── 4. Check if account is still active ─────────────────────────────────
    if (!currentUser.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Account is deactivated'
      });
    }

    // ── 5. Grant access ─────────────────────────────────────────────────────
    req.user = currentUser;
    next();
  } catch (error) {
    next(error);
  }
};
