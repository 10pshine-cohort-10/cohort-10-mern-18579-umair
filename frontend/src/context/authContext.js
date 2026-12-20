import { createContext } from "react";

/**
 * What the auth context gives to components.
 * @typedef {object} AuthValue
 * @property {import("../api/authApi.js").User | null} user The logged-in user, or null.
 * @property {boolean} isLoading True while a saved token is being checked.
 * @property {(email: string, password: string) => Promise<void>} login
 * @property {(name: string, email: string, password: string) => Promise<void>} signup
 * @property {() => Promise<void>} logout
 */

/** @type {import("react").Context<AuthValue | null>} */
const AuthContext = createContext(null);

export default AuthContext;
