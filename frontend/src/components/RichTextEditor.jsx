import { useEffect } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Highlight from "@tiptap/extension-highlight";
import EditorToolbar from "./EditorToolbar.jsx";
import styles from "./RichTextEditor.module.css";

/**
 * Rich text editor for the note content, with a formatting toolbar.
 * The starting content is read only once, when the editor is created.
 * onChange should be a state setter (or another function that never changes).
 * @param {{
 *   content: string,
 *   onChange: (html: string) => void,
 *   label?: string,
 *   readOnly?: boolean,
 * }} props
 * @returns {import("react").JSX.Element | null} The editor, or nothing while it starts.
 */
function RichTextEditor({
  content,
  onChange,
  label = "Note content",
  readOnly = false,
}) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        // The backend keeps only h1 to h3.
        heading: { levels: [1, 2, 3] },
        // Keep links that are already in a note, but do not open them on click
        // or create new ones while typing, because there is no link menu yet.
        link: { openOnClick: false, autolink: false, linkOnPaste: false },
      }),
      // Keeps highlighted text (<mark>), which the backend also allows.
      Highlight,
    ],
    content,
    editorProps: {
      attributes: {
        class: styles.content,
        role: "textbox",
        "aria-multiline": "true",
        "aria-label": label,
      },
    },
    // Sends the note as HTML to the page after every change.
    onUpdate: ({ editor: current }) => onChange(current.getHTML()),
  });

  // While the note is saving, the text cannot be changed.
  // "false" means this does not count as a change to the note.
  useEffect(() => {
    editor?.setEditable(!readOnly, false);
  }, [editor, readOnly]);

  if (!editor) return null;

  return (
    <div className={styles.editor}>
      <EditorToolbar editor={editor} disabled={readOnly} />
      <EditorContent editor={editor} />
    </div>
  );
}

export default RichTextEditor;
