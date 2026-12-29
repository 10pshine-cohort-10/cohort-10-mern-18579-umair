const express = require("express");
const rateLimit = require("express-rate-limit");
const protect = require("../middlewares/protect");
const { signup, login, getMe, logout } = require("../controllers/authController");

/** @type {import("express").Router} */
const router = express.Router();

/** @type {import("express").RequestHandler} */
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many login attempts, please try again after 15 minutes" },
});

/** @type {import("express").RequestHandler} */
const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: "Too many accounts created, please try again after an hour" },
});

router.post("/signup", signupLimiter, signup);
router.post("/login", loginLimiter, login);
router.get("/me", protect, getMe);
router.post("/logout", protect, logout);

module.exports = router;