const sanitizeHtml = require("sanitize-html");

const ALLOWED_TAGS = [
  "p", "br", "hr",
  "h1", "h2", "h3",
  "strong", "b", "em", "i", "u", "s", "mark",
  "ul", "ol", "li",
  "blockquote", "pre", "code",
  "a",
];

/**
 * removes unsafe HTML (like scripts and event handlers) from note content
 * @param {unknown} content
 * @returns {unknown}
 */
const sanitizeContent = (content) => {
  if (typeof content !== "string") {
    return content;
  }

  return sanitizeHtml(content, {
    allowedTags: ALLOWED_TAGS,
    allowedAttributes: { a: ["href"] },
    allowedSchemes: ["http", "https", "mailto"],
  });
};

module.exports = sanitizeContent;