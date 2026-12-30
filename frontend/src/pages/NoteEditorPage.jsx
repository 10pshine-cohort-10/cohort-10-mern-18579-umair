import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import DOMPurify from "dompurify";
import RichTextEditor from "../components/RichTextEditor.jsx";
import { AlertIcon, ArrowLeftIcon } from "../components/icons.jsx";
import { createNote, getNote, updateNote } from "../api/notesApi.js";
import getErrorMessage from "../utils/getErrorMessage.js";
import styles from "./NoteEditorPage.module.css";

// Same title limit as the backend.
const MAX_TITLE_LENGTH = 200;

/**
 * Note editor. Without an id it creates a new note.
 * With an id it loads that note and saves the changes.
 * @param {{ id: string | undefined }} props
 * @returns {import("react").JSX.Element} The note editor.
 */
function NoteEditor({ id }) {
  const isEditing = Boolean(id);
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [titleError, setTitleError] = useState("");
  const [loadError, setLoadError] = useState("");
  const [saveError, setSaveError] = useState("");
  const [isLoading, setIsLoading] = useState(isEditing);
  const [isSaving, setIsSaving] = useState(false);
  // False after this page closes, so a slow save does not move
  // the user away from a page they opened later.
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    // A new note has nothing to load.
    if (!id) return;

    // Becomes false if the page closes before the request ends.
    let isCurrent = true;

    /**
     * Loads the note to edit and puts it in the form.
     * @returns {Promise<void>}
     */
    const loadNote = async () => {
      try {
        const note = await getNote(id);
        if (!isCurrent) return;
        setTitle(note.title);
        // The backend already cleans the HTML. DOMPurify cleans it again
        // before it goes into the editor, as a second safety check.
        setContent(DOMPurify.sanitize(note.content));
      } catch (error) {
        if (isCurrent) setLoadError(getErrorMessage(error));
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    loadNote();

    return () => {
      isCurrent = false;
    };
  }, [id]);

  /**
   * Checks the title, then creates or updates the note
   * and goes back to the dashboard.
   * @param {import("react").FormEvent<HTMLFormElement>} event
   * @returns {Promise<void>}
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      setTitleError("Title is required");
      return;
    }

    setSaveError("");
    setIsSaving(true);

    try {
      const data = { title: trimmedTitle, content };
      if (isEditing) {
        await updateNote(id, data);
      } else {
        await createNote(data);
      }
      if (isMountedRef.current) navigate("/");
    } catch (error) {
      if (!isMountedRef.current) return;
      const message = getErrorMessage(error);
      // Title errors from the backend show under the title.
      if (message.startsWith("Title")) {
        setTitleError(message);
      } else {
        setSaveError(message);
      }
      setIsSaving(false);
    }
  };

  const titleClass = titleError
    ? `${styles.titleInput} ${styles.titleInputError}`
    : styles.titleInput;

  return (
    <form className={styles.page} onSubmit={handleSubmit} noValidate>
      <header className={styles.topBar}>
        {/* Shows where the user is: All notes / New note */}
        <div className={styles.breadcrumb}>
          <Link to="/" className={styles.back}>
            <ArrowLeftIcon />
            All notes
          </Link>
          <span className={styles.separator} aria-hidden="true">
            /
          </span>
          <h1 className={styles.pageTitle}>
            {isEditing ? "Edit note" : "New note"}
          </h1>
        </div>

        <div className={styles.actions}>
          <Link to="/" className={styles.cancel}>
            Cancel
          </Link>
          <button
            type="submit"
            className={styles.save}
            disabled={isSaving || isLoading || Boolean(loadError)}
          >
            {isSaving ? "Saving..." : "Save note"}
          </button>
        </div>
      </header>

      <main className={styles.main}>
        {isLoading && (
          <p className={styles.message} role="status">
            Loading note...
          </p>
        )}

        {loadError && (
          <p className={styles.formError} role="alert">
            {loadError}
          </p>
        )}

        {/* The editor reads its content only once, so it starts after the note loads. */}
        {!isLoading && !loadError && (
          <>
            <input
              className={titleClass}
              type="text"
              placeholder="Note title"
              aria-label="Note title"
              aria-required="true"
              aria-invalid={titleError ? "true" : undefined}
              aria-describedby={titleError ? "title-error" : undefined}
              maxLength={MAX_TITLE_LENGTH}
              readOnly={isSaving}
              value={title}
              onChange={(event) => {
                setTitle(event.target.value);
                setTitleError("");
              }}
              // Enter in the title should not save the note by mistake.
              onKeyDown={(event) => {
                if (event.key === "Enter") event.preventDefault();
              }}
            />
            {titleError && (
              <p id="title-error" className={styles.fieldError} role="alert">
                <AlertIcon />
                {titleError}
              </p>
            )}

            <RichTextEditor
              content={content}
              onChange={setContent}
              readOnly={isSaving}
            />

            {saveError && (
              <p className={styles.formError} role="alert">
                {saveError}
              </p>
            )}
          </>
        )}
      </main>
    </form>
  );
}

/**
 * Note editor page. The key makes React start a fresh editor when the
 * URL moves to another note (or to a new note), so no old title or text
 * stays in the form.
 * @returns {import("react").JSX.Element} The note editor page.
 */
function NoteEditorPage() {
  const { id } = useParams();
  return <NoteEditor key={id ?? "new"} id={id} />;
}

export default NoteEditorPage;
