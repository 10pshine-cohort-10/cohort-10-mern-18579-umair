const AppError = require("./AppError");

const MAX_SEARCH_LENGTH = 100;

/**
 * escapes regex characters so the search text is matched as plain text
 * @param {string} text
 * @returns {string}
 */
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * turns a date like "2026-12-14" into a Date, or throws 400
 * @param {unknown} value
 * @returns {Date}
 */
const toDate = (value) => {
  const date = new Date(String(value));
  const isValid =
    typeof value === "string" &&
    !Number.isNaN(date.getTime()) &&
    date.toISOString().slice(0, 10) === value;

  if (!isValid) {
    throw new AppError("Invalid date, use a date like 2026-12-14", 400);
  }

  return date;
};

/**
 * builds the filter for notes whose title or visible text has the search text
 * @param {unknown} search
 * @returns {object}
 */
const searchFilter = (search) => {
  if (search === undefined) {
    return {};
  }
  if (typeof search !== "string" || search.length > MAX_SEARCH_LENGTH) {
    throw new AppError(
      `Search must be text up to ${MAX_SEARCH_LENGTH} characters`,
      400,
    );
  }
  if (!search.trim()) {
    return {};
  }

  // any spaces in the search match any spaces in the note
  const text = escapeRegex(search.trim()).replace(/\s+/g, "\\s+");
  const pattern = new RegExp(text, "i");
  return { $or: [{ title: pattern }, { plainText: pattern }] };
};

/**
 * builds the filter for notes updated between two dates (whole days)
 * @param {unknown} from
 * @param {unknown} to
 * @returns {object}
 */
const dateFilter = (from, to) => {
  if (from === undefined && to === undefined) {
    return {};
  }

  /** @type {{ $gte?: Date, $lt?: Date }} */
  const range = {};

  if (from !== undefined) {
    range.$gte = toDate(from);
  }
  if (to !== undefined) {
    const end = toDate(to);
    end.setUTCDate(end.getUTCDate() + 1);
    range.$lt = end;
  }
  if (range.$gte && range.$lt && range.$gte >= range.$lt) {
    throw new AppError("The from date must be before the to date", 400);
  }

  return { updatedAt: range };
};

module.exports = { searchFilter, dateFilter };
