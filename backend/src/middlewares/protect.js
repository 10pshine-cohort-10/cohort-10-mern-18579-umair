const jwt = require("jsonwebtoken");
const AppError = require("../utils/AppError");
const logger = require("../utils/logger");

/**
 * allows the request only if it has a valid JWT
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} _res
 * @param {import("express").NextFunction} next
 * @returns {void}
 */
const protect = (req, _res, next) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    return next(new AppError("JWT_SECRET is not defined", 500));
  }

  const [scheme, token] = (req.headers.authorization || "")
    .split(" ")
    .filter(Boolean);

  if (scheme?.toLowerCase() !== "bearer" || !token) {
    return next(new AppError("Not authorized, please log in", 401));
  }

  try {
    const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });

    if (typeof payload !== "object" || typeof payload.id !== "string") {
      return next(new AppError("Not authorized, please log in", 401));
    }

    req.userId = payload.id;
    return next();
  } catch (error) {
    logger.debug({ reason: error.message }, "token verification failed");
    return next(new AppError("Not authorized, please log in", 401));
  }
};

module.exports = protect;
