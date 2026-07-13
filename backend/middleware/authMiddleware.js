import jwt from 'jsonwebtoken';
import { User } from '../models/User.js';

/**
 * Middleware to protect routes by validating incoming JWT token in headers.
 * Attaches the authenticated user to the request object (req.user).
 * 
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next middleware function.
 * @returns {Promise<void>}
 */
export const protect = async (req, res, next) => {
  let token;

  // Check for Token in the Authorization Header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Extract token from Bearer scheme
      token = req.headers.authorization.split(' ')[1];

      // Decode and verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find user from decoded payload (excluding password in query)
      req.user = await User.findById(decoded.id).select('-password');
      
      if (!req.user) {
        return res.status(401).json({
          success: false,
          message: 'Not authorized, user not found'
        });
      }

      if (!req.user.isActive) {
        return res.status(401).json({
          success: false,
          message: 'Not authorized, account is inactive'
        });
      }

      next();
    } catch (error) {
      next(error);
    }
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized, no token provided'
    });
  }
};

/**
 * Middleware to authorize access to specific roles.
 * Must be executed after the protect middleware to ensure req.user exists.
 * 
 * @param {...string} roles - The list of roles authorized to access the route.
 * @returns {Function} Express middleware handler.
 */
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(500).json({
        success: false,
        message: 'Authorization check failed due to missing user authentication context'
      });
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden: User role '${req.user.role}' is not authorized to access this resource`
      });
    }

    next();
  };
};
