import styles from "./NoteCardSkeleton.module.css";

/**
 * Grey placeholder card shown while notes are loading.
 * It is hidden from screen readers; the page announces "Loading notes" instead.
 * @returns {import("react").JSX.Element} The placeholder card.
 */
function NoteCardSkeleton() {
  return (
    <div className={styles.card} aria-hidden="true">
      <div className={`${styles.line} ${styles.title}`} />
      <div className={styles.line} />
      <div className={styles.line} />
      <div className={`${styles.line} ${styles.short}`} />
    </div>
  );
}

export default NoteCardSkeleton;
