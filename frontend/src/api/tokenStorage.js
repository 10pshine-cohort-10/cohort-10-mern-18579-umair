/** Key used to save the login token in the browser. */
const TOKEN_KEY = "noterite_token";

/** Backup copy of the token, used when the browser blocks localStorage. */
let memoryToken = null;

/** True when saving or removing in localStorage failed, so the memory copy is the real one. */
let useMemoryOnly = false;

/**
 * Reads the saved token.
 * @returns {string | null} The token, or null if the user is not logged in.
 */
export const getToken = () => {
  if (useMemoryOnly) {
    return memoryToken;
  }
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return memoryToken;
  }
};

/**
 * Saves the token after login or signup.
 * @param {string} token
 * @returns {void}
 */
export const saveToken = (token) => {
  memoryToken = token;
  try {
    localStorage.setItem(TOKEN_KEY, token);
    useMemoryOnly = false;
  } catch {
    // Storage is blocked, so only the memory copy is used.
    useMemoryOnly = true;
  }
};

/**
 * Removes the token on logout or when it is not valid.
 * @returns {void}
 */
export const removeToken = () => {
  memoryToken = null;
  try {
    localStorage.removeItem(TOKEN_KEY);
  } catch {
    // Removing failed, but an old token may still be saved there.
    // Use only the memory copy (now empty) until a later save works.
    useMemoryOnly = true;
  }
};
