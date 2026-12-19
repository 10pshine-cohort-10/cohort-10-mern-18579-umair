const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const requestLogger = require("./middlewares/requestLogger");
const notFound = require("./middlewares/notFound");
const errorHandler = require("./middlewares/errorHandler");
const authRoutes = require("./routes/authRoutes");
const noteRoutes = require("./routes/noteRoutes");

/** Frontend address that is allowed to call the API (CORS). */
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

/** The import route parses its own JSON body with a larger limit (see noteRoutes). */
const IMPORT_PATH = "/api/notes/import";

/** Default JSON parser for all other routes (Express default limit: 100kb). */
const jsonParser = express.json();

const app = express();

app.use(helmet());
app.use(cors({ origin: CLIENT_URL }));
app.use(requestLogger);

/**
 * Parses JSON bodies with the default parser, except on the import route.
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 * @param {import("express").NextFunction} next
 * @returns {void}
 */
const parseJsonExceptImport = (req, res, next) => {
  // Express route matching ignores case and allows one trailing slash,
  // so the path is compared the same way.
  const path = req.path.toLowerCase().replace(/\/$/, "");

  if (path === IMPORT_PATH) {
    return next();
  }
  return jsonParser(req, res, next);
};

app.use(parseJsonExceptImport);

/**
 * health check route
 * @param {import("express").Request} req
 * @param {import("express").Response} res
 */
app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/notes", noteRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
