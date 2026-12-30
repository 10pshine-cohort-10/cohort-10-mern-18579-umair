const mongoose = require("mongoose");
const hasControlCharacters = require("../utils/hasControlCharacters");

/**
 * makes a rule that rejects hidden control characters
 * @param {string} field - field name for the error message
 * @returns {{ validator: (text: string) => boolean, message: string }}
 */
const noControlCharacters = (field) => ({
  validator: (text) => !hasControlCharacters(text),
  message: `${field} has hidden characters that are not allowed`,
});

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title must be 200 characters or less"],
      validate: noControlCharacters("Title"),
    },
    content: {
      type: String,
      default: "",
      maxlength: [20000, "Content must be 20000 characters or less"],
      validate: noControlCharacters("Content"),
    },
    // visible text of the content, used only for search
    plainText: {
      type: String,
      select: false,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      // keeps plainText out of the API responses
      transform: (_doc, note) => {
        delete note.plainText;
        return note;
      },
    },
  },
);

noteSchema.index({ owner: 1, updatedAt: -1 });

const Note = mongoose.model("Note", noteSchema);

module.exports = Note;
