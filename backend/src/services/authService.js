const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const mongoose = require("mongoose");

const PASSWORD_RULE = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
const PASSWORD_MESSAGE =
  "Password must be at least 8 characters and include an uppercase letter, a lowercase letter, a number and a special character";
const MAX_PASSWORD_BYTES = 72;
const SALT_ROUNDS = 10;
const MIN_NAME_LENGTH = 2;
const MAX_NAME_LENGTH = 50;
// \p{L} matches a letter in any language (English, Urdu, and others).
const NAME_HAS_LETTER = /\p{L}/u;
// Simple email check: text, then @, then a domain with a dot.
// Example: name@example.com
const EMAIL_RULE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Longest email allowed. Checked before EMAIL_RULE, so a very long
// text cannot make the regex slow.
const MAX_EMAIL_LENGTH = 254;

/**
 * checks that a value is a non-empty string
 * @param {unknown} value
 * @returns {boolean}
 */
const isFilled = (value) => typeof value === "string" && value.trim() !== "";

/**
 * bcrypt only uses the first 72 bytes, so longer passwords are rejected
 * @param {string} password
 * @returns {boolean}
 */
const isTooLong = (password) =>
  Buffer.byteLength(password, "utf8") > MAX_PASSWORD_BYTES;

/**
 * returns the JWT secret or throws if it is missing
 * @returns {string}
 */
const getJwtSecret = () => {
  const secret = process.env.JWT_SECRET;

  if (!secret) {
    throw new AppError("JWT_SECRET is not defined", 500);
  }

  return secret;
};

/**
 * creates a signed JWT for a user
 * @param {string} userId
 * @returns {string}
 */
const createToken = (userId) =>
  jwt.sign({ id: userId }, getJwtSecret(), {
    expiresIn: process.env.JWT_EXPIRES_IN || "1h",
  });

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
  getJwtSecret();

  if (!isFilled(name) || !isFilled(email) || !isFilled(password)) {
    throw new AppError("Name, email and password are required", 400);
  }

  if (isTooLong(password)) {
    throw new AppError("Password must be at most 72 bytes", 400);
  }

  if (!PASSWORD_RULE.test(password)) {
    throw new AppError(PASSWORD_MESSAGE, 400);
  }

  const trimmedName = name.trim();

  if (
    trimmedName.length < MIN_NAME_LENGTH ||
    trimmedName.length > MAX_NAME_LENGTH
  ) {
    throw new AppError("Name must be 2 to 50 characters", 400);
  }

  if (!NAME_HAS_LETTER.test(trimmedName)) {
    throw new AppError("Name must contain letters", 400);
  }

  const normalizedEmail = email.toLowerCase().trim();
  
  if (normalizedEmail.length > MAX_EMAIL_LENGTH) {
    throw new AppError("Email must be at most 254 characters", 400);
  }

  if (!EMAIL_RULE.test(normalizedEmail)) {
    throw new AppError("Email must be like name@example.com", 400);
  }

  const existingUser = await User.findOne({ email: normalizedEmail });

  if (existingUser) {
    throw new AppError("Email is already registered", 409);
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);

  const user = new User({
    name: trimmedName,
    email: normalizedEmail,
    password: hashedPassword,
  });
  const token = createToken(user._id.toString());

  try {
    await user.save();

    return { user: toSafeUser(user), token };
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

  if (isTooLong(password)) {
    throw new AppError("Invalid email or password", 401);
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

/**
 * finds a user by id
 * @param {string} userId
 * @returns {Promise<{ id: string, name: string, email: string }>}
 */
const getUserById = async (userId) => {
  if (!mongoose.isValidObjectId(userId)) {
    throw new AppError("User not found", 404);
  }

  const user = await User.findById(userId);

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return toSafeUser(user);
};

module.exports = { signup, login, getUserById };
