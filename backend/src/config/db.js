const mongoose = require("mongoose");
const logger = require("../utils/logger");

/**
 * connects to MongoDB using MONGODB_URI
 * @returns {Promise<void>}
 */
const connectDB = async () => {
  try {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      throw new Error("MONGODB_URI is not defined");
    }

    await mongoose.connect(uri);
    logger.info("MongoDB connected");
  } catch (error) {
    logger.error(error, "MongoDB connection failed");
    throw error;
  }
};

module.exports = connectDB;