/**
 * src/services/authService.js
 *
 * Thin service layer that wraps all authentication-related API calls.
 *
 * Each function:
 *  - Uses the shared `api` Axios instance (which handles auth headers + errors)
 *  - Returns `response.data` directly — callers never deal with the Axios wrapper
 *  - Throws on error so the caller (AuthContext / page component) can catch and
 *    display appropriate UI feedback.
 *
 * Backend routes (mounted at /api/auth in Express):
 *  POST   /api/auth/register   → register a new user, returns { token, user }
 *  POST   /api/auth/login      → authenticate, returns { token, user }
 *  GET    /api/auth/profile    → get current user profile (protected)
 *  PUT    /api/auth/profile    → update name / password (protected)
 */

import api, { TOKEN_KEY } from './api';

// ──────────────────────────────────────────────────────────────────────────────
// register
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Registers a new user account.
 *
 * @param {string} name     - Full name of the user.
 * @param {string} email    - Email address (must be unique).
 * @param {string} password - Password (min 6 chars, validated server-side).
 * @returns {Promise<{ token: string, user: Object }>} The raw data from the API.
 * @throws Axios error — message available at error.response.data.message.
 */
export const register = async (name, email, password) => {
  const response = await api.post('/auth/register', { name, email, password });
  return response.data; // { success: true, token, user }
};

// ──────────────────────────────────────────────────────────────────────────────
// login
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Authenticates a user with email + password.
 *
 * @param {string} email    - The user's email.
 * @param {string} password - The user's password.
 * @returns {Promise<{ token: string, user: Object }>}
 * @throws Axios error on invalid credentials (400/401).
 */
export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  return response.data; // { success: true, token, user }
};

// ──────────────────────────────────────────────────────────────────────────────
// logout
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Logs the user out.
 *
 * The backend is stateless (JWT-based) so there is no server call needed.
 * We simply remove the token from localStorage; the next request will be
 * rejected by the server as unauthenticated.
 *
 * @returns {void}
 */
export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
  // Also clear any legacy token key in case it exists from an older session
  localStorage.removeItem('crm_token');
};

// ──────────────────────────────────────────────────────────────────────────────
// getProfile
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Fetches the profile of the currently authenticated user.
 *
 * Used on app startup to re-hydrate the user object from a stored JWT.
 * The api interceptor automatically attaches the Authorization header.
 *
 * @returns {Promise<{ user: Object }>}
 * @throws Axios error (e.g. 401 if token has expired).
 */
export const getProfile = async () => {
  const response = await api.get('/auth/profile');
  return response.data; // { success: true, user }
};

// ──────────────────────────────────────────────────────────────────────────────
// updateProfile
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Updates the current user's profile (name and/or password).
 *
 * @param {{ name?: string, currentPassword?: string, newPassword?: string }} data
 * @returns {Promise<{ user: Object }>}
 * @throws Axios error on validation failure or wrong current password.
 */
export const updateProfile = async (data) => {
  const response = await api.put('/auth/profile', data);
  return response.data; // { success: true, user }
};

// ──────────────────────────────────────────────────────────────────────────────
// Default export for convenience
// ──────────────────────────────────────────────────────────────────────────────

const authService = { register, login, logout, getProfile, updateProfile };
export default authService;
