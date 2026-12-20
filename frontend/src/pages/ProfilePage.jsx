import useAuth from "../context/useAuth.js";
import styles from "./ProfilePage.module.css";

/**
 * Profile page. It shows the logged-in user's details.
 * @returns {import("react").JSX.Element} The profile page.
 */
function ProfilePage() {
  const { user } = useAuth();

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
    </section>
  );
}

export default ProfilePage;
