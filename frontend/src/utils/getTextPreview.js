// The card shows about 3 lines, so a longer preview is not needed.
const MAX_PREVIEW_LENGTH = 200;

/**
 * Turns note HTML into plain text for the note card preview.
 * DOMParser reads the HTML without running scripts or loading images,
 * and the text is shown as plain text, so this is safe.
 * @param {string} html The note content from the editor.
 * @returns {string} Plain text, at most 200 characters.
 */
function getTextPreview(html) {
  // Add a space after each block, so "<h1>Hi</h1><p>There</p>" becomes "Hi There".
  const spaced = html.replace(/<\/(p|h[1-6]|li|div)>|<br\s*\/?>/gi, " ");
  const doc = new DOMParser().parseFromString(spaced, "text/html");
  const text = doc.body.textContent ?? "";

  // Join extra spaces and new lines into one space.
  return text.replace(/\s+/g, " ").trim().slice(0, MAX_PREVIEW_LENGTH);
}

export default getTextPreview;
