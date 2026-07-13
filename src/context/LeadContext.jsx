/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import leadService from '../services/leadService';
import toast from 'react-hot-toast';

// ──────────────────────────────────────────────────────────────────────────────
// HELPERS
// ──────────────────────────────────────────────────────────────────────────────

/**
 * Maps a raw MongoDB document (with `_id`) to the shape the UI expects (`id`).
 * @param {Object} lead - Raw lead object from the API.
 * @returns {Object} Normalised lead with `id` field.
 */
const normaliseLead = (lead) => {
  if (!lead) return lead;
  const { _id, ...rest } = lead;
  delete rest.__v;
  return { id: _id, ...rest };
};

// ──────────────────────────────────────────────────────────────────────────────
// CONTEXT
// ──────────────────────────────────────────────────────────────────────────────

export const LeadContext = createContext(null);

/**
 * LeadProvider — manages the lead lifecycle with backend API calls via leadService.
 *
 * State:
 *  - leads      : normalised lead array
 *  - isLoading  : true while API calls are in-flight
 *  - pagination : pagination metadata
 */
export const LeadProvider = ({ children }) => {
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, totalPages: 1, totalResults: 0 });
  const [error, setError] = useState(null);

  // ── fetchLeads ─────────────────────────────────────────────────────────────
  /**
   * Fetches leads from the backend API with optional search and filter parameters.
   * @param {Object} params - Query parameters.
   */
  const fetchLeads = useCallback(async (params = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await leadService.getLeads(params);
      const rawLeads = response?.leads || response?.data || [];
      setLeads(rawLeads.map(normaliseLead));

      if (response?.pagination) {
        setPagination(response.pagination);
      } else {
        setPagination({
          page: params.page || 1,
          limit: params.limit || 10,
          totalPages: Math.ceil((response?.count || rawLeads.length) / (params.limit || 10)),
          totalResults: response?.count || rawLeads.length,
        });
      }
    } catch (err) {
      console.error('Failed to fetch leads:', err);
      const errMsg = err?.response?.data?.message || err?.message || 'Failed to load leads';
      setError(errMsg);
      toast.error(errMsg);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── Initial fetch on mount ────────────────────────────────────────────────
  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLeads();
    }, 0);
    return () => clearTimeout(timer);
  }, [fetchLeads]);

  // ── addLead ────────────────────────────────────────────────────────────────
  /**
   * Creates a new lead via the backend.
   * @param {Object} leadData - Lead fields.
   */
  const addLead = useCallback(async (leadData) => {
    setIsLoading(true);
    try {
      const response = await leadService.createLead(leadData);
      const newLead = normaliseLead(response?.lead || response?.data || response);
      setLeads((prev) => [newLead, ...prev]);
      toast.success('Lead created successfully!');
    } catch (err) {
      console.error('Failed to add lead:', err);
      const errMsg = err?.response?.data?.message || err?.message || 'Failed to create lead';
      toast.error(errMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── updateLead ─────────────────────────────────────────────────────────────
  /**
   * Updates a lead's fields via the backend.
   * @param {string} id - Lead ID.
   * @param {Object} updatedData - Form fields to update.
   */
  const updateLead = useCallback(async (id, updatedData) => {
    setIsLoading(true);
    try {
      const response = await leadService.updateLead(id, updatedData);
      const updated = normaliseLead(response?.lead || response?.data || response);
      setLeads((prev) =>
        prev.map((lead) => (lead.id === id ? { ...lead, ...updated } : lead))
      );
      toast.success('Lead updated successfully!');
    } catch (err) {
      console.error('Failed to update lead:', err);
      const errMsg = err?.response?.data?.message || err?.message || 'Failed to update lead';
      toast.error(errMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── updateLeadStatus ───────────────────────────────────────────────────────
  /**
   * Partially updates only status of a lead via status PATCH endpoint.
   * @param {string} id - Lead ID.
   * @param {string} status - New status.
   */
  const updateLeadStatus = useCallback(async (id, status) => {
    setIsLoading(true);
    try {
      const response = await leadService.updateLeadStatus(id, status);
      const updated = normaliseLead(response?.lead || response?.data || response);
      setLeads((prev) =>
        prev.map((lead) => (lead.id === id ? { ...lead, ...updated } : lead))
      );
      toast.success(`Status updated to ${status}`);
    } catch (err) {
      console.error('Failed to update lead status:', err);
      const errMsg = err?.response?.data?.message || err?.message || 'Failed to update status';
      toast.error(errMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── deleteLead ─────────────────────────────────────────────────────────────
  /**
   * Deletes a lead via the backend.
   * @param {string} id - Lead ID.
   */
  const deleteLead = useCallback(async (id) => {
    setIsLoading(true);
    try {
      await leadService.deleteLead(id);
      setLeads((prev) => prev.filter((lead) => lead.id !== id));
      toast.success('Lead deleted successfully!');
    } catch (err) {
      console.error('Failed to delete lead:', err);
      const errMsg = err?.response?.data?.message || err?.message || 'Failed to delete lead';
      toast.error(errMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── getLeadById ────────────────────────────────────────────────────────────
  /**
   * Finds a lead in local state by its id.
   * @param {string} id
   * @returns {Object|undefined}
   */
  const getLeadById = useCallback(
    (id) => leads.find((lead) => lead.id === id),
    [leads]
  );

  return (
    <LeadContext.Provider
      value={{
        leads,
        isLoading,
        loading: isLoading, // Backwards compatibility
        pagination,
        error,
        fetchLeads,
        addLead,
        updateLead,
        updateLeadStatus,
        deleteLead,
        getLeadById,
      }}
    >
      {children}
    </LeadContext.Provider>
  );
};

/**
 * Custom hook to consume LeadContext.
 */
export const useLeads = () => {
  const context = useContext(LeadContext);
  if (!context) {
    throw new Error('useLeads must be used within a LeadProvider');
  }
  return context;
};

export default LeadContext;
