import { Link } from "react-router";
import { PlusIcon } from "./icons.jsx";
import styles from "./EmptyState.module.css";

/**
 * Shown when the notes list is empty. With a search it says nothing
 * matched; without a search it invites the user to create a first note.
 * @param {{ search: string }} props
 * @returns {import("react").JSX.Element} The empty state box.
 */
function EmptyState({ search }) {
  if (search) {
    return (
      <div className={styles.box} role="status">
        <h2 className={styles.title}>No notes match "{search}"</h2>
        <p className={styles.text}>Try other words, or clear the search.</p>
      </div>
    );
  }

  return (
    <div className={styles.box} role="status">
      <h2 className={styles.title}>No notes yet</h2>
      <p className={styles.text}>Your notes will show here.</p>
      <Link to="/notes/new" className={styles.create}>
        <PlusIcon />
        Create a note
      </Link>
    </div>
  );
}

export default EmptyState;
