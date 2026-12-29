// The card shows about 3 lines, so a longer preview is not needed.
const MAX_PREVIEW_LENGTH = 200;

// Splits text into characters as people see them (an emoji or a flag is one character).
const segmenter = new Intl.Segmenter();

/**
 * Turns note HTML into plain text for the note card preview.
 * DOMParser reads the HTML without running scripts or loading images,
 * and the text is shown as plain text, so this is safe.
 * @param {string} html The note content from the editor.
 * @returns {string} Plain text, at most 200 characters.
 */
function getTextPreview(html) {
  // Replace block tags with a space, so "<h1>Hi</h1><p>There</p>" becomes "Hi There".
  // The list matches the block tags that the backend allows.
  const spaced = html.replace(
    /<\/?(p|br|hr|h[1-6]|ul|ol|li|div|blockquote|pre)\b[^>]*>/gi,
    " ",
  );
  const doc = new DOMParser().parseFromString(spaced, "text/html");
  const text = doc.body.textContent ?? "";

  // Join extra spaces and new lines into one space.
  const cleanText = text.replace(/\s+/g, " ").trim();

  // Cut by whole characters, so emoji and flags are never cut in half.
  const characters = Array.from(
    segmenter.segment(cleanText),
    (part) => part.segment,
  );
  return characters.slice(0, MAX_PREVIEW_LENGTH).join("");
}

export default getTextPreview;
