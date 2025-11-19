require('dotenv').config();
const path = require('path');
const fs = require('fs');
const express = require('express');
const helmet = require('helmet');
const morgan = require('morgan');

const createLimiter = require('./middleware/rateLimit');
const riskRouter = require('./routes/risk');
const logger = require('./services/logger');

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure data directory exists
const dataDir = process.env.DATA_DIR || path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

// Middleware
app.use(helmet());
app.use(express.json());
app.use(morgan('combined', { stream: logger.stream }));

// Static files
app.use(express.static(path.join(__dirname, 'public')));

// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok', ts: new Date().toISOString() }));

// Apply rate limiter
app.use('/api', createLimiter());

// API routes
app.use('/api/risk-score', riskRouter);

// 404 handler
app.use((req, res) => res.status(404).json({ code: 'NOT_FOUND', message: 'Route not found' }));

// Error handler
app.use((err, req, res, next) => {
  logger.error('Unhandled error', { err });
  res.status(err.status || 500).json({ code: 'ERR_INTERNAL', message: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  logger.info(`Server running on port ${PORT}`);
  console.log(`Server running on port ${PORT}`);
});
