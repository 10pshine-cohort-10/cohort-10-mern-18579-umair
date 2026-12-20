import { Link } from "react-router";
import { PencilIcon } from "./icons.jsx";
import formatDate from "../utils/formatDate.js";
import getTextPreview from "../utils/getTextPreview.js";
import styles from "./NoteCard.module.css";

/**
 * One note in the dashboard grid: title, a short text preview,
 * the last update date and an edit link.
 * @param {{ note: import("../api/notesApi.js").Note }} props
 * @returns {import("react").JSX.Element} The note card.
 */
function NoteCard({ note }) {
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
        <Link
          to={editPath}
          className={styles.iconButton}
          aria-label={`Edit ${note.title}`}
          title="Edit note"
        >
          <PencilIcon />
        </Link>
      </footer>
    </article>
  );
}

export default NoteCard;
