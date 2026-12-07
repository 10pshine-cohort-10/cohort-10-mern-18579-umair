const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");

const PASSWORD_RULE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
const PASSWORD_MESSAGE =
  "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number and a special character";
const SALT_ROUNDS = 10;

/**
 * checks that a value is a non-empty string
 * @param {unknown} value
 * @returns {boolean}
 */
const isFilled = (value) => typeof value === "string" && value.trim() !== "";

/**
 * creates a signed JWT for a user
 * @param {string} userId
 * @returns {string}
 */
const createToken = (userId) => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new AppError("JWT_SECRET is not defined", 500);
  }

  return jwt.sign({ id: userId }, secret, {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });
};

/**
 * returns only the safe user fields (no password)
 * @param {{ _id: { toString(): string }, name: string, email: string }} user
 * @returns {{ id: string, name: string, email: string }}
 */
const toSafeUser = (user) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
});

/**
 * registers a new user
 * @param {{ name: unknown, email: unknown, password: unknown }} data
 * @returns {Promise<{ user: { id: string, name: string, email: string }, token: string }>}
 */
const signup = async ({ name, email, password }) => {
  if (!isFilled(name) || !isFilled(email) || !isFilled(password)) {
    throw new AppError("Name, email and password are required", 400);
  }

  if (!PASSWORD_RULE.test(password)) {
    throw new AppError(PASSWORD_MESSAGE, 400);
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    throw new AppError("Email is already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
    });

    return { user: toSafeUser(user), token: createToken(user._id.toString()) };
  } catch (error) {
    if (error.code === 11000) {
      throw new AppError("Email is already registered", 409);
    }
    throw error;
  }
};

/**
 * logs a user in with email and password
 * @param {{ email: unknown, password: unknown }} data
 * @returns {Promise<{ user: { id: string, name: string, email: string }, token: string }>}
 */
const login = async ({ email, password }) => {
  if (!isFilled(email) || !isFilled(password)) {
    throw new AppError("Email and password are required", 400);
  }

  const user = await User.findOne({ email: email.toLowerCase().trim() }).select(
    "+password",
  );
  const isMatch = user ? await bcrypt.compare(password, user.password) : false;

  if (!isMatch) {
    throw new AppError("Invalid email or password", 401);
  }

  return { user: toSafeUser(user), token: createToken(user._id.toString()) };
};

module.exports = { signup, login };
