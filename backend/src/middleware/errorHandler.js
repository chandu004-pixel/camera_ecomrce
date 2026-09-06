const logger = require('../utils/logger');

/**
 * Custom Operational Error Class
 */
class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = true;

    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Higher-order async handler wrapper to eliminate try-catch boilerplate
 */
const catchAsync = (fn) => {
  return (req, res, next) => {
    fn(req, res, next).catch(next);
  };
};

/**
 * Centralized Global Error Handling Middleware
 */
const errorHandler = (err, req, res, next) => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || 'error';

  logger.error(`[API Error] ${req.method} ${req.originalUrl} - Status: ${err.statusCode} - Message: ${err.message}`, {
    stack: err.stack,
    ip: req.ip,
  });

  if (process.env.NODE_ENV === 'development') {
    return res.status(err.statusCode).json({
      status: err.status,
      error: err,
      message: err.message,
      stack: err.stack,
    });
  }

  // Production response: do not leak detailed error internals for non-operational errors
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message,
    });
  }

  // Programming or unknown errors: log and return generic message
  return res.status(500).json({
    status: 'error',
    message: 'Internal server error. Please try again later.',
  });
};

module.exports = {
  AppError,
  catchAsync,
  errorHandler,
};
