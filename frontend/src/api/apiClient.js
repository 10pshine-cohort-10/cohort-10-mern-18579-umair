import axios from "axios";
import { getToken, removeToken } from "./tokenStorage.js";

/**
 * Axios instance for all backend requests.
 * The base URL comes from VITE_API_URL, or uses the local backend.
 * @type {import("axios").AxiosInstance}
 */
// Stop waiting after 15 seconds, so loading screens and
// disabled buttons do not stay stuck if the server does not answer.
const REQUEST_TIMEOUT_MS = 15000;

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  timeout: REQUEST_TIMEOUT_MS,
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
    const sentAuth = error.config?.headers?.Authorization;
    // A late 401 for an older token must not remove a newer login.
    const isCurrentToken =
      Boolean(sentAuth) && sentAuth === `Bearer ${getToken()}`;
    // Wrong details on these forms also return 401. That is a form error.
    const isAuthForm = ["/auth/login", "/auth/signup"].includes(
      error.config?.url,
    );

    if (error.response?.status === 401 && isCurrentToken && !isAuthForm) {
      removeToken();
      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }

    return Promise.reject(error);
  },
);

export default apiClient;
