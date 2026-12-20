import styles from "./Logo.module.css";

/**
 * NoteRite logo: a note icon and the app name.
 * Used on dark (navy) backgrounds.
 * @returns {import("react").JSX.Element} The logo.
 */
function Logo() {
  return (
    <div className={styles.logo}>
      <span className={styles.icon}>
        <svg
          aria-hidden="true"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
          <path d="M14 3v6h6" />
          <path d="M8 13h8M8 17h5" />
        </svg>
      </span>
      <span className={styles.name}>NoteRite</span>
    </div>
  );
}

export default Logo;
