import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router";
import AuthLayout from "../components/AuthLayout.jsx";
import FormField from "../components/FormField.jsx";
import useAuth from "../context/useAuth.js";
import getErrorMessage from "../utils/getErrorMessage.js";
import styles from "./AuthForm.module.css";

/**
 * Sign up page. Creates a new account and opens the log in page
 * with a success message when the signup works.
 * @returns {import("react").JSX.Element} The sign up page.
 */
function SignupPage() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmError, setConfirmError] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // A logged-in user does not need this page.
  if (user) {
    return <Navigate to="/" replace />;
  }

  /**
   * Creates the account with the form values.
   * Checks that both passwords match before calling the backend.
   * @param {import("react").FormEvent<HTMLFormElement>} event
   * @returns {Promise<void>}
   */
  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setConfirmError("");

    // The backend never gets the confirm password, so it is checked here.
    if (password !== confirmPassword) {
      setConfirmError("Passwords do not match");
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
      setError(getErrorMessage(err));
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
          type="text"
          autoComplete="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />
        <FormField
          id="email"
          label="Email"
          required
          type="email"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <FormField
          id="password"
          label="Password"
          required
          type="password"
          autoComplete="new-password"
          value={password}
          onChange={(event) => {
            setPassword(event.target.value);
            setConfirmError("");
          }}
        />
        <FormField
          id="confirmPassword"
          label="Confirm password"
          required
          type="password"
          autoComplete="new-password"
          value={confirmPassword}
          error={confirmError}
          onChange={(event) => {
            setConfirmPassword(event.target.value);
            setConfirmError("");
          }}
        />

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
