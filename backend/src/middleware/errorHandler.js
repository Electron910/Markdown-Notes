const { error } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  console.error(`[ERROR] ${err.message}`, err.stack);

  if (err.name === 'JsonWebTokenError') {
    return error(res, 'Invalid token', 401);
  }

  if (err.name === 'TokenExpiredError') {
    return error(res, 'Token expired', 401);
  }

  if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
    return error(res, 'Resource already exists', 409);
  }

  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';

  return error(res, message, statusCode);
};

const notFound = (req, res) => {
  return error(res, `Route ${req.method} ${req.path} not found`, 404);
};

module.exports = { errorHandler, notFound };