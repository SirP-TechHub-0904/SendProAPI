const { errorResponse } = require("../../shared/responses/apiResponse");

const notFoundHandler = (req, res, next) => {
  return errorResponse(res, `Route not found: ${req.originalUrl}`, 404);
};

const errorHandler = (err, req, res, next) => {
  console.error("ERROR:", err);

  return errorResponse(
    res,
    err.message || "Internal server error",
    err.statusCode || 500
  );
};

module.exports = {
  notFoundHandler,
  errorHandler,
};