// The backend accepts up to 100 notes in one import.
const BATCH_SIZE = 100;

/**
 * One part of an import file.
 * @typedef {object} ImportBatch
 * @property {string} importId Id of this batch. The backend saves each id only once.
 * @property {number} start How many notes come before this batch in the file.
 * @property {{ title: string, content: string }[]} notes
 */

/**
 * Splits notes into batches and gives each batch an id.
 * After a failed import, the same batch gets its old id again,
 * so the backend does not add the same notes twice.
 * @param {{ title: string, content: string }[]} notes
 * @param {Map<string, string>} savedIds Ids from the last failed import. New ids are added here.
 * @returns {ImportBatch[]} The batches, in the order of the file.
 */
function createImportBatches(notes, savedIds) {
  const batches = [];

  for (let start = 0; start < notes.length; start += BATCH_SIZE) {
    const batchNotes = notes.slice(start, start + BATCH_SIZE);
    const key = `${start}:${JSON.stringify(batchNotes)}`;
    const importId = savedIds.get(key) ?? crypto.randomUUID();

    savedIds.set(key, importId);
    batches.push({ importId, start, notes: batchNotes });
  }

  return batches;
}

export default createImportBatches;
