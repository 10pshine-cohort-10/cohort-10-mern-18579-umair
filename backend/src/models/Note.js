const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title must be 200 characters or less"],
    },
    content: {
      type: String,
      default: "",
      maxlength: [20000, "Content must be 20000 characters or less"],
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

noteSchema.index({ owner: 1, updatedAt: -1 });

/** @type {import("mongoose").Model<any>} */
const Note = mongoose.model("Note", noteSchema);

module.exports = Note;