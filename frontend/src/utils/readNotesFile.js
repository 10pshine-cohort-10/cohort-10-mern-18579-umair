/**
 * Reads a backup file and returns its notes.
 * The file must look like an export file: { "notes": [ ... ] }.
 * @param {File} file The file the user picked.
 * @returns {Promise<{ title: string, content: string }[]>} The notes in the file.
 * @throws {Error} When the file cannot be read, is not valid JSON or has no notes.
 */
async function readNotesFile(file) {
  let text;
  try {
    text = await file.text();
  } catch {
    throw new Error("Could not read this file.");
  }

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    throw new Error("This file is not valid JSON.");
  }

  if (!data || !Array.isArray(data.notes)) {
    throw new Error('This file has no "notes" list.');
  }

  if (data.notes.length === 0) {
    throw new Error("This file has no notes.");
  }

  return data.notes;
}

export default readNotesFile;
