const sanitizeHtml = require("sanitize-html");

// these tags start a new line, so the words around them must not join
const LINE_TAGS = /<\/?(p|br|hr|h[1-3]|ul|ol|li|blockquote|pre)\b[^>]*>/g;

/**
 * gets only the visible text of a note, used for search
 * @param {string} content - note HTML that is already sanitized
 * @returns {string}
 */
const getPlainText = (content) => {
  const spacedContent = content.replace(LINE_TAGS, " ");

  const text = sanitizeHtml(spacedContent, {
    allowedTags: [],
    allowedAttributes: {},
  });

  // sanitize-html keeps these 4 characters encoded, "&amp;" must be last
  return text
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
};

module.exports = getPlainText;