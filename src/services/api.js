/**
 * src/services/api.js
 *
 * Canonical Axios instance for all API requests in the CRM frontend.
 *
 * Responsibilities:
 *  1. Set the base URL from the VITE_API_URL environment variable.
 *  2. Attach the JWT Bearer token to every outgoing request automatically.
 *  3. Handle 401 responses globally (expired / invalid tokens) → redirect to /login.
 *  4. Show a user-friendly toast when the backend is unreachable (network error).
 *
 * All service modules (authService, leadService) import THIS instance.
 * The legacy `src/utils/apiClient.js` remains for backward-compat with existing
 * context files that have not yet been migrated.
 */

import axios from 'axios';
import toast from 'react-hot-toast';

// ──────────────────────────────────────────────────────────────────────────────
// TOKEN STORAGE KEY
// ──────────────────────────────────────────────────────────────────────────────

/**
 * The localStorage key used across the app to persist the JWT.
 * Centralised here so that all modules stay in sync.
 */
export const TOKEN_KEY = 'crm-token';

// ──────────────────────────────────────────────────────────────────────────────
// AXIOS INSTANCE
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Pre-configured Axios instance.
 *
 * - baseURL  : Reads VITE_API_URL at build time via Vite's import.meta.env.
 *              Falls back to http://localhost:5000/api for local dev without a .env.
 * - headers  : Default Content-Type for all requests.
 * - timeout  : 10 s — prevents requests from hanging indefinitely.
 */
const getBaseUrl = () => {
  const envUrl = import.meta.env.VITE_API_URL;
  // If env var is absent or empty: use relative path so Vite's dev proxy handles
  // the request (browser calls /api/..., Vite forwards to localhost:5000/api/...)
  // This completely bypasses CORS for local development.
  if (!envUrl) return '/api';
  // In production: use the full URL from the env var, appending /api if needed
  return envUrl.endsWith('/api') ? envUrl : `${envUrl}/api`;
};

const api = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10_000, // 10 seconds
});

// ──────────────────────────────────────────────────────────────────────────────
// REQUEST INTERCEPTOR — Attach Bearer token
// ──────────────────────────────────────────────────────────────────────────────

api.interceptors.request.use(
  (config) => {
    // Read the token fresh on every request (handles logout in another tab, etc.)
    const token = localStorage.getItem(TOKEN_KEY);
    if (token) {
      config.headers.Authorization = 'Bearer ' + token;
    }
    return config;
  },
  // Pass request errors straight through (e.g. bad config)
  (error) => Promise.reject(error)
);

// ──────────────────────────────────────────────────────────────────────────────
// RESPONSE INTERCEPTOR — Global error handling
// ──────────────────────────────────────────────────────────────────────────────

api.interceptors.response.use(
  // ── Happy path: return response unchanged ────────────────────────────────
  (response) => response,

  // ── Error path ───────────────────────────────────────────────────────────
  (error) => {
    // ── Network / CORS / server-down error (no HTTP response received) ─────
    if (!error.response) {
      toast.error('Cannot connect to server. Check your connection.', {
        id: 'network-error',          // Deduplicate toasts if fired rapidly
        duration: 4000,
      });
      // Attach a friendly message for callers that inspect error.userMessage
      error.userMessage = 'Cannot connect to server. Check your connection.';
      return Promise.reject(error);
    }

    // ── 401 Unauthorized — token missing, expired, or tampered ───────────
    if (error.response.status === 401) {
      // Wipe auth data from local storage
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem('crm_token'); // also clear legacy key if present

      // Redirect to login only if we're not already there (prevents redirect loops)
      const { pathname } = window.location;
      if (pathname !== '/login' && pathname !== '/register') {
        window.location.href = '/login';
      }
    }

    return Promise.reject(error);
  }
);

export default api;
