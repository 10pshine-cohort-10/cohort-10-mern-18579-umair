const express = require("express");
const rateLimit = require("express-rate-limit");
const { signup, login } = require("../controllers/authController");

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

router.post("/signup", signup);
router.post("/login", loginLimiter, login);

module.exports = router;