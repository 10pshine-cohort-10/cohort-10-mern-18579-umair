import { useEffect, useRef, useState } from "react";
import AuthContext from "./authContext.js";
import * as authApi from "../api/authApi.js";
import { getToken, removeToken, saveToken } from "../api/tokenStorage.js";

/**
 * Keeps the logged-in user for the whole app.
 * When the app starts, it checks a saved token with GET /auth/me.
 * @param {{ children: import("react").ReactNode }} props
 * @returns {import("react").JSX.Element} The app wrapped in the auth context.
 */
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(Boolean(getToken()));
  // Goes up on every login, signup and logout, so an older
  // GET /auth/me result can tell that a newer session started.
  const sessionRef = useRef(0);

  useEffect(() => {
    /**
     * Checks the saved token and loads the user.
     * @returns {Promise<void>}
     */
    const loadUser = async () => {
      const startedSession = sessionRef.current;

      try {
        const savedUser = await authApi.getMe();
        // A login, signup or logout happened while waiting. Ignore this old result.
        if (sessionRef.current !== startedSession) return;
        setUser(savedUser);
      } catch (error) {
        if (sessionRef.current !== startedSession) return;
        // Remove the token only when the backend says it is not valid.
        // If the server is down, keep it so the next reload can try again.
        const status = error.response?.status;
        if (status === 401 || status === 404) {
          removeToken();
        }
      } finally {
        setIsLoading(false);
      }
    };

    if (getToken()) {
      loadUser();
    }
  }, []);

  /**
   * Saves the token and the user after login or signup.
   * @param {{ user: import("../api/authApi.js").User, token: string }} result
   * @returns {void}
   */
  const saveSession = (result) => {
    sessionRef.current += 1;
    saveToken(result.token);
    setUser(result.user);
    setIsLoading(false);
  };

  /**
   * Stops an old login or signup from replacing a newer session.
   * @param {number} startedSession The session number when the request started.
   * @returns {void}
   */
  const checkStillCurrent = (startedSession) => {
    if (sessionRef.current !== startedSession) {
      throw new Error("A newer session started. Please try again.");
    }
  };

  /**
   * Logs in and saves the session.
   * @param {string} email
   * @param {string} password
   * @returns {Promise<void>}
   */
  const login = async (email, password) => {
    const startedSession = sessionRef.current;
    const result = await authApi.login({ email, password });
    checkStillCurrent(startedSession);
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
    const startedSession = sessionRef.current;
    const result = await authApi.signup({ name, email, password });
    checkStillCurrent(startedSession);
    saveSession(result);
  };

  /**
   * Logs out. The token is removed even if the request fails,
   * but only if another tab did not log in while we waited.
   * @returns {Promise<void>}
   */
  const logout = async () => {
    sessionRef.current += 1;
    // Remember which token this logout is for.
    const loggedOutToken = getToken();
    try {
      await authApi.logout();
    } catch {
      // The token is removed below anyway, so a failed request is not a problem.
    }
    // If another tab saved a new token meanwhile, keep it.
    if (getToken() === loggedOutToken) {
      removeToken();
    }
    setUser(null);
  };

  const value = { user, isLoading, login, signup, logout };

  return <AuthContext value={value}>{children}</AuthContext>;
}

export default AuthProvider;
