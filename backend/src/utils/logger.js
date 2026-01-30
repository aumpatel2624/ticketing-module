/**
 * Logger Utility
 * Simple logging for development and production
 */

const LOG_LEVELS = {
  DEBUG: 0,
  INFO: 1,
  WARN: 2,
  ERROR: 3
};

const currentLogLevel = LOG_LEVELS[process.env.LOG_LEVEL || 'INFO'];

class Logger {
  debug(message, data = {}) {
    if (currentLogLevel <= LOG_LEVELS.DEBUG) {
      console.log(`[DEBUG] ${new Date().toISOString()} - ${message}`, data);
    }
  }

  info(message, data = {}) {
    if (currentLogLevel <= LOG_LEVELS.INFO) {
      console.log(`[INFO] ${new Date().toISOString()} - ${message}`, data);
    }
  }

  warn(message, data = {}) {
    if (currentLogLevel <= LOG_LEVELS.WARN) {
      console.warn(`[WARN] ${new Date().toISOString()} - ${message}`, data);
    }
  }

  error(message, error = {}) {
    if (currentLogLevel <= LOG_LEVELS.ERROR) {
      console.error(`[ERROR] ${new Date().toISOString()} - ${message}`, error);
    }
  }
}

module.exports = new Logger();
