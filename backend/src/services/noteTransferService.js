const mongoose = require("mongoose");
const Note = require("../models/Note");
const ImportRecord = require("../models/ImportRecord");
const AppError = require("../utils/AppError");
const sanitizeContent = require("../utils/sanitizeContent");
const getPlainText = require("../utils/getPlainText");
const hasControlCharacters = require("../utils/hasControlCharacters");

const MAX_IMPORT_NOTES = 100;
const MAX_IMPORT_ID_LENGTH = 100;

/**
 * exports the user's notes
 * @param {string} userId
 * @returns {Promise<{ title: string, content: string }[]>}
 */
const exportNotes = async (userId) => {
  const notes = await Note.find({ owner: userId })
    .select("title content -_id")
    .sort({ updatedAt: -1 })
    .lean();

  return notes;
};

/**
 * saves the notes only if this importId was not used before
 * @param {string} userId
 * @param {string} importId
 * @param {object[]} notes - notes that are already checked
 * @returns {Promise<number>}
 */
const saveImportOnce = async (userId, importId, notes) => {
  // a transaction saves everything or nothing
  return mongoose.connection.transaction(async (session) => {
    const oldImport = await ImportRecord.findOne({
      owner: userId,
      importId,
    }).session(session);

    if (oldImport) {
      return oldImport.count;
    }

    await ImportRecord.create(
      [{ owner: userId, importId, count: notes.length }],
      { session },
    );
    await Note.insertMany(notes, { session });

    return notes.length;
  });
};

/**
 * imports notes for the user, a retry with the same importId adds no copies
 * @param {string} userId
 * @param {unknown} importId
 * @param {unknown} notes
 * @returns {Promise<number>}
 */
const importNotes = async (userId, importId, notes) => {
  if (
    typeof importId !== "string" ||
    !importId ||
    importId.length > MAX_IMPORT_ID_LENGTH
  ) {
    throw new AppError("A valid importId is required", 400);
  }

  if (!Array.isArray(notes) || notes.length === 0) {
    throw new AppError("A non-empty notes array is required", 400);
  }

  if (notes.length > MAX_IMPORT_NOTES) {
    throw new AppError(
      `Cannot import more than ${MAX_IMPORT_NOTES} notes at once`,
      400,
    );
  }

  const validatedNotes = notes.map((note, index) => {
    if (!note || typeof note.title !== "string" || !note.title.trim()) {
      throw new AppError(`Note ${index + 1}: Title is required`, 400);
    }

    const title = note.title.trim();
    const rawContent = note.content ?? "";

    if (typeof rawContent !== "string") {
      throw new AppError(`Note ${index + 1}: Content must be text`, 400);
    }

    const content = sanitizeContent(rawContent);

    if (title.length > 200) {
      throw new AppError(
        `Note ${index + 1}: Title must be 200 characters or less`,
        400,
      );
    }

    if (content.length > 20000) {
      throw new AppError(
        `Note ${index + 1}: Content must be 20000 characters or less`,
        400,
      );
    }

    if (hasControlCharacters(title) || hasControlCharacters(content)) {
      throw new AppError(
        `Note ${index + 1}: Hidden characters are not allowed`,
        400,
      );
    }

    return {
      title,
      content,
      plainText: getPlainText(content),
      owner: userId,
    };
  });

  return saveImportOnce(userId, importId, validatedNotes);
};

module.exports = { exportNotes, importNotes };
