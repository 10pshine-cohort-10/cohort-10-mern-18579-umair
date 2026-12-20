import styles from "./FormField.module.css";
import { AlertIcon } from "./icons.jsx";

/**
 * A labelled input with an optional error message under it.
 * Any other props (type, value, onChange...) are passed to the input.
 * @param {{ id: string, label: string, error?: string, required?: boolean } & import("react").InputHTMLAttributes<HTMLInputElement>} props
 * @returns {import("react").JSX.Element} The form field.
 */
function FormField({ id, label, error = "", required = false, ...inputProps }) {
  const errorId = `${id}-error`;
  const inputClass = error
    ? `${styles.input} ${styles.inputError}`
    : styles.input;

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
        {/* The star is only for the eyes. Screen readers get "required" from the input. */}
        {required && (
          <span className={styles.required} aria-hidden="true">
            {" "}
            *
          </span>
        )}
      </label>
      <input
        id={id}
        className={inputClass}
        required={required}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          <AlertIcon />
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
