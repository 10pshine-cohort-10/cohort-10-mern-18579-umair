import { useCallback, useEffect, useState } from "react";
import NoteCard from "../components/NoteCard.jsx";
import NoteCardSkeleton from "../components/NoteCardSkeleton.jsx";
import SearchBar from "../components/SearchBar.jsx";
import EmptyState from "../components/EmptyState.jsx";
import ConfirmDialog from "../components/ConfirmDialog.jsx";
import Toast from "../components/Toast.jsx";
import { DownloadIcon } from "../components/icons.jsx";
import { deleteNote, exportNotes, getNotes } from "../api/notesApi.js";
import downloadJsonFile from "../utils/downloadJsonFile.js";
import getErrorMessage from "../utils/getErrorMessage.js";
import styles from "./DashboardPage.module.css";

// How many grey cards to show while notes are loading.
const SKELETON_COUNT = 6;

/**
 * Dashboard: loads the user's notes and shows them in a grid,
 * with search, delete (with a confirm popup and a success message),
 * a loading state, an empty state and an error message with a retry button.
 * @returns {import("react").JSX.Element} The dashboard page.
 */
function DashboardPage() {
  const [notes, setNotes] = useState(
    /** @type {import("../api/notesApi.js").Note[]} */ ([]),
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  // Goes up on "Try again", which runs the effect again.
  const [reloadKey, setReloadKey] = useState(0);
  // Search text from the search bar (already trimmed).
  const [search, setSearch] = useState("");
  // The note the user wants to delete. The confirm popup is open while set.
  const [noteToDelete, setNoteToDelete] = useState(
    /** @type {import("../api/notesApi.js").Note | null} */ (null),
  );
  const [isDeleting, setIsDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");
  // Text of the success message. Empty means no message.
  const [toastMessage, setToastMessage] = useState("");
  // Goes up on each success, so the toast starts a new 3 second timer.
  const [toastId, setToastId] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState("");

  useEffect(() => {
    // Becomes false if the page closes before the request ends,
    // so an old result does not update a closed page.
    let isCurrent = true;

    /**
     * Gets the notes from the backend and saves them in state.
     * @returns {Promise<void>}
     */
    const loadNotes = async () => {
      try {
        const result = await getNotes({ search });
        if (isCurrent) {
          setNotes(result);
          setError("");
        }
      } catch (loadError) {
        if (isCurrent) setError(getErrorMessage(loadError));
      } finally {
        if (isCurrent) setIsLoading(false);
      }
    };

    loadNotes();

    return () => {
      isCurrent = false;
    };
  }, [reloadKey, search]);

  /**
   * Starts a new search. Shows the loading state until the new notes
   * arrive, so an old "No notes" message does not flash.
   * The search bar can send the same text again; then nothing changes.
   * @param {string} value The trimmed search text.
   * @returns {void}
   */
  const handleSearch = useCallback(
    (value) => {
      if (value === search) return;
      setError("");
      setIsLoading(true);
      setSearch(value);
    },
    [search],
  );

  /**
   * Clears the error and loads the notes again.
   * @returns {void}
   */
  const handleRetry = () => {
    setError("");
    setIsLoading(true);
    setReloadKey((key) => key + 1);
  };

  /**
   * Opens the confirm popup for a note.
   * @param {import("../api/notesApi.js").Note} note
   * @returns {void}
   */
  const handleDeleteClick = (note) => {
    setDeleteError("");
    setNoteToDelete(note);
  };

  /**
   * Closes the confirm popup without deleting.
   * @returns {void}
   */
  const handleDeleteCancel = () => {
    setNoteToDelete(null);
    setDeleteError("");
  };

  /**
   * Deletes the note on the backend, then removes it from the list.
   * On error the popup stays open and shows the message.
   * @returns {Promise<void>}
   */
  const handleDeleteConfirm = async () => {
    if (!noteToDelete) return;

    setIsDeleting(true);
    setDeleteError("");

    try {
      await deleteNote(noteToDelete._id);
      setNotes((current) =>
        current.filter((note) => note._id !== noteToDelete._id),
      );
      // Load the list again, so an older request that still has
      // this note is ignored.
      setReloadKey((key) => key + 1);
      setNoteToDelete(null);
      setToastMessage("Note deleted");
      setToastId((id) => id + 1);
    } catch (deleteFailure) {
      setDeleteError(getErrorMessage(deleteFailure));
    } finally {
      setIsDeleting(false);
    }
  };

  /**
   * Hides the success message.
   * @returns {void}
   */
  const handleToastClose = useCallback(() => setToastMessage(""), []);

  /**
   * Downloads all of the user's notes as a notes.json file.
   * @returns {Promise<void>}
   */
  const handleExport = async () => {
    setIsExporting(true);
    setExportError("");

    try {
      const data = await exportNotes();
      downloadJsonFile(data, "notes.json");
      setToastMessage("Notes exported");
      setToastId((id) => id + 1);
    } catch (exportFailure) {
      setExportError(getErrorMessage(exportFailure));
    } finally {
      setIsExporting(false);
    }
  };

  const countText = notes.length === 1 ? "1 note" : `${notes.length} notes`;

  return (
    <>
      <SearchBar onSearch={handleSearch} />

      <header className={styles.header}>
        <div>
          <h1 className={styles.heading}>All notes</h1>
          {/* Always on the page, so screen readers read the new count
              after each search. A live region must exist before its text changes. */}
          <p className={styles.count} role="status">
            {!isLoading && !error ? countText : ""}
          </p>
        </div>
        <button
          type="button"
          className={styles.exportButton}
          onClick={handleExport}
          disabled={isExporting}
        >
          <DownloadIcon />
          {isExporting ? "Exporting..." : "Export notes"}
        </button>
      </header>

      {exportError && (
        <p className={styles.exportError} role="alert">
          {exportError}
        </p>
      )}

      {isLoading && (
        <>
          <p className={styles.srOnly} role="status">
            Loading notes...
          </p>
          <div className={styles.grid}>
            {Array.from({ length: SKELETON_COUNT }, (_, index) => (
              <NoteCardSkeleton key={index} />
            ))}
          </div>
        </>
      )}

      {!isLoading && error && (
        <div className={styles.error} role="alert">
          <span>{error}</span>
          <button type="button" className={styles.retry} onClick={handleRetry}>
            Try again
          </button>
        </div>
      )}

      {!isLoading && !error && notes.length === 0 && (
        <EmptyState search={search} />
      )}

      {!isLoading && !error && notes.length > 0 && (
        <div className={styles.grid}>
          {notes.map((note) => (
            <NoteCard key={note._id} note={note} onDelete={handleDeleteClick} />
          ))}
        </div>
      )}

      <ConfirmDialog
        isOpen={noteToDelete !== null}
        title="Delete this note?"
        message={`"${noteToDelete?.title ?? ""}" will be deleted. This cannot be undone.`}
        confirmText="Delete"
        isBusy={isDeleting}
        error={deleteError}
        onConfirm={handleDeleteConfirm}
        onCancel={handleDeleteCancel}
      />

      {toastMessage && (
        <Toast
          key={toastId}
          message={toastMessage}
          onClose={handleToastClose}
        />
      )}
    </>
  );
}

export default DashboardPage;
