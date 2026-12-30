// tab and new lines are normal in a note, so they are allowed
const ALLOWED_CHARACTERS = ["\t", "\n", "\r"];

/**
 * checks if a text has hidden characters like \u0001
 * @param {string} text
 * @returns {boolean}
 */
const hasControlCharacters = (text) => {
  for (const character of text) {
    // codes 0-31 and 127-159 are hidden characters, not letters
    const code = character.charCodeAt(0);
    const isHidden = code < 32 || (code >= 127 && code <= 159);

    if (isHidden && !ALLOWED_CHARACTERS.includes(character)) {
      return true;
    }
  }

  return false;
};

module.exports = hasControlCharacters;
