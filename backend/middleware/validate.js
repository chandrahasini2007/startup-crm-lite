import { validationResult } from 'express-validator';

/**
 * Generic validation middleware factory for express-validator.
 *
 * Accepts an array of express-validator validation chains, runs them all
 * against the incoming request, then either:
 *   • returns a 400 JSON response with field-level error details, or
 *   • calls next() to proceed to the route handler.
 *
 * Usage in routes:
 *   import { body } from 'express-validator';
 *   import { validate } from '../middleware/validate.js';
 *
 *   router.post(
 *     '/register',
 *     validate([
 *       body('email').isEmail().withMessage('Must be a valid email'),
 *       body('password').isLength({ min: 6 }).withMessage('Min 6 chars'),
 *     ]),
 *     controller.register
 *   );
 *
 * @param {import('express-validator').ValidationChain[]} validations
 *   Array of express-validator validation chains to execute.
 * @returns {Function} Express middleware function.
 */
export const validate = (validations) => {
  return async (req, res, next) => {
    // Run every validation chain in parallel
    await Promise.all(validations.map((validation) => validation.run(req)));

    // Collect results
    const errors = validationResult(req);

    // No errors — proceed to the controller
    if (errors.isEmpty()) {
      return next();
    }

    // Map raw express-validator errors into a clean { field, message } shape
    const extractedErrors = errors.array().map((err) => ({
      field: err.path,
      message: err.msg
    }));

    return res.status(400).json({
      success: false,
      errors: extractedErrors
    });
  };
};
