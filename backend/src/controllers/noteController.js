const noteService = require("../services/noteService");
const logger = require("../utils/logger");

/**
 * creates a new note
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const createNote = async (req, res, next) => {
  try {
    const note = await noteService.createNote(req.userId, req.body ?? {});

    logger.info({ noteId: note.id }, "note created");
    res.status(201).json({ note });
  } catch (error) {
    next(error);
  }
};

/**
 * returns the logged-in user's notes, with optional search and date filters
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const getNotes = async (req, res, next) => {
  try {
    const { search, from, to } = req.query;
    const notes = await noteService.getNotes(req.userId, { search, from, to });

    res.status(200).json({ notes });
  } catch (error) {
    next(error);
  }
};

/**
 * returns one note
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const getNoteById = async (req, res, next) => {
  try {
    const note = await noteService.getNoteById(req.userId, req.params.id);

    res.status(200).json({ note });
  } catch (error) {
    next(error);
  }
};

/**
 * updates a note
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const updateNote = async (req, res, next) => {
  try {
    const note = await noteService.updateNote(
      req.userId,
      req.params.id,
      req.body ?? {},
    );

    logger.info({ noteId: note.id }, "note updated");
    res.status(200).json({ note });
  } catch (error) {
    next(error);
  }
};

/**
 * deletes a note
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const deleteNote = async (req, res, next) => {
  try {
    await noteService.deleteNote(req.userId, req.params.id);

    logger.info({ noteId: req.params.id }, "note deleted");
    res.status(200).json({ message: "Note deleted successfully" });
  } catch (error) {
    next(error);
  }
};

module.exports = { createNote, getNotes, getNoteById, updateNote, deleteNote };
