import { useEffect, useState } from "react";
import { getNotes } from "../api/notesApi.js";
import { LogoutIcon } from "../components/icons.jsx";
import useAuth from "../context/useAuth.js";
import styles from "./ProfilePage.module.css";

/**
 * Profile page. It shows the logged-in user's details.
 * @returns {import("react").JSX.Element} The profile page.
 */
function ProfilePage() {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [notesCount, setNotesCount] = useState(
    /** @type {number | null} */ (null),
  );
  const [hasCountError, setHasCountError] = useState(false);

  // Load the notes once to show how many the user has.
  useEffect(() => {
    // isCurrent stops an old request from changing the page after it closes.
    let isCurrent = true;

    /**
     * Gets the notes and saves their count.
     * @returns {Promise<void>}
     */
    const loadCount = async () => {
      try {
        const notes = await getNotes();
        if (isCurrent) {
          setNotesCount(notes.length);
        }
      } catch {
        if (isCurrent) {
          setHasCountError(true);
        }
      }
    };

    loadCount();

    return () => {
      isCurrent = false;
    };
  }, []);

  let countText = "Loading...";
  if (hasCountError) {
    countText = "Could not load";
  } else if (notesCount !== null) {
    countText = String(notesCount);
  }

  /**
   * Logs out. logout() never throws: it clears the user,
   * and ProtectedRoute then sends the user to the log in page.
   * @returns {Promise<void>}
   */
  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
  };

  return (
    <section className={styles.page}>
      <h1 className={styles.title}>Profile</h1>

      <div className={styles.card}>
        {/* Array.from keeps the full first letter, like in the sidebar. */}
        <span className={styles.avatar} aria-hidden="true">
          {Array.from(user.name)[0].toUpperCase()}
        </span>
        <div className={styles.info}>
          <p className={styles.name}>{user.name}</p>
          <p className={styles.email}>{user.email}</p>
        </div>
      </div>

      <div className={styles.stat}>
        <p className={styles.statLabel}>Notes</p>
        <p className={styles.statValue} aria-live="polite">
          {countText}
        </p>
      </div>

      <button
        type="button"
        className={styles.logout}
        onClick={handleLogout}
        disabled={isLoggingOut}
      >
        <LogoutIcon />
        {isLoggingOut ? "Logging out..." : "Log out"}
      </button>
    </section>
  );
}

export default ProfilePage;
