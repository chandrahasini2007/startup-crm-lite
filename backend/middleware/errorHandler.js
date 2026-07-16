import { errorResponse } from '../utils/apiResponse.js';

/**
 * Global Express error handling middleware.
 * Detects Mongoose, MongoDB, and JWT validation errors, and normalizes
 * response shapes using standard status codes and formats.
 * 
 * @param {any} err - The error object thrown.
 * @param {import('express').Request} req - Express request object.
 * @param {import('express').Response} res - Express response object.
 * @param {import('express').NextFunction} next - Express next function.
 */
const errorHandler = (err, req, res, _next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Server error';
  let errors = null;

  // Handle Mongoose Validation Errors (e.g. required field missing, minlength/maxlength fails)
  if (err.name === 'ValidationError') {
    statusCode = 400;
    message = 'Validation Failed';
    errors = {};
    // Build field-by-field key-value error map
    Object.keys(err.errors).forEach((key) => {
      errors[key] = err.errors[key].message;
    });
  }

  // Handle Mongoose Cast Errors (e.g. invalid ObjectId format in request params)
  else if (err.name === 'CastError') {
    statusCode = 404;
    message = 'Resource not found';
  }

  // Handle MongoDB Duplicate Key Code 11000 (e.g. unique fields like email)
  else if (err.code === 11000) {
    statusCode = 409;
    message = 'Email already exists';
    
    // Dynamically check duplicate field if needed, but per request it returns 'Email already exists'
    if (err.keyValue) {
      errors = err.keyValue;
    }
  }

  // Handle JWT Malformed / Invalid Signature error
  else if (err.name === 'JsonWebTokenError') {
    statusCode = 401;
    message = 'Invalid token. Please log in again.';
  }

  // Handle JWT Expiration error
  else if (err.name === 'TokenExpiredError') {
    statusCode = 401;
    message = 'Your token has expired. Please log in again.';
  }

  // Log error stack trace in development mode for debugging
  if (process.env.NODE_ENV === 'development') {
    console.error('errorHandler Middleware Catch:', err);
    
    // In development mode, append the stack trace to the JSON response
    return res.status(statusCode).json({
      success: false,
      message,
      errors,
      stack: err.stack
    });
  }

  // In production mode, standard formatted error is returned without leaks
  return errorResponse(res, message, statusCode, errors);
};

export default errorHandler;
