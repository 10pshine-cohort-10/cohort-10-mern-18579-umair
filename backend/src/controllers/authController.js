const authService = require("../services/authService");
const logger = require("../utils/logger");

/**
 * handles user sign up
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const signup = async (req, res, next) => {
  try {
    const { user, token } = await authService.signup(req.body ?? {});

    logger.info({ userId: user.id }, "user signed up");
    res.status(201).json({ user, token });
  } catch (error) {
    next(error);
  }
};

/**
 * handles user login
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const login = async (req, res, next) => {
  try {
    const { user, token } = await authService.login(req.body ?? {});

    logger.info({ userId: user.id }, "user logged in");
    res.status(200).json({ user, token });
  } catch (error) {
    next(error);
  }
};

/**
 * returns the logged-in user
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const getMe = async (req, res, next) => {
  try {
    const user = await authService.getUserById(req.userId);

    res.status(200).json({ user });
  } catch (error) {
    next(error);
  }
};

/**
 * logs out the user (the client deletes the token)
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} res
 * @returns {void}
 */
const logout = (req, res) => {
  logger.info({ userId: req.userId }, "user logged out");
  res.status(200).json({ message: "Logged out successfully" });
};

module.exports = { signup, login, getMe, logout };
