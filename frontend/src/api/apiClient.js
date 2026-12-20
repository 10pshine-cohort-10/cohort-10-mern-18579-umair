import axios from "axios";
import { getToken, removeToken } from "./tokenStorage.js";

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
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// If a request with a token gets 401, the token is not valid any more
// (for example it expired). Remove it and open the log in page.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const hadToken = Boolean(error.config?.headers?.Authorization);

    if (error.response?.status === 401 && hadToken) {
      removeToken();
      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
