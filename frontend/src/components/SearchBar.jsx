import { useEffect, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "./icons.jsx";
import styles from "./SearchBar.module.css";

// Wait this long after the last key press before searching,
// so we send one request instead of one request per letter.
const SEARCH_DELAY_MS = 300;

// Same limit as the backend (noteFilters.js).
const MAX_SEARCH_LENGTH = 100;

/**
 * Search box for notes. It waits until the user stops typing,
 * then sends the trimmed text to the parent.
 * @param {{ onSearch: (search: string) => void }} props
 * @returns {import("react").JSX.Element} The search bar.
 */
function SearchBar({ onSearch }) {
  const [text, setText] = useState("");
  /** @type {import("react").RefObject<HTMLInputElement | null>} */
  const inputRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => onSearch(text.trim()), SEARCH_DELAY_MS);

    // A new key press cancels the old timer.
    return () => clearTimeout(timer);
  }, [text, onSearch]);

  /**
   * Empties the box, shows all notes again and keeps focus in the box.
   * @returns {void}
   */
  const handleClear = () => {
    setText("");
    onSearch("");
    inputRef.current?.focus();
  };

  /**
   * Escape key clears the search, like in most apps.
   * @param {import("react").KeyboardEvent<HTMLInputElement>} event
   * @returns {void}
   */
  const handleKeyDown = (event) => {
    if (event.key === "Escape" && text) handleClear();
  };

  return (
    <div className={styles.searchBar} role="search">
      <SearchIcon />
      <input
        ref={inputRef}
        type="text"
        className={styles.input}
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Search notes"
        aria-label="Search notes"
        maxLength={MAX_SEARCH_LENGTH}
      />
      {text && (
        <button
          type="button"
          className={styles.clear}
          onClick={handleClear}
          aria-label="Clear search"
        >
          <CloseIcon />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
