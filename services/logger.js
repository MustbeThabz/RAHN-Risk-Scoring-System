const { createLogger, format, transports } = require('winston');
const path = require('path');

const logPath = process.env.AUDIT_LOG_PATH || path.join(__dirname, '..', 'data', 'audit.log');

const logger = createLogger({
  level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
  format: format.combine(
    format.timestamp(),
    format.errors({ stack: true }),
    format.json()
  ),
  transports: [
    new transports.Console(),
    new transports.File({ filename: logPath })
  ],
  exitOnError: false
});

logger.stream = {
  write: (message) => logger.info(message.trim())
};

module.exports = logger;
