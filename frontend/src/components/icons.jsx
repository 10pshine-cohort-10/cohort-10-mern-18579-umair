/**
 * Shared svg wrapper for all icons. Icons are decorative,
 * so screen readers skip them and read the button text instead.
 * @param {{ children: import("react").ReactNode }} props
 * @returns {import("react").JSX.Element} The svg element.
 */
function Icon({ children }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

/**
 * Plus sign, used on the New note button.
 * @returns {import("react").JSX.Element} The icon.
 */
export function PlusIcon() {
  return (
    <Icon>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  );
}

/**
 * Page with lines, used for All notes.
 * @returns {import("react").JSX.Element} The icon.
 */
export function NotesIcon() {
  return (
    <Icon>
      <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z" />
      <path d="M14 3v6h6" />
      <path d="M8 13h8M8 17h5" />
    </Icon>
  );
}

/**
 * Head and shoulders, used for Profile.
 * @returns {import("react").JSX.Element} The icon.
 */
export function UserIcon() {
  return (
    <Icon>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21a8 8 0 0 1 16 0" />
    </Icon>
  );
}

/**
 * Door with an arrow going out, used for Log out.
 * @returns {import("react").JSX.Element} The icon.
 */
export function LogoutIcon() {
  return (
    <Icon>
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="M16 17l5-5-5-5" />
      <path d="M21 12H9" />
    </Icon>
  );
}

/**
 * Pencil, used for Edit note.
 * @returns {import("react").JSX.Element} The icon.
 */
export function PencilIcon() {
  return (
    <Icon>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z" />
    </Icon>
  );
}

/**
 * Circle with an exclamation mark, used before error messages.
 * @returns {import("react").JSX.Element} The icon.
 */
export function AlertIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="10" />
      <path d="M12 7v6" />
      <path d="M12 17h.01" />
    </Icon>
  );
}

/**
 * Arrow pointing left, used for going back to the notes list.
 * @returns {import("react").JSX.Element} The icon.
 */
export function ArrowLeftIcon() {
  return (
    <Icon>
      <path d="M19 12H5" />
      <path d="M12 19l-7-7 7-7" />
    </Icon>
  );
}

/**
 * Magnifying glass, used in the search bar.
 * @returns {import("react").JSX.Element} The icon.
 */
export function SearchIcon() {
  return (
    <Icon>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </Icon>
  );
}

/**
 * Cross, used to clear the search text.
 * @returns {import("react").JSX.Element} The icon.
 */
export function CloseIcon() {
  return (
    <Icon>
      <path d="M18 6L6 18M6 6l12 12" />
    </Icon>
  );
}

/**
 * Trash can, used for Delete note.
 * @returns {import("react").JSX.Element} The icon.
 */
export function TrashIcon() {
  return (
    <Icon>
      <path d="M3 6h18" />
      <path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2" />
      <path d="M19 6l-1 14a2 2 0 0 1-2 1H8a2 2 0 0 1-2-1L5 6" />
      <path d="M10 11v6M14 11v6" />
    </Icon>
  );
}

/**
 * Check mark, used in the success message.
 * @returns {import("react").JSX.Element} The icon.
 */
export function CheckIcon() {
  return (
    <Icon>
      <path d="M20 6L9 17l-5-5" />
    </Icon>
  );
}

/**
 * Three lines with dots, used for Bullet list.
 * @returns {import("react").JSX.Element} The icon.
 */
export function ListIcon() {
  return (
    <Icon>
      <path d="M9 6h11M9 12h11M9 18h11" />
      <path d="M4 6h.01M4 12h.01M4 18h.01" />
    </Icon>
  );
}

/**
 * Three lines with numbers, used for Numbered list.
 * @returns {import("react").JSX.Element} The icon.
 */
export function OrderedListIcon() {
  return (
    <Icon>
      <path d="M10 6h10M10 12h10M10 18h10" />
      <path d="M4 6h1v4M4 10h2" />
      <path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1" />
    </Icon>
  );
}

/**
 * Marker pen, used for Highlight.
 * @returns {import("react").JSX.Element} The icon.
 */
export function HighlightIcon() {
  return (
    <Icon>
      <path d="M9 11l-6 6v3h9l3-3" />
      <path d="M22 12l-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4" />
    </Icon>
  );
}

/**
 * Arrow going back, used for Undo.
 * @returns {import("react").JSX.Element} The icon.
 */
export function UndoIcon() {
  return (
    <Icon>
      <path d="M9 14L4 9l5-5" />
      <path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />
    </Icon>
  );
}

/**
 * Arrow going forward, used for Redo.
 * @returns {import("react").JSX.Element} The icon.
 */
export function RedoIcon() {
  return (
    <Icon>
      <path d="M15 14l5-5-5-5" />
      <path d="M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />
    </Icon>
  );
}

/**
 * Arrow going down into a tray, used for Export notes.
 * @returns {import("react").JSX.Element} The icon.
 */
export function DownloadIcon() {
  return (
    <Icon>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M7 10l5 5 5-5" />
      <path d="M12 15V3" />
    </Icon>
  );
}

/**
 * Arrow going up out of a tray, used for Import notes.
 * @returns {import("react").JSX.Element} The icon.
 */
export function UploadIcon() {
  return (
    <Icon>
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M17 8l-5-5-5 5" />
      <path d="M12 3v12" />
    </Icon>
  );
}
