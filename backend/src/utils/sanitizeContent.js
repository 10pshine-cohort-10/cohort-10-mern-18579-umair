const sanitizeHtml = require("sanitize-html");
const AppError = require("./AppError");

const ALLOWED_TAGS = [
  "p",
  "br",
  "hr",
  "h1",
  "h2",
  "h3",
  "strong",
  "b",
  "em",
  "i",
  "u",
  "s",
  "mark",
  "ul",
  "ol",
  "li",
  "blockquote",
  "pre",
  "code",
  "a",
];

/**
 * removes unsafe HTML (like scripts and event handlers) from note content
 * @param {unknown} content
 * @returns {string}
 */
const sanitizeContent = (content) => {
  if (typeof content !== "string") {
    throw new AppError("Content must be text", 400);
  }

  return sanitizeHtml(content, {
    allowedTags: ALLOWED_TAGS,
    // "start" keeps the first number of a numbered list, like <ol start="3">.
    allowedAttributes: { a: ["href"], ol: ["start"] },
    allowedSchemes: ["http", "https", "mailto"],
  });
};

module.exports = sanitizeContent;
