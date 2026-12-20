import { useEditorState } from "@tiptap/react";
import styles from "./EditorToolbar.module.css";

// Heading sizes the backend allows (h1, h2, h3).
const HEADING_LEVELS = [1, 2, 3];

/**
 * Gives the class for a toolbar button. A button whose format is on gets an extra class.
 * @param {boolean} isActive
 * @returns {string} The class names.
 */
const getButtonClass = (isActive) =>
  isActive ? `${styles.button} ${styles.active}` : styles.button;

/**
 * Buttons above the note text: Bold and Heading 1 to 3.
 * @param {{ editor: import("@tiptap/react").Editor }} props
 * @returns {import("react").JSX.Element} The toolbar.
 */
function EditorToolbar({ editor }) {
  // Re-renders the toolbar only when these values change,
  // so a button shows as "on" when the cursor is in bold text or a heading.
  const { isBold, headingLevel } = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      isBold: current.isActive("bold"),
      headingLevel:
        HEADING_LEVELS.find((level) =>
          current.isActive("heading", { level }),
        ) ?? 0,
    }),
  });

  return (
    <div className={styles.toolbar} role="toolbar" aria-label="Text formatting">
      <button
        type="button"
        className={getButtonClass(isBold)}
        aria-pressed={isBold}
        aria-label="Bold"
        title="Bold (Ctrl+B)"
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        B
      </button>

      <span className={styles.divider} aria-hidden="true" />

      {HEADING_LEVELS.map((level) => (
        <button
          key={level}
          type="button"
          className={getButtonClass(headingLevel === level)}
          aria-pressed={headingLevel === level}
          aria-label={`Heading ${level}`}
          title={`Heading ${level}`}
          onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
        >
          H{level}
        </button>
      ))}
    </div>
  );
}

export default EditorToolbar;
