/**
 * src/services/leadService.js
 *
 * Thin service layer for all lead-related API calls.
 *
 * Each function:
 *  - Calls the shared `api` Axios instance (JWT auto-attached, errors handled)
 *  - Returns `response.data` unwrapped — callers work with plain objects
 *  - Throws on error for the caller to catch and show feedback
 *
 * Backend routes (mounted at /api/leads in Express, all protected):
 *
 *  GET    /api/leads                    → paginated lead list with optional filters
 *  POST   /api/leads                    → create a new lead
 *  PUT    /api/leads/:id                → full lead update
 *  PATCH  /api/leads/:id/status         → partial status-only update
 *  DELETE /api/leads/:id                → delete a lead
 *  GET    /api/leads/stats              → aggregate stats by status
 *  GET    /api/leads/monthly-stats      → monthly lead trend data
 */

import api from './api';

// ──────────────────────────────────────────────────────────────────────────────
// getLeads
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Fetches a paginated, optionally filtered list of leads.
 *
 * @param {Object}  [params={}]          - Query parameters forwarded to the API.
 * @param {string}  [params.status]      - Filter by lead status.
 * @param {string}  [params.search]      - Full-text search on name/company/email.
 * @param {number}  [params.page]        - Page number (1-indexed).
 * @param {number}  [params.limit]       - Results per page.
 * @returns {Promise<{ leads: Array, count: number, pagination?: Object }>}
 */
export const getLeads = async (params = {}) => {
  const response = await api.get('/leads', { params });
  return response.data; // { success, count, leads, pagination? }
};

// ──────────────────────────────────────────────────────────────────────────────
// createLead
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Creates a new lead.
 *
 * @param {Object} leadData - Lead fields (name, company, email, phone, status, source, value, notes).
 * @returns {Promise<{ lead: Object }>}
 * @throws On validation errors (400) — message available at error.response.data.message.
 */
export const createLead = async (leadData) => {
  const response = await api.post('/leads', leadData);
  return response.data; // { success, lead }
};

// ──────────────────────────────────────────────────────────────────────────────
// updateLead
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Performs a full update on a lead (PUT — replaces all provided fields).
 *
 * @param {string} id       - The lead's MongoDB _id (used as `id` in the frontend).
 * @param {Object} leadData - Updated lead fields.
 * @returns {Promise<{ lead: Object }>}
 */
export const updateLead = async (id, leadData) => {
  const response = await api.put(`/leads/${id}`, leadData);
  return response.data; // { success, lead }
};

// ──────────────────────────────────────────────────────────────────────────────
// updateLeadStatus
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Partially updates only the status of a lead (PATCH).
 *
 * More efficient than a full PUT when only the Kanban status changes.
 *
 * @param {string} id     - Lead ID.
 * @param {string} status - New status value (must match the backend enum).
 * @returns {Promise<{ lead: Object }>}
 */
export const updateLeadStatus = async (id, status) => {
  const response = await api.patch(`/leads/${id}/status`, { status });
  return response.data; // { success, lead }
};

// ──────────────────────────────────────────────────────────────────────────────
// deleteLead
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Deletes a lead by its ID.
 *
 * @param {string} id - Lead ID.
 * @returns {Promise<{ message: string }>}
 */
export const deleteLead = async (id) => {
  const response = await api.delete(`/leads/${id}`);
  return response.data; // { success, message }
};

// ──────────────────────────────────────────────────────────────────────────────
// getLeadStats
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Retrieves aggregated lead statistics grouped by status.
 *
 * Maps to: GET /api/leads/stats
 * (Spec note: the task refers to this as /stats/summary — the actual backend
 *  route is /stats as defined in leadRoutes.js.)
 *
 * @returns {Promise<Object>} Stats object with counts per status and totals.
 */
export const getLeadStats = async () => {
  const response = await api.get('/leads/stats');
  return response.data; // { success, stats }
};

// ──────────────────────────────────────────────────────────────────────────────
// getMonthlyStats
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Retrieves monthly lead creation trend data for the analytics chart.
 *
 * Maps to: GET /api/leads/monthly-stats
 * (Spec note: the task refers to this as /stats/monthly — the actual backend
 *  route is /monthly-stats as defined in leadRoutes.js.)
 *
 * @returns {Promise<Object>} Array of { month, count } objects.
 */
export const getMonthlyStats = async () => {
  const response = await api.get('/leads/monthly-stats');
  return response.data; // { success, data }
};

// ──────────────────────────────────────────────────────────────────────────────
// Default export for convenience
// ──────────────────────────────────────────────────────────────────────────────

const leadService = {
  getLeads,
  createLead,
  updateLead,
  updateLeadStatus,
  deleteLead,
  getLeadStats,
  getMonthlyStats,
};

export default leadService;
