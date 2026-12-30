require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("../config/db");
const Note = require("../models/Note");
const getPlainText = require("../utils/getPlainText");
const logger = require("../utils/logger");

/**
 * adds plainText to old notes that do not have it yet
 * @returns {Promise<number>} how many notes were updated
 */
const fillPlainText = async () => {
  const missing = { plainText: { $exists: false } };
  let count = 0;

  for await (const note of Note.find(missing).select("content").lean()) {
    const result = await Note.updateOne(
      { _id: note._id, ...missing },
      { $set: { plainText: getPlainText(note.content ?? "") } },
      // keeps the old updatedAt, so the notes stay in the same order
      { timestamps: false },
    );
    count += result.modifiedCount;
  }

  return count;
};

/**
 * connects to the database, fills the notes, then disconnects
 * @returns {Promise<void>}
 */
const run = async () => {
  try {
    await connectDB();
    const count = await fillPlainText();
    logger.info(`plainText added to ${count} notes`);
  } catch (error) {
    logger.error(error, "failed to fill plainText");
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

run();