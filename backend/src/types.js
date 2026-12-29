/**
 * an Express request after the protect middleware has added the user id
 * @typedef {import("express").Request & { userId?: string }} AuthRequest
 */

/**
 * a saved note from the database
 * @typedef {import("mongoose").HydratedDocument<{ title: string, content: string, plainText?: string, owner: import("mongoose").Types.ObjectId }>} NoteDoc
 */

module.exports = {};