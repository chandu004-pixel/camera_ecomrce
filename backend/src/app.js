const express = require('express');
const { configureSecurityHeaders, corsOptions } = require('./middleware/security');
const { errorHandler, AppError } = require('./middleware/errorHandler');
const logger = require('./utils/logger');

// Initialize Express App
const app = express();

// 1. Security Headers & CORS
app.use(configureSecurityHeaders);
app.use(corsOptions());

// 2. Request Parsers & Body Size Limits
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// 3. HTTP Request Logging Middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    logger.info(`${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`);
  });
  next();
});

// 4. API Health Endpoint
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Aura API Gateway operational',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    version: '1.0.0',
  });
});

// Legacy Endpoint Compatibility
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'The backend is alive and well!',
  });
});

// 5. Handle Unhandled Routes (404)
app.all('*', (req, res, next) => {
  next(new AppError(`Cannot find ${req.originalUrl} on this server`, 404));
});

// 6. Global Error Handling Middleware
app.use(errorHandler);

module.exports = app;
