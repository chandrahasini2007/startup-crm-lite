import React, { useState, useCallback } from 'react';
import {
  Plus,
  LayoutGrid,
  List,
  Users,
} from 'lucide-react';
import toast from 'react-hot-toast';

import LeadForm from '../components/leads/LeadForm';
import LeadCard from '../components/leads/LeadCard';
import LeadTable from '../components/leads/LeadTable';
import SearchBar from '../components/common/SearchBar';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';

// ──────────────────────────────────────────────────────────────
// SAMPLE DATA
// Realistic seed data for the leads pipeline.
// Will be replaced by real context/API data in Phase 8.
// ──────────────────────────────────────────────────────────────

/**
 * Initial seed leads for demo purposes.
 * @type {Array<Object>}
 */
const INITIAL_LEADS = [
  {
    id: '1',
    name: 'Sarah Chen',
    company: 'TechVentures Inc.',
    email: 'sarah@techventures.com',
    phone: '+1 (555) 234-5678',
    status: 'New',
    source: 'Website',
    date: '2025-06-14',
  },
  {
    id: '2',
    name: 'Michael Park',
    company: 'DataFlow Systems',
    email: 'michael.park@dataflow.io',
    phone: '+1 (555) 345-6789',
    status: 'Contacted',
    source: 'LinkedIn',
    date: '2025-06-13',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    company: 'CloudScale AI',
    email: 'emily@cloudscale.ai',
    phone: '',
    status: 'Meeting Scheduled',
    source: 'Referral',
    date: '2025-06-12',
  },
  {
    id: '4',
    name: 'James Wilson',
    company: 'FinEdge Solutions',
    email: 'jwilson@finedge.com',
    phone: '+1 (555) 456-7890',
    status: 'Proposal Sent',
    source: 'Cold Call',
    date: '2025-06-11',
  },
  {
    id: '5',
    name: 'Aisha Patel',
    company: 'GreenTech Labs',
    email: 'aisha@greentechlabs.com',
    phone: '+1 (555) 567-8901',
    status: 'Won',
    source: 'Email Campaign',
    date: '2025-06-10',
  },
  {
    id: '6',
    name: 'Carlos Mendez',
    company: 'UrbanLogix',
    email: 'carlos.m@urbanlogix.com',
    phone: '',
    status: 'Lost',
    source: 'Website',
    date: '2025-06-09',
  },
  {
    id: '7',
    name: 'Lisa Thompson',
    company: 'Quantum Retail',
    email: 'lisa.t@quantumretail.com',
    phone: '+1 (555) 678-9012',
    status: 'Contacted',
    source: 'Referral',
    date: '2025-06-08',
  },
  {
    id: '8',
    name: 'David Kim',
    company: 'NovaPay',
    email: 'dkim@novapay.com',
    phone: '+1 (555) 789-0123',
    status: 'New',
    source: 'LinkedIn',
    date: '2025-06-07',
  },
];

// ──────────────────────────────────────────────────────────────
// LEADS PAGE
// ──────────────────────────────────────────────────────────────

/**
 * Leads is the main lead management page (path: `/leads`).
 *
 * Manages the full CRUD lifecycle:
 * - **Create**: Opens the LeadForm modal in create mode
 * - **Read**: Displays leads in either card or table view with search filtering
 * - **Update**: Opens the LeadForm modal pre-filled with selected lead data
 * - **Delete**: Removes a lead with confirmation and toast notification
 *
 * State:
 * - `leads` — The lead data array (local state, will move to context in Phase 8)
 * - `isModalOpen` — Controls the form modal visibility
 * - `selectedLead` — The lead being edited (null = create mode)
 * - `viewMode` — Toggle between 'card' and 'table' display
 * - `searchQuery` — Text filter applied to name, company, and email
 *
 * @returns {React.ReactElement}
 */
