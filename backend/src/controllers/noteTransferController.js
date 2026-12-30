const noteTransferService = require("../services/noteTransferService");
const logger = require("../utils/logger");

/**
 * exports the user's notes
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const exportNotes = async (req, res, next) => {
  try {
    const notes = await noteTransferService.exportNotes(req.userId);

    logger.info({ count: notes.length }, "notes exported");

    res.attachment("notes.json");
    res.status(200).json({ notes });
  } catch (error) {
    next(error);
  }
};

/**
 * imports notes for the user
 * @param {import("../types").AuthRequest} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {Promise<void>}
 */
const importNotes = async (req, res, next) => {
  try {
    const count = await noteTransferService.importNotes(
      req.userId,
      req.body?.importId,
      req.body?.notes,
    );

    logger.info({ count }, "notes imported");

    res.status(201).json({
      message: "Notes imported successfully",
      count,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { exportNotes, importNotes };
