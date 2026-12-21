import apiClient from "./apiClient.js";

/**
 * A user as returned by the backend.
 * @typedef {object} User
 * @property {string} id
 * @property {string} name
 * @property {string} email
 */

/**
 * Creates a new account.
 * @param {{ name: string, email: string, password: string }} data
 * @returns {Promise<{ user: User, token: string }>} The new user and a token.
 */
export const signup = async (data) => {
  const response = await apiClient.post("/auth/signup", data);
  return response.data;
};

/**
 * Logs in with email and password.
 * @param {{ email: string, password: string }} data
 * @returns {Promise<{ user: User, token: string }>} The user and a token.
 */
export const login = async (data) => {
  const response = await apiClient.post("/auth/login", data);
  return response.data;
};

/**
 * Gets the logged-in user. The token is added by the api client.
 * @returns {Promise<User>} The logged-in user.
 */
export const getMe = async () => {
  const response = await apiClient.get("/auth/me");
  return response.data.user;
};

/**
 * Tells the backend that the user logged out.
 * @returns {Promise<void>}
 */
export const logout = async () => {
  await apiClient.post("/auth/logout");
};
