const notFound = (req, res, next) => {
  res.status(404);
  next(new Error(`Route not found: ${req.originalUrl}`));
};

const errorHandler = (error, req, res, next) => {
  const statusCode = error.statusCode || (res.statusCode === 200 ? 500 : res.statusCode);

  if (error.message === "CORS origin is not allowed.") {
    return res.status(403).json({ message: error.message });
  }

  if (error.code === 11000) {
    return res.status(409).json({ message: "A record with that unique value already exists." });
  }

  return res.status(statusCode).json({
    message: error.message || "Server error.",
    ...(process.env.NODE_ENV !== "production" && { stack: error.stack }),
  });
};

export { errorHandler, notFound };
