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

/** @type {import("express").Router} */
const router = express.Router();

router.use(protect);

router.post("/", createNote);
router.get("/", getNotes);
router.get("/export", exportNotes);
router.post("/import", importNotes);
router.get("/:id", getNoteById);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);

module.exports = router;
