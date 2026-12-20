import { useEffect, useRef } from "react";
import styles from "./ConfirmDialog.module.css";

/**
 * A popup that asks the user to confirm a risky action, like deleting.
 * It uses the browser's <dialog> element, which keeps keyboard focus
 * inside the popup and closes on the Escape key.
 * @param {{
 *   isOpen: boolean,
 *   title: string,
 *   message: string,
 *   confirmText: string,
 *   isBusy: boolean,
 *   error: string,
 *   onConfirm: () => void,
 *   onCancel: () => void,
 * }} props
 * @returns {import("react").JSX.Element} The dialog.
 */
function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText,
  isBusy,
  error,
  onConfirm,
  onCancel,
}) {
  /** @type {import("react").RefObject<HTMLDialogElement | null>} */
  const dialogRef = useRef(null);

  // Open or close the browser dialog when isOpen changes.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  /**
   * Escape key: close the dialog, but not while the request is running.
   * @param {import("react").SyntheticEvent<HTMLDialogElement>} event
   * @returns {void}
   */
  const handleEscape = (event) => {
    event.preventDefault();
    if (!isBusy) onCancel();
  };

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="confirm-title"
      onCancel={handleEscape}
    >
      <h2 id="confirm-title" className={styles.title}>
        {title}
      </h2>
      <p className={styles.message}>{message}</p>

      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}

      <div className={styles.actions}>
        <button
          type="button"
          className={styles.cancel}
          onClick={onCancel}
          disabled={isBusy}
        >
          Cancel
        </button>
        <button
          type="button"
          className={styles.confirm}
          onClick={onConfirm}
          disabled={isBusy}
        >
          {isBusy ? "Deleting..." : confirmText}
        </button>
      </div>
    </dialog>
  );
}

export default ConfirmDialog;
