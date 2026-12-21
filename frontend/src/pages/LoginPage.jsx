import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router";
import AuthLayout from "../components/AuthLayout.jsx";
import FormField from "../components/FormField.jsx";
import useAuth from "../context/useAuth.js";
import getErrorMessage from "../utils/getErrorMessage.js";
import styles from "./AuthForm.module.css";

/** Error messages for each field. An empty string means no error. */
const NO_ERRORS = { email: "", password: "" };

/**
 * Log in page. Sends the email and password to the backend and
 * opens the dashboard when the login works. After a new signup it
 * shows a success message and fills in the email.
 * @returns {import("react").JSX.Element} The log in page.
 */
function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  // Sent by the sign up page after a new account is created.
  const accountCreated = location.state?.accountCreated === true;
  const [email, setEmail] = useState(location.state?.email ?? "");
  const [password, setPassword] = useState("");
  const [fieldErrors, setFieldErrors] = useState(NO_ERRORS);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // A logged-in user does not need this page.
  if (user) {
    return <Navigate to="/" replace />;
  }

  /**
   * Clears the error of one field and the general error,
   * because the user is changing the form.
   * @param {"email" | "password"} field
   * @returns {void}
   */
  const clearErrors = (field) => {
    setFieldErrors((current) => ({ ...current, [field]: "" }));
    setError("");
  };

  /**
   * Checks the form, then logs in. Shows the backend error if it fails.
   * @param {import("react").FormEvent<HTMLFormElement>} event
   * @returns {Promise<void>}
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    const errors = {
      email: email.trim() ? "" : "Email is required",
      password: password ? "" : "Password is required",
    };
    setFieldErrors(errors);
    if (errors.email || errors.password) {
      return;
    }

    setIsSubmitting(true);

    try {
      await login(email.trim(), password);
      navigate("/", { replace: true });
    } catch (err) {
      // "Invalid email or password" does not say which one is wrong,
      // so it is shown under the form, not under one field.
      setError(getErrorMessage(err));
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout>
      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div>
          <h1 className={styles.title}>Welcome back</h1>
          <p className={styles.subtitle}>Log in to continue to your notes.</p>
        </div>

        {accountCreated && !error && (
          <p className={styles.formSuccess} role="status">
            Account created. Please log in.
          </p>
        )}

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
          autoComplete="current-password"
          value={password}
          error={fieldErrors.password}
          onChange={(event) => {
            setPassword(event.target.value);
            clearErrors("password");
          }}
        />

        {error && (
          <p className={styles.formError} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className={styles.button} disabled={isSubmitting}>
          {isSubmitting ? "Logging in..." : "Log in"}
        </button>

        <p className={styles.footer}>
          New here? <Link to="/signup">Create an account</Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default LoginPage;
