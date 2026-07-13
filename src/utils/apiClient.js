import axios from 'axios';

// ──────────────────────────────────────────────────────────────────────────────
// AXIOS INSTANCE
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Shared Axios instance for all API requests.
 * Base URL is read from the Vite env variable VITE_API_URL,
 * falling back to localhost for local development.
 */
const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout — fail fast in dev, prevent hangs in prod
});

// ──────────────────────────────────────────────────────────────────────────────
// REQUEST INTERCEPTOR — Attach Bearer token from localStorage
// ──────────────────────────────────────────────────────────────────────────────

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('crm_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ──────────────────────────────────────────────────────────────────────────────
// RESPONSE INTERCEPTOR — Handle 401 globally (token expired / invalid)
// ──────────────────────────────────────────────────────────────────────────────

apiClient.interceptors.response.use(
  // Pass successful responses straight through
  (response) => response,

  // On error, check for 401 — clear stale token and redirect to login
  (error) => {
    // ── Network error (backend not running / CORS / no internet) ──────────
    if (!error.response) {
      error.userMessage =
        'Cannot connect to the server. Make sure the backend is running on port 5000.';
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      // Clear all auth data from storage
      localStorage.removeItem('crm_token');
      localStorage.removeItem('crm_user');

      // Only redirect if not already on the login/register page
      const { pathname } = window.location;
      if (pathname !== '/login' && pathname !== '/register') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
