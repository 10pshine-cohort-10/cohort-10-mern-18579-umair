import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import AuthLayout from "../components/AuthLayout.jsx";
import FormField from "../components/FormField.jsx";
import useAuth from "../context/useAuth.js";
import getErrorMessage from "../utils/getErrorMessage.js";
import styles from "./AuthForm.module.css";

/** Error messages for each field. An empty string means no error. */
const NO_ERRORS = { name: "", email: "", password: "", confirmPassword: "" };

/**
 * Finds which field a backend error is about, so it can show under that field.
 * @param {string} message The error message from the backend.
 * @returns {"name" | "email" | "password" | ""} The field, or "" for a general error.
 */
const getFieldForMessage = (message) => {
  if (message.startsWith("Name must")) return "name";
  if (message.startsWith("Email")) return "email";
  if (message.startsWith("Password must")) return "password";
  return "";
};

/**
 * Checks the confirm password box.
 * @param {string} password
 * @param {string} confirmPassword
 * @returns {string} The error message, or "" when it is fine.
 */
const getConfirmError = (password, confirmPassword) => {
  if (!confirmPassword) return "Please confirm your password";
  if (password !== confirmPassword) return "Passwords do not match";
  return "";
};

/**
 * Checks the form before it is sent to the backend.
 * @param {{ name: string, email: string, password: string, confirmPassword: string }} values
 * @returns {typeof NO_ERRORS} An error message for each field.
 */
const validateSignup = ({ name, email, password, confirmPassword }) => ({
  name: name.trim() ? "" : "Name is required",
  email: email.trim() ? "" : "Email is required",
  password: password ? "" : "Password is required",
  // The backend never gets the confirm password, so it is checked here.
  confirmPassword: getConfirmError(password, confirmPassword),
});

/**
 * Sign up page. Creates a new account and opens the log in page
 * with a success message when the signup works.
 * Errors show under the field they are about.
 * @returns {import("react").JSX.Element} The sign up page.
 */
function SignupPage() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState(NO_ERRORS);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // A logged-in user does not need this page.
  if (user) {
    return <Navigate to="/" replace />;
  }

  /**
   * Clears the errors of the given fields and the general error,
   * because the user is fixing the form.
   * @param {...("name" | "email" | "password" | "confirmPassword")} fields
   * @returns {void}
   */
  const clearErrors = (...fields) => {
    setFieldErrors((current) => {
      const next = { ...current };
      fields.forEach((field) => {
        next[field] = "";
      });
      return next;
    });
    setError("");
  };

  /**
   * Checks the form, then creates the account.
   * @param {import("react").FormEvent<HTMLFormElement>} event
   * @returns {Promise<void>}
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const errors = validateSignup({ name, email, password, confirmPassword });
    setFieldErrors(errors);
    if (Object.values(errors).some(Boolean)) {
      return;
    }

    setIsSubmitting(true);

    try {
      await signup(name.trim(), email.trim(), password);
      // Open the log in page with a success message and the email filled in.
      navigate("/login", {
        replace: true,
        state: { accountCreated: true, email: email.trim() },
      });
    } catch (err) {
      const message = getErrorMessage(err);
      const field = getFieldForMessage(message);

      if (field) {
        setFieldErrors({ ...NO_ERRORS, [field]: message });
      } else {
        setError(message);
      }
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div>
          <h1 className={styles.title}>Create your account</h1>
          <p className={styles.subtitle}>Sign up to start writing notes.</p>
        </div>

        <FormField
          id="name"
          label="Full name"
          required
          readOnly={isSubmitting}
          type="text"
          autoComplete="name"
          value={name}
          error={fieldErrors.name}
          onChange={(event) => {
            setName(event.target.value);
            clearErrors("name");
          }}
        />
        <FormField
          id="email"
          label="Email"
          required
          readOnly={isSubmitting}
          type="email"
          autoComplete="email"
          value={email}
          error={fieldErrors.email}
          onChange={(event) => {
            setEmail(event.target.value);
            clearErrors("email");
          }}
        />
        <FormField
          id="password"
          label="Password"
          required
          readOnly={isSubmitting}
          type="password"
          autoComplete="new-password"
          value={password}
          error={fieldErrors.password}
          onChange={(event) => {
            setPassword(event.target.value);
            clearErrors("password", "confirmPassword");
          }}
        />
        <FormField
          id="confirmPassword"
          label="Confirm password"
          required
          readOnly={isSubmitting}
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          error={fieldErrors.confirmPassword}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            clearErrors("confirmPassword");
          }}
        />

        {/* Errors that are not about one field, like "Cannot reach the server". */}
        {error && (
          <p className={styles.formError} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className={styles.button} disabled={isSubmitting}>
          {isSubmitting ? "Creating account..." : "Create account"}
        </button>

        <p className={styles.footer}>
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default SignupPage;
