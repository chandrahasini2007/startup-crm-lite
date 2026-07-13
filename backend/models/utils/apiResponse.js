/**
 * Helper to send a consistent success response.
 * 
 * @param {import('express').Response} res - Express response object.
 * @param {any} data - Payload data to include in response.
 * @param {string} message - Descriptive success message.
 * @param {number} statusCode - HTTP status code (defaults to 200).
 * @returns {import('express').Response} Express JSON response.
 */
export const successResponse = (res, data, message, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data
  });
};

/**
 * Helper to send a consistent error response.
 * 
 * @param {import('express').Response} res - Express response object.
 * @param {string} message - Error description/message.
 * @param {number} statusCode - HTTP status code (defaults to 500).
 * @param {any} errors - Validation errors or raw error details.
 * @returns {import('express').Response} Express JSON response.
 */
export const errorResponse = (res, message, statusCode = 500, errors = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    errors
  });
};

/**
 * Helper to send a consistent paginated success response.
 * 
 * @param {import('express').Response} res - Express response object.
 * @param {Array} data - Paginated data array.
 * @param {number} total - Total count of records across all pages.
 * @param {number} page - Current page number.
 * @param {number} limit - Items per page.
 * @returns {import('express').Response} Express JSON response.
 */
export const paginatedResponse = (res, data, total, page, limit) => {
  const pages = Math.ceil(total / limit) || 1;
  return res.status(200).json({
    success: true,
    data,
    pagination: {
      total,
      page,
      limit,
      pages
    }
  });
};
