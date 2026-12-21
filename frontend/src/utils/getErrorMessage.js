/**
 * Turns an error from an API call into a short message for the user.
 * @param {any} error The error thrown by axios.
 * @returns {string} The message to show.
 */
function getErrorMessage(error) {
  // The backend answered with an error message (for example 400 or 401).
  if (error?.response?.data?.message) {
    return error.response.data.message;
  }

  // The request was sent, but no answer came back (server off or no internet).
  if (error?.request) {
    return "Cannot reach the server. Please try again.";
  }

  return "Something went wrong. Please try again.";
}

export default getErrorMessage;
