import { Outlet } from "react-router";
import Sidebar from "./Sidebar.jsx";
import styles from "./AppLayout.module.css";

/**
 * Page frame for the dashboard and profile pages:
 * the sidebar on the left and the current page on the right.
 * @returns {import("react").JSX.Element} The layout with the current page.
 */
function AppLayout() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        {/* Shows the child route (Dashboard or Profile). */}
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
