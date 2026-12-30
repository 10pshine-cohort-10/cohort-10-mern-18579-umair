import apiClient from "./apiClient.js";

/**
 * A note as returned by the backend.
 * @typedef {object} Note
 * @property {string} _id
 * @property {string} owner Id of the user who owns the note.
 * @property {string} title
 * @property {string} content HTML from the rich text editor.
 * @property {string} createdAt
 * @property {string} updatedAt
 */

/**
 * Filters for the notes list. Empty values are not sent.
 * @typedef {object} NoteFilters
 * @property {string} [search] Words to find in the title or content.
 * @property {string} [from] Start date, YYYY-MM-DD.
 * @property {string} [to] End date, YYYY-MM-DD.
 */

/**
 * Gets the logged-in user's notes.
 * @param {NoteFilters} [filters]
 * @returns {Promise<Note[]>} The notes.
 */
export const getNotes = async (filters = {}) => {
  // Keep only filters that have a value.
  // The backend rejects an empty date like "from=".
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value),
  );
  const response = await apiClient.get("/notes", { params });
  return response.data.notes;
};

/**
 * Gets one note.
 * @param {string} id
 * @returns {Promise<Note>} The note.
 */
export const getNote = async (id) => {
  const response = await apiClient.get(`/notes/${id}`);
  return response.data.note;
};

/**
 * Creates a new note.
 * @param {{ title: string, content: string }} data
 * @returns {Promise<Note>} The new note.
 */
export const createNote = async (data) => {
  const response = await apiClient.post("/notes", data);
  return response.data.note;
};

/**
 * Updates a note.
 * @param {string} id
 * @param {{ title: string, content: string }} data
 * @returns {Promise<Note>} The updated note.
 */
export const updateNote = async (id, data) => {
  const response = await apiClient.put(`/notes/${id}`, data);
  return response.data.note;
};

/**
 * Deletes a note.
 * @param {string} id
 * @returns {Promise<void>}
 */
export const deleteNote = async (id) => {
  await apiClient.delete(`/notes/${id}`);
};

/**
 * Gets all of the user's notes for a backup file.
 * @returns {Promise<{ notes: { title: string, content: string }[] }>} The export data.
 */
export const exportNotes = async () => {
  const response = await apiClient.get("/notes/export");
  return response.data;
};

// Import can send up to 100 big notes, so it gets more time
// than the normal 15 second limit.
const IMPORT_TIMEOUT_MS = 60000;

/**
 * Adds notes from a backup file to the user's notes.
 * Sending the same importId again does not add the notes twice.
 * @param {string} importId
 * @param {{ title: string, content: string }[]} notes Up to 100 notes.
 * @returns {Promise<{ message: string, count: number }>} How many notes were added.
 */
export const importNotes = async (importId, notes) => {
  const response = await apiClient.post(
    "/notes/import",
    { importId, notes },
    { timeout: IMPORT_TIMEOUT_MS },
  );
  return response.data;
};
