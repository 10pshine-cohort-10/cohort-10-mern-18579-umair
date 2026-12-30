/**
 * Saves data as a JSON file on the user's computer.
 * @param {unknown} data The data to save.
 * @param {string} fileName Name of the file, for example "notes.json".
 * @returns {void}
 */
function downloadJsonFile(data, fileName) {
  const text = JSON.stringify(data, null, 2);
  const blob = new Blob([text], { type: "application/json" });
  const url = URL.createObjectURL(blob);

  // A hidden link starts the download when it is clicked.
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();

  // Free the file from memory after the download has started.
  setTimeout(() => URL.revokeObjectURL(url), 0);
}

export default downloadJsonFile;
