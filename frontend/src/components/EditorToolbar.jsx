import { useEditorState } from "@tiptap/react";
import {
  HighlightIcon,
  ListIcon,
  OrderedListIcon,
  RedoIcon,
  UndoIcon,
} from "./icons.jsx";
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
 * One toolbar button. isActive is only given for formats (like Bold),
 * so screen readers hear if the format is on or off.
 * @param {{
 *   label: string,
 *   title: string,
 *   onClick: () => void,
 *   isActive?: boolean,
 *   disabled?: boolean,
 *   children: import("react").ReactNode,
 * }} props
 * @returns {import("react").JSX.Element} The button.
 */
function ToolbarButton({
  label,
  title,
  onClick,
  isActive,
  disabled = false,
  children,
}) {
  return (
    <button
      type="button"
      className={getButtonClass(Boolean(isActive))}
      aria-label={label}
      aria-pressed={isActive}
      title={title}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

/**
 * Buttons above the note text: Undo, Redo, Bold, Italic, Underline,
 * Highlight, Heading 1 to 3, bullet list and numbered list.
 * @param {{ editor: import("@tiptap/react").Editor, disabled?: boolean }} props
 * @returns {import("react").JSX.Element} The toolbar.
 */
function EditorToolbar({ editor, disabled = false }) {
  // Re-renders the toolbar only when these values change,
  // so a button shows as "on" when the cursor is in that format.
  const {
    canUndo,
    canRedo,
    isBold,
    isItalic,
    isUnderline,
    isHighlight,
    isBulletList,
    isOrderedList,
    headingLevel,
  } = useEditorState({
    editor,
    selector: ({ editor: current }) => ({
      canUndo: current.can().undo(),
      canRedo: current.can().redo(),
      isBold: current.isActive("bold"),
      isItalic: current.isActive("italic"),
      isUnderline: current.isActive("underline"),
      isHighlight: current.isActive("highlight"),
      isBulletList: current.isActive("bulletList"),
      isOrderedList: current.isActive("orderedList"),
      headingLevel:
        HEADING_LEVELS.find((level) =>
          current.isActive("heading", { level }),
        ) ?? 0,
    }),
  });

  // A disabled <fieldset> turns off every button inside it at once.
  return (
    <fieldset
      className={styles.toolbar}
      role="toolbar"
      aria-label="Text formatting"
      disabled={disabled}
    >
      <ToolbarButton
        label="Undo"
        title="Undo (Ctrl+Z)"
        disabled={!canUndo}
        onClick={() => editor.chain().focus().undo().run()}
      >
        <UndoIcon />
      </ToolbarButton>
      <ToolbarButton
        label="Redo"
        title="Redo (Ctrl+Y)"
        disabled={!canRedo}
        onClick={() => editor.chain().focus().redo().run()}
      >
        <RedoIcon />
      </ToolbarButton>

      <span className={styles.divider} aria-hidden="true" />

      <ToolbarButton
        label="Bold"
        title="Bold (Ctrl+B)"
        isActive={isBold}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        B
      </ToolbarButton>
      <ToolbarButton
        label="Italic"
        title="Italic (Ctrl+I)"
        isActive={isItalic}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <em>I</em>
      </ToolbarButton>
      <ToolbarButton
        label="Underline"
        title="Underline (Ctrl+U)"
        isActive={isUnderline}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <u>U</u>
      </ToolbarButton>
      <ToolbarButton
        label="Highlight"
        title="Highlight (Ctrl+Shift+H)"
        isActive={isHighlight}
        onClick={() => editor.chain().focus().toggleHighlight().run()}
      >
        <HighlightIcon />
      </ToolbarButton>

      <span className={styles.divider} aria-hidden="true" />

      {HEADING_LEVELS.map((level) => (
        <ToolbarButton
          key={level}
          label={`Heading ${level}`}
          title={`Heading ${level}`}
          isActive={headingLevel === level}
          onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
        >
          H{level}
        </ToolbarButton>
      ))}

      <span className={styles.divider} aria-hidden="true" />

      <ToolbarButton
        label="Bullet list"
        title="Bullet list"
        isActive={isBulletList}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <ListIcon />
      </ToolbarButton>
      <ToolbarButton
        label="Numbered list"
        title="Numbered list"
        isActive={isOrderedList}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <OrderedListIcon />
      </ToolbarButton>
    </fieldset>
  );
}

export default EditorToolbar;
