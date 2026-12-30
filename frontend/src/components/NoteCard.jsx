import { Link } from "react-router";
import { PencilIcon, TrashIcon } from "./icons.jsx";
import formatDate from "../utils/formatDate.js";
import getTextPreview from "../utils/getTextPreview.js";
import styles from "./NoteCard.module.css";

/**
 * One note in the dashboard grid: title, a short text preview,
 * the last update date, an edit link and a delete button.
 * @param {{
 *   note: import("../api/notesApi.js").Note,
 *   onDelete: (note: import("../api/notesApi.js").Note) => void,
 * }} props
 * @returns {import("react").JSX.Element} The note card.
 */
function NoteCard({ note, onDelete }) {
  const editPath = `/notes/${note._id}/edit`;
  const preview = getTextPreview(note.content);
  const previewClass = preview
    ? styles.preview
    : `${styles.preview} ${styles.empty}`;

  return (
    <article className={styles.card}>
      <h2 className={styles.title}>
        <Link to={editPath} className={styles.titleLink}>
          {note.title}
        </Link>
      </h2>

      <p className={previewClass}>{preview || "No text yet"}</p>

      <footer className={styles.footer}>
        <time dateTime={note.updatedAt} className={styles.date}>
          {formatDate(note.updatedAt)}
        </time>
        <div className={styles.actions}>
          <Link
            to={editPath}
            className={styles.iconButton}
            aria-label={`Edit ${note.title}`}
            title="Edit note"
          >
            <PencilIcon />
          </Link>
          <button
            type="button"
            className={`${styles.iconButton} ${styles.deleteButton}`}
            onClick={() => onDelete(note)}
            aria-label={`Delete ${note.title}`}
            title="Delete note"
          >
            <TrashIcon />
          </button>
        </div>
      </footer>
    </article>
  );
}

export default NoteCard;
