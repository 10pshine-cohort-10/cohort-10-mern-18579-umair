// tab and new lines are normal in a note, so they are allowed
const ALLOWED_CHARACTERS = ["\t", "\n", "\r"];

/**
 * checks if a text has hidden characters like \u0001
 * @param {string} text
 * @returns {boolean}
 */
const hasControlCharacters = (text) => {
  for (const character of text) {
    // normal letters start from code 32 (space), hidden ones are below it
    const isHidden = character.charCodeAt(0) < 32;

    if (isHidden && !ALLOWED_CHARACTERS.includes(character)) {
      return true;
    }
  }

  return false;
};

module.exports = hasControlCharacters;