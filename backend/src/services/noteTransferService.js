const Note = require("../models/Note");
const AppError = require("../utils/AppError");
const sanitizeContent = require("../utils/sanitizeContent");
const getPlainText = require("../utils/getPlainText");

const MAX_IMPORT_NOTES = 100;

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
 * imports notes for the user
 * @param {string} userId
 * @param {unknown} notes
 * @returns {Promise<number>}
 */
const importNotes = async (userId, notes) => {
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

    return {
      title,
      content,
      plainText: getPlainText(content),
      owner: userId,
    };
  });

  const importedNotes = await Note.insertMany(validatedNotes);

  return importedNotes.length;
};

module.exports = { exportNotes, importNotes };
