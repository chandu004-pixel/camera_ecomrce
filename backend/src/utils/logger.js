/**
 * Production Logging Utility
 * Uses Winston formatting with console and error stream support.
 * Falls back gracefully to structured console loggers if winston is missing.
 */
let logger;

try {
  const winston = require('winston');
  
  logger = winston.createLogger({
    level: process.env.LOG_LEVEL || 'info',
    format: winston.format.combine(
      winston.format.timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }),
      winston.format.errors({ stack: true }),
      winston.format.splat(),
      winston.format.json()
    ),
    defaultMeta: { service: 'aura-backend-api' },
    transports: [
      new winston.transports.Console({
        format: winston.format.combine(
          winston.format.colorize(),
          winston.format.printf(({ timestamp, level, message, service, stack }) => {
            return `[${timestamp}] [${level}] (${service}): ${message}${stack ? `\n${stack}` : ''}`;
          })
        ),
      }),
    ],
  });
} catch (e) {
  // Graceful fallback logger
  logger = {
    info: (msg, meta = {}) => console.log(`[INFO] ${new Date().toISOString()}: ${msg}`, Object.keys(meta).length ? meta : ''),
    warn: (msg, meta = {}) => console.warn(`[WARN] ${new Date().toISOString()}: ${msg}`, Object.keys(meta).length ? meta : ''),
    error: (msg, meta = {}) => console.error(`[ERROR] ${new Date().toISOString()}: ${msg}`, Object.keys(meta).length ? meta : ''),
  };
}

module.exports = logger;
