import { useState } from "react";
import { Link, NavLink } from "react-router";
import Logo from "./Logo.jsx";
import { LogoutIcon, NotesIcon, PlusIcon, UserIcon } from "./icons.jsx";
import useAuth from "../context/useAuth.js";
import styles from "./Sidebar.module.css";

/**
 * Gives the class for a sidebar link. The current page gets an extra class.
 * @param {{ isActive: boolean }} state Given by NavLink.
 * @returns {string} The class names.
 */
const getLinkClass = ({ isActive }) =>
  isActive ? `${styles.link} ${styles.active}` : styles.link;

/**
 * Navy sidebar on the dashboard and profile pages:
 * logo, New note, page links and the user card with log out.
 * @returns {import("react").JSX.Element} The sidebar.
 */
function Sidebar() {
  const { user, logout } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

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
    <aside className={styles.sidebar}>
      <Logo />

      <Link to="/notes/new" className={styles.newNote}>
        <PlusIcon />
        New note
      </Link>

      <nav className={styles.nav} aria-label="Main">
        {/* "end" stops "/" from also matching "/profile". */}
        <NavLink to="/" end className={getLinkClass}>
          <NotesIcon />
          All notes
        </NavLink>
        <NavLink to="/profile" className={getLinkClass}>
          <UserIcon />
          Profile
        </NavLink>
      </nav>

      <div className={styles.userCard}>
        <span className={styles.avatar} aria-hidden="true">
          {Array.from(user.name)[0].toUpperCase()}
        </span>
        <div className={styles.userInfo}>
          <p className={styles.userName}>{user.name}</p>
          <p className={styles.userEmail}>{user.email}</p>
        </div>
        <button
          type="button"
          className={styles.logout}
          onClick={handleLogout}
          disabled={isLoggingOut}
          aria-label="Log out"
          title="Log out"
        >
          <LogoutIcon />
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
