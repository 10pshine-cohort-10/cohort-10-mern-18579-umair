const express = require("express");
const protect = require("../middlewares/protect");
const {
  createNote,
  getNotes,
  getNoteById,
  updateNote,
  deleteNote,
} = require("../controllers/noteController");

const {
  exportNotes,
  importNotes,
} = require("../controllers/noteTransferController");

/**
 * Max JSON body size for import. Enough for 100 full-size notes
 * (200 + 20000 characters each) as written by our export and JSON.stringify,
 * which keep Urdu and other letters as UTF-8 instead of \u escapes.
 * Kept at 5mb on purpose, so one request cannot use too much memory.
 */
const IMPORT_BODY_LIMIT = "5mb";

/** @type {import("express").Router} */
const router = express.Router();

router.use(protect);

router.post("/", createNote);
router.get("/", getNotes);
router.get("/export", exportNotes);
router.post("/import", express.json({ limit: IMPORT_BODY_LIMIT }), importNotes);
router.get("/:id", getNoteById);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

module.exports = router;
