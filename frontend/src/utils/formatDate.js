// Made once and reused, because creating a formatter is slower than using one.
const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

/**
 * Turns a date from the backend into a short date for the note card.
 * The date is shown in the user's own time zone.
 * @param {string} isoDate A date like "2026-12-20T09:03:11.016Z".
 * @returns {string} A date like "Dec 20, 2026".
 */
function formatDate(isoDate) {
  return dateFormatter.format(new Date(isoDate));
}

export default formatDate;
