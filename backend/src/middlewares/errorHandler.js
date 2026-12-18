const logger = require("../utils/logger");

/**
 * turns an error into a status code and a safe message
 * @param {Error & { statusCode?: number, errors?: Record<string, { name: string, message: string }> }} err
 * @returns {{ statusCode: number, message: string }}
 */
const getErrorDetails = (err) => {
  if (err.name === "ValidationError") {
    const firstError = Object.values(err.errors || {})[0];

    if (!firstError || firstError.name === "CastError") {
      return { statusCode: 400, message: "Invalid data" };
    }

    return { statusCode: 400, message: firstError.message };
  }

  if (err.name === "CastError") {
    return { statusCode: 400, message: "Invalid data" };
  }
  const statusCode = err.statusCode || 500;
  const message = statusCode >= 500 ? "Internal server error" : err.message;

  return { statusCode, message };
};

/**
 * @param {Error & { statusCode?: number }} err
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} _next
 */
const errorHandler = (err, req, res, _next) => {
  const { statusCode, message } = getErrorDetails(err);
  if (statusCode >= 500) {
    logger.error(err, "unexpected error");
  } else {
    logger.warn({ statusCode, path: req.originalUrl.split("?")[0] }, message);
  }
  res.status(statusCode).json({ message });
};

module.exports = errorHandler;
