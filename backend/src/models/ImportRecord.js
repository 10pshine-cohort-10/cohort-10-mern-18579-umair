const mongoose = require("mongoose");

const ONE_DAY_IN_SECONDS = 24 * 60 * 60;

// remembers a finished import, so a retry does not add the same notes again
const importRecordSchema = new mongoose.Schema({
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  importId: {
    type: String,
    required: true,
  },
  count: {
    type: Number,
    required: true,
  },
  // MongoDB deletes the record by itself after one day
  createdAt: {
    type: Date,
    default: Date.now,
    expires: ONE_DAY_IN_SECONDS,
  },
});

importRecordSchema.index({ owner: 1, importId: 1 }, { unique: true });

const ImportRecord = mongoose.model("ImportRecord", importRecordSchema);

module.exports = ImportRecord;