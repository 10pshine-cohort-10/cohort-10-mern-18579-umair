import { useEffect } from "react";
import { CheckIcon } from "./icons.jsx";
import styles from "./Toast.module.css";

// How long the message stays on screen.
const TOAST_TIME_MS = 3000;

/**
 * A short success message at the bottom of the screen.
 * It hides itself after a few seconds.
 * @param {{ message: string, onClose: () => void }} props
 * @returns {import("react").JSX.Element} The toast.
 */
function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, TOAST_TIME_MS);

    // A new message starts the timer again.
    return () => clearTimeout(timer);
  }, [message, onClose]);

  return (
    <div className={styles.toast} role="status">
      <span className={styles.icon}>
        <CheckIcon />
      </span>
      {message}
    </div>
  );
}

export default Toast;
