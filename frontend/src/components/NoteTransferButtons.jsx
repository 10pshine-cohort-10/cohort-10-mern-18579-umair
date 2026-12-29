import { useRef, useState } from "react";
import { DownloadIcon, UploadIcon } from "./icons.jsx";
import { exportNotes, importNotes } from "../api/notesApi.js";
import downloadJsonFile from "../utils/downloadJsonFile.js";
import readNotesFile from "../utils/readNotesFile.js";
import getErrorMessage from "../utils/getErrorMessage.js";
import styles from "./NoteTransferButtons.module.css";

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
   * Reads the picked file and sends its notes to the backend.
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
    setError("");

    try {
      let notesToImport;
      try {
        notesToImport = await readNotesFile(file);
      } catch (readFailure) {
        setError(/** @type {Error} */ (readFailure).message);
        return;
      }

      const result = await importNotes(notesToImport);
      onSuccess(
        result.count === 1
          ? "1 note imported"
          : `${result.count} notes imported`,
      );
      onImported();
    } catch (importFailure) {
      setError(getErrorMessage(importFailure));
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
          {isImporting ? "Importing..." : "Import notes"}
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
