/** Key used to save the login token in the browser. */
const TOKEN_KEY = "noterite_token";

/** Backup copy of the token, used when the browser blocks localStorage. */
let memoryToken = null;

/**
 * Reads the saved token.
 * @returns {string | null} The token, or null if the user is not logged in.
 */
export const getToken = () => {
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
  } catch {
    // Storage is blocked, so only the memory copy is used.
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
    // Storage is blocked, so there is nothing saved to remove.
  }
};
