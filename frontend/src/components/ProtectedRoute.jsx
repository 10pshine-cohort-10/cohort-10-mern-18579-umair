import { Navigate, Outlet } from "react-router";
import useAuth from "../context/useAuth.js";
import styles from "./ProtectedRoute.module.css";

/**
 * Guards the pages that need a logged-in user.
 * Waits for the saved session check, then shows the page
 * or sends the user to the log in page.
 * @returns {import("react").JSX.Element} The protected page, a loading message or a redirect.
 */
function ProtectedRoute() {
  const { user, isLoading } = useAuth();

  // The saved token is still being checked with GET /auth/me.
  if (isLoading) {
    return (
      <p className={styles.loading} role="status">
        Loading...
      </p>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Shows the child route (Dashboard, Editor or Profile).
  return <Outlet />;
}

export default ProtectedRoute;
