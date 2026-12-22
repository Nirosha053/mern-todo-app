// Runs when no route matches the request
const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found: ${req.originalUrl}`));
};

// Central error handler: every error ends up here
const errorHandler = (err, req, res, next) => {
  let status = res.statusCode && res.statusCode !== 200 ? res.statusCode : 500;
  let message = err.message;

  // Invalid MongoDB ID format
  if (err.name === "CastError") {
    status = 400;
    message = "Invalid task ID";
  }

  // Mongoose validation error (e.g. missing title)
  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors).map((e) => e.message).join(", ");
  }

  res.status(status).json({ message });
};

module.exports = { notFound, errorHandler };
