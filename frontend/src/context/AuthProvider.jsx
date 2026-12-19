import { useEffect, useState } from "react";
import AuthContext from "./authContext.js";
import * as authApi from "../api/authApi.js";
import { TOKEN_KEY } from "../api/apiClient.js";

/**
 * Keeps the logged-in user for the whole app.
 * When the app starts, it checks a saved token with GET /auth/me.
 * @param {{ children: import("react").ReactNode }} props
 * @returns {import("react").JSX.Element} The app wrapped in the auth context.
 */
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(
    Boolean(localStorage.getItem(TOKEN_KEY)),
  );

  useEffect(() => {
    /**
     * Checks the saved token and loads the user.
     * @returns {Promise<void>}
     */
    const loadUser = async () => {
      try {
        const savedUser = await authApi.getMe();
        setUser(savedUser);
      } catch {
        localStorage.removeItem(TOKEN_KEY);
      } finally {
        setIsLoading(false);
      }
    };

    if (localStorage.getItem(TOKEN_KEY)) {
      loadUser();
    }
  }, []);

  /**
   * Saves the token and the user after login or signup.
   * @param {{ user: import("../api/authApi.js").User, token: string }} result
   * @returns {void}
   */
  const saveSession = (result) => {
    localStorage.setItem(TOKEN_KEY, result.token);
    setUser(result.user);
  };

  /**
   * Logs in and saves the session.
   * @param {string} email
   * @param {string} password
   * @returns {Promise<void>}
   */
  const login = async (email, password) => {
    const result = await authApi.login({ email, password });
    saveSession(result);
  };

  /**
   * Creates an account and saves the session.
   * @param {string} name
   * @param {string} email
   * @param {string} password
   * @returns {Promise<void>}
   */
  const signup = async (name, email, password) => {
    const result = await authApi.signup({ name, email, password });
    saveSession(result);
  };

  /**
   * Logs out. The token is removed even if the request fails.
   * @returns {Promise<void>}
   */
  const logout = async () => {
    try {
      await authApi.logout();
    } catch {
      // The token is removed below anyway, so a failed request is not a problem.
    }
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  };

  const value = { user, isLoading, login, signup, logout };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export default AuthProvider;