const Leads = () => {
  // ── State management ──────────────────────────────────────
  const [leads, setLeads] = useState(INITIAL_LEADS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedLead, setSelectedLead] = useState(null);
  const [viewMode, setViewMode] = useState('table');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('All');

  // ── Derived state ─────────────────────────────────────────

  /**
   * Filter leads by status and search query (name, company, email).
   */
  const filteredLeads = leads
    .filter((lead) => activeFilter === 'All' || lead.status === activeFilter)
    .filter((lead) =>
      lead.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      lead.email.toLowerCase().includes(searchQuery.toLowerCase())
    );

  // ── CRUD handlers ─────────────────────────────────────────

  /**
   * Opens the modal in create mode (no selectedLead).
   */
  const handleOpenCreate = useCallback(() => {
    setSelectedLead(null);
    setIsModalOpen(true);
  }, []);

  /**
   * Opens the modal pre-populated with an existing lead's data for editing.
   * @param {Object} lead - The lead to edit
   */
  const handleOpenEdit = useCallback((lead) => {
    setSelectedLead(lead);
    setIsModalOpen(true);
  }, []);

  /**
   * Closes the form modal and resets the selected lead.
   */
  const handleCloseModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedLead(null);
  }, []);

  /**
   * Clears both search input and status filter back to initial states.
   */
  const handleClearFilters = useCallback(() => {
    setSearchQuery('');
    setActiveFilter('All');
  }, []);

  /**
   * Handles form submission for both create and update operations.
   * Generates a unique ID for new leads using Date.now().
   * Shows success toast on completion.
   *
   * @param {Object} formData - The validated lead data from LeadForm
   */
  const handleSubmit = useCallback(
    (formData) => {
      if (selectedLead) {
        // ── UPDATE existing lead ──
        setLeads((prev) =>
          prev.map((lead) =>
            lead.id === selectedLead.id
              ? { ...lead, ...formData }
              : lead
          )
        );
        toast.success(`${formData.name} updated successfully`, {
          icon: '✏️',
          style: {
            borderRadius: '10px',
            background: '#f0fdf4',
            color: '#166534',
            border: '1px solid #bbf7d0',
          },
        });
      } else {
        // ── CREATE new lead ──
        const newLead = {
          ...formData,
          id: Date.now().toString(),
          date: new Date().toISOString().split('T')[0],
        };
        setLeads((prev) => [newLead, ...prev]);
        toast.success(`${formData.name} added to pipeline`, {
          icon: '🎉',
          style: {
            borderRadius: '10px',
            background: '#f0fdf4',
            color: '#166534',
            border: '1px solid #bbf7d0',
          },
        });
      }

      handleCloseModal();
    },
    [selectedLead, handleCloseModal]
  );

  /**
   * Deletes a lead by its ID after user confirmation.
   * Shows a red-themed toast notification.
   *
   * @param {string} id - The lead ID to delete
   */
  const handleDelete = useCallback((id) => {
    const lead = leads.find((l) => l.id === id);
    if (!lead) return;

    // Confirm deletion
    const confirmed = window.confirm(
      `Are you sure you want to delete "${lead.name}"? This action cannot be undone.`
    );
    if (!confirmed) return;

    setLeads((prev) => prev.filter((l) => l.id !== id));
    toast.success(`${lead.name} removed from pipeline`, {
      icon: '🗑️',
      style: {
        borderRadius: '10px',
        background: '#fef2f2',
        color: '#991b1b',
        border: '1px solid #fecaca',
      },
    });
  }, [leads]);

  // ── Render ────────────────────────────────────────────────

  return (
    <div className="space-y-6">
      {/* ── Page Header ──────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Lead Management
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Organize, qualify, and track conversations with your prospects.
          </p>
        </div>
        <button
          onClick={handleOpenCreate}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm shadow-blue-500/20 hover:shadow-blue-500/30 transition-all shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Lead
        </button>
      </div>

      {/* ── Toolbar: Search + View Toggle ─────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {/* Right side: count + view toggle */}
        <div className="flex items-center justify-between md:justify-end gap-4">
          {/* Lead count badge */}
          <div className="flex items-center gap-1.5 text-sm text-slate-500">
            <Users className="w-4 h-4" />
            <span>
              <span className="font-semibold text-slate-700">{filteredLeads.length}</span>
              {' '}lead{filteredLeads.length !== 1 ? 's' : ''}
            </span>
          </div>

          {/* View mode toggle */}
          <div className="flex items-center bg-slate-100 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-md transition-all duration-150 cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              aria-label="Table view"
              title="Table view"
            >
              <List className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('card')}
              className={`p-2 rounded-md transition-all duration-150 cursor-pointer ${
                viewMode === 'card'
                  ? 'bg-white text-blue-600 shadow-sm'
                  : 'text-slate-400 hover:text-slate-600'
              }`}
              aria-label="Card view"
              title="Card view"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ── Status Filter Bar ────────────────────────────── */}
      <FilterBar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        leads={leads}
      />

      {/* ── Lead Display: Table, Card, or EmptyState ───────── */}
      {filteredLeads.length === 0 ? (
        <EmptyState
          totalLeadsCount={leads.length}
          onClearFilters={handleClearFilters}
        />
      ) : viewMode === 'table' ? (
        <LeadTable
          leads={filteredLeads}
          onEdit={handleOpenEdit}
          onDelete={handleDelete}
        />
      ) : (
        /* Card grid: 1 col mobile → 2 col tablet → 3 col desktop */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredLeads.map((lead) => (
            <LeadCard
              key={lead.id}
              lead={lead}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      {/* ── Lead Form Modal ──────────────────────────────── */}
      {isModalOpen && (
        <LeadForm
          initialData={selectedLead}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
        />
      )}
    </div>
  );
};

export default Leads;
