import axios from "axios";

/** Key used to save the login token in the browser. */
export const TOKEN_KEY = "noterite_token";

/**
 * Axios instance for all backend requests.
 * The base URL comes from VITE_API_URL, or uses the local backend.
 * @type {import("axios").AxiosInstance}
 */
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Add the token to every request, if the user is logged in.
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
