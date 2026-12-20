import Logo from "./Logo.jsx";
import styles from "./AuthLayout.module.css";

/**
 * Layout for the log in and sign up pages: a navy panel with the app
 * features on the left, and a white card for the form on the right.
 * @param {{ children: import("react").ReactNode }} props
 * @returns {import("react").JSX.Element} The page layout.
 */
function AuthLayout({ children }) {
  return (
    <div className={styles.layout}>
      <aside className={styles.panel}>
        <Logo />

        <div className={styles.intro}>
          <p className={styles.heading}>
            Your notes, <span className={styles.highlight}>organised</span> and
            safe.
          </p>

          <ul className={styles.features}>
            <li className={styles.feature}>
              <span className={styles.featureIcon} aria-hidden="true">
                B
              </span>
              <span>
                <strong className={styles.featureTitle}>
                  Rich text editor
                </strong>
                Headings and bold text.
              </span>
            </li>
            <li className={styles.feature}>
              <span className={styles.featureIcon} aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="M20 20l-3.5-3.5" />
                </svg>
              </span>
              <span>
                <strong className={styles.featureTitle}>Search</strong>
                Find a note by its words.
              </span>
            </li>
            <li className={styles.feature}>
              <span className={styles.featureIcon} aria-hidden="true">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 4v12M7 11l5 5 5-5" />
                  <path d="M5 20h14" />
                </svg>
              </span>
              <span>
                <strong className={styles.featureTitle}>Export</strong>
                Download your notes as a JSON file.
              </span>
            </li>
          </ul>
        </div>

        <p className={styles.footer}>10Pearls Shine Internship · Cohort 10</p>
      </aside>

      <main className={styles.main}>
        <div className={styles.card}>{children}</div>
      </main>
    </div>
  );
}

export default AuthLayout;
