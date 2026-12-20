import { useCallback, useEffect, useState } from "react";
import NoteCard from "../components/NoteCard.jsx";
import NoteCardSkeleton from "../components/NoteCardSkeleton.jsx";
import SearchBar from "../components/SearchBar.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { getNotes } from "../api/notesApi.js";
import getErrorMessage from "../utils/getErrorMessage.js";
import styles from "./DashboardPage.module.css";

// How many grey cards to show while notes are loading.
const SKELETON_COUNT = 6;

/**
 * Dashboard: loads the user's notes and shows them in a grid,
 * with search, a loading state, an empty state and an error message
 * with a retry button.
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

  const countText = notes.length === 1 ? "1 note" : `${notes.length} notes`;

  return (
    <>
      <SearchBar onSearch={handleSearch} />

      <header className={styles.header}>
        <h1 className={styles.heading}>All notes</h1>
        {!isLoading && !error && <p className={styles.count}>{countText}</p>}
      </header>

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
            <NoteCard key={note._id} note={note} />
          ))}
        </div>
      )}
    </>
  );
}

export default DashboardPage;
