/**
 * Centralized error handling middleware
 */
function errorHandler(err, req, res, next) {
  console.error(`[Error] ${err.message}`, err.stack);

  // Validation errors
  if (err.type === 'validation') {
    return res.status(400).json({
      error: err.message,
      details: err.details || null
    });
  }

  // Duplicate entry
  if (err.message?.includes('UNIQUE constraint failed')) {
    return res.status(409).json({
      error: 'A record with this information already exists.'
    });
  }

  // Default to 500
  res.status(err.status || 500).json({
    error: process.env.NODE_ENV === 'production' 
      ? 'Internal server error' 
      : err.message
  });
}

/**
 * 404 handler for unknown routes
 */
function notFoundHandler(req, res) {
  res.status(404).json({ error: `Route ${req.method} ${req.path} not found` });
}

module.exports = { errorHandler, notFoundHandler };
