const mongoose = require("mongoose");
const Note = require("../models/Note");
const AppError = require("../utils/AppError");
const sanitizeContent = require("../utils/sanitizeContent");
const getPlainText = require("../utils/getPlainText");
const { searchFilter, dateFilter } = require("../utils/noteFilters");

/**
 * finds a note that belongs to the user
 * @param {string} userId
 * @param {string} noteId
 * @returns {Promise<import("../types").NoteDoc>}
 */
const findUserNote = async (userId, noteId) => {
  if (!mongoose.isValidObjectId(noteId)) {
    throw new AppError("Note not found", 404);
  }

  const note = await Note.findOne({ _id: noteId, owner: userId });

  if (!note) {
    throw new AppError("Note not found", 404);
  }

  return note;
};

/**
 * creates a new note for the user
 * @param {string} userId
 * @param {{ title?: string, content?: string }} data
 * @returns {Promise<import("../types").NoteDoc>}
 */
const createNote = async (userId, { title, content }) => {
  const safeContent = sanitizeContent(content ?? "");

  return Note.create({
    title,
    content: safeContent,
    plainText: getPlainText(safeContent),
    owner: userId,
  });
};

/**
 * gets the user's notes, latest first, with optional search and date filters
 * @param {string} userId
 * @param {{ search?: unknown, from?: unknown, to?: unknown }} [filters]
 * @returns {Promise<import("../types").NoteDoc[]>}
 */
const getNotes = async (userId, { search, from, to } = {}) => {
  const query = {
    owner: userId,
    ...searchFilter(search),
    ...dateFilter(from, to),
  };

  return Note.find(query).sort({ updatedAt: -1 });
};

/**
 * gets one note of the user
 * @param {string} userId
 * @param {string} noteId
 * @returns {Promise<import("../types").NoteDoc>}
 */
const getNoteById = async (userId, noteId) => {
  return findUserNote(userId, noteId);
};

/**
 * updates the title and/or content of a note
 * @param {string} userId
 * @param {string} noteId
 * @param {{ title?: string, content?: string }} data
 * @returns {Promise<import("../types").NoteDoc>}
 */
const updateNote = async (userId, noteId, { title, content }) => {
  if (title === undefined && content === undefined) {
    throw new AppError("Nothing to update", 400);
  }

  const note = await findUserNote(userId, noteId);

  if (title !== undefined) {
    note.title = title;
  }
  if (content !== undefined) {
    note.content = sanitizeContent(content ?? "");
    note.plainText = getPlainText(note.content);
  }

  return note.save();
};

/**
 * deletes a note of the user
 * @param {string} userId
 * @param {string} noteId
 * @returns {Promise<void>}
 */
const deleteNote = async (userId, noteId) => {
  const note = await findUserNote(userId, noteId);
  await note.deleteOne();
};

module.exports = { createNote, getNotes, getNoteById, updateNote, deleteNote };
