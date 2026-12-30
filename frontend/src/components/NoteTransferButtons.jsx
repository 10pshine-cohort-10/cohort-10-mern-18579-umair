import { useRef, useState } from "react";
import { DownloadIcon, UploadIcon } from "./icons.jsx";
import { exportNotes, importNotes } from "../api/notesApi.js";
import { getToken } from "../api/tokenStorage.js";
import downloadJsonFile from "../utils/downloadJsonFile.js";
import createImportBatches from "../utils/createImportBatches.js";
import readNotesFile from "../utils/readNotesFile.js";
import getErrorMessage from "../utils/getErrorMessage.js";
import styles from "./NoteTransferButtons.module.css";

// Batch ids of a failed import, so a retry does not make copies.
// Kept outside the component, so they stay when the user opens another page.
/** @type {Map<string, string>} */
const savedImportIds = new Map();

/**
 * Import and Export buttons for the dashboard.
 * Export downloads all notes as notes.json.
 * Import reads a notes.json file and adds its notes.
 * @param {object} props
 * @param {(message: string) => void} props.onSuccess Shows a success message.
 * @param {() => void} props.onImported Called after notes were added,
 *   so the list can load again.
 * @returns {import("react").JSX.Element} The buttons and an error message.
 */
function NoteTransferButtons({ onSuccess, onImported }) {
  const [isExporting, setIsExporting] = useState(false);
  const [isImporting, setIsImporting] = useState(false);
  // Text like "Importing 100 of 250...", shown on the Import button.
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  // The hidden file input. The Import button opens it.
  const fileInputRef = useRef(/** @type {HTMLInputElement | null} */ (null));

  /**
   * Downloads all of the user's notes as a notes.json file.
   * @returns {Promise<void>}
   */
  const handleExport = async () => {
    setIsExporting(true);
    setError("");

    try {
      const data = await exportNotes();
      downloadJsonFile(data, "notes.json");
      onSuccess("Notes exported");
    } catch (exportFailure) {
      setError(getErrorMessage(exportFailure));
    } finally {
      setIsExporting(false);
    }
  };

  /**
   * Opens the file picker for Import.
   * @returns {void}
   */
  const handleImportClick = () => {
    setError("");
    fileInputRef.current?.click();
  };

  /**
   * Sends the notes in batches. Stops at the first error.
   * @param {{ title: string, content: string }[]} notes
   * @returns {Promise<void>}
   */
  const sendBatches = async (notes) => {
    const batches = createImportBatches(notes, savedImportIds);
    const startToken = getToken();
    let addedCount = 0;

    try {
      for (const batch of batches) {
        // Stop if the user logged out, so the notes of one user
        // are never added to another account.
        if (getToken() !== startToken) return;

        setProgress(`Importing ${addedCount} of ${notes.length}...`);
        const result = await importNotes(batch.importId, batch.notes);
        addedCount += result.count;
      }

      // All done. The next import is a new one, so it gets new ids.
      savedImportIds.clear();
      onSuccess(
        addedCount === 1 ? "1 note imported" : `${addedCount} notes imported`,
      );
    } catch (importFailure) {
      const message = getErrorMessage(importFailure);
      setError(
        addedCount === 0
          ? message
          : `${addedCount} of ${notes.length} notes were added. Error in the next batch: ${message}`,
      );
    }

    // Load the list again, also after an error. The server can save
    // the notes even when its answer does not reach the browser.
    onImported();
  };

  /**
   * Reads the picked file and imports its notes.
   * @param {import("react").ChangeEvent<HTMLInputElement>} event
   * @returns {Promise<void>}
   */
  const handleImportFile = async (event) => {
    const file = event.target.files?.[0];
    // Clear the input, so the same file can be picked again.
    event.target.value = "";
    if (!file) return;

    // Lock the button before reading, so a slow read cannot start
    // a second import of the same file.
    setIsImporting(true);
    setProgress("Importing...");
    setError("");

    try {
      const notesToImport = await readNotesFile(file);
      await sendBatches(notesToImport);
    } catch (readFailure) {
      setError(/** @type {Error} */ (readFailure).message);
    } finally {
      setIsImporting(false);
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.buttons}>
        <button
          type="button"
          className={styles.button}
          onClick={handleImportClick}
          disabled={isImporting}
        >
          <UploadIcon />
          {isImporting ? progress : "Import notes"}
        </button>
        <button
          type="button"
          className={styles.button}
          onClick={handleExport}
          disabled={isExporting}
        >
          <DownloadIcon />
          {isExporting ? "Exporting..." : "Export notes"}
        </button>
        {/* Hidden. The Import button opens it. */}
        <input
          ref={fileInputRef}
          type="file"
          accept=".json,application/json"
          hidden
          onChange={handleImportFile}
        />
      </div>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default NoteTransferButtons;
