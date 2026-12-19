import { Routes, Route } from "react-router";
import DashboardPage from "./pages/DashboardPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import NoteEditorPage from "./pages/NoteEditorPage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";

/**
 * Root component. Connects each URL to its page.
 * @returns {import("react").JSX.Element} The page for the current URL.
 */
function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route path="/notes/new" element={<NoteEditorPage />} />
      <Route path="/notes/:id/edit" element={<NoteEditorPage />} />
      <Route path="/profile" element={<ProfilePage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
