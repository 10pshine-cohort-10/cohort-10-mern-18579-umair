import { useContext } from "react";
import AuthContext from "./authContext.js";

/**
 * Gives the auth context. Must be used inside AuthProvider.
 * @returns {import("./authContext.js").AuthValue} The user and auth actions.
 */
function useAuth() {
  const value = useContext(AuthContext);
  if (!value) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return value;
}

export default useAuth;
