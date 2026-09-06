// backend/server.js
require('dotenv').config();
const app = require('./src/app');
const logger = require('./src/utils/logger');

const PORT = process.env.PORT || 5001;

// Handle Uncaught Exceptions
process.on('uncaughtException', (err) => {
  logger.error('[UNCAUGHT EXCEPTION] Shutting down server immediately...', { error: err.message, stack: err.stack });
  process.exit(1);
});

// Start HTTP Server
const server = app.listen(PORT, () => {
  logger.info(`⚡ Aura Backend API listening on http://localhost:${PORT} [${process.env.NODE_ENV || 'development'} mode]`);
});

// Handle Unhandled Promise Rejections
process.on('unhandledRejection', (err) => {
  logger.error('[UNHANDLED REJECTION] Shutting down server gracefully...', { error: err.message, stack: err.stack });
  server.close(() => {
    process.exit(1);
  });
});

// Graceful Shutdown Signals (SIGTERM / SIGINT)
const gracefulShutdown = (signal) => {
  logger.info(`Received ${signal}. Gracefully closing HTTP server...`);
  server.close(() => {
    logger.info('HTTP server closed. Exiting process.');
    process.exit(0);
  });

  // Force close after 10 seconds if connections linger
  setTimeout(() => {
    logger.error('Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
};

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));