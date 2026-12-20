import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import EditorToolbar from "./EditorToolbar.jsx";
import styles from "./RichTextEditor.module.css";

/**
 * Rich text editor for the note content, with a toolbar for bold and headings.
 * The starting content is read only once, when the editor is created.
 * onChange should be a state setter (or another function that never changes).
 * @param {{ content: string, onChange: (html: string) => void, label?: string }} props
 * @returns {import("react").JSX.Element | null} The editor, or nothing while it starts.
 */
function RichTextEditor({ content, onChange, label = "Note content" }) {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        // The backend keeps only h1 to h3.
        heading: { levels: [1, 2, 3] },
        // There is no menu to add or edit links yet, so links are off.
        link: false,
      }),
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

  if (!editor) return null;

  return (
    <div className={styles.editor}>
      <EditorToolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
}

export default RichTextEditor;
