import styles from "./FormField.module.css";

/**
 * A labelled input with an optional error message under it.
 * Any other props (type, value, onChange...) are passed to the input.
 * @param {{ id: string, label: string, error?: string } & import("react").InputHTMLAttributes<HTMLInputElement>} props
 * @returns {import("react").JSX.Element} The form field.
 */
function FormField({ id, label, error = "", ...inputProps }) {
  const errorId = `${id}-error`;
  const inputClass = error
    ? `${styles.input} ${styles.inputError}`
    : styles.input;

  return (
    <div className={styles.field}>
      <label htmlFor={id} className={styles.label}>
        {label}
      </label>
      <input
        id={id}
        className={inputClass}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        {...inputProps}
      />
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export default FormField;
