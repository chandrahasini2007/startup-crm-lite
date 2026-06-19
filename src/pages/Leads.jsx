import { useState, useCallback } from 'react';
import {
  Plus,
  LayoutGrid,
  List,
  Users,
  Download,
} from 'lucide-react';
import toast from 'react-hot-toast';

import LeadForm from '../components/leads/LeadForm';
import LeadCard from '../components/leads/LeadCard';
import LeadTable from '../components/leads/LeadTable';
import SearchBar from '../components/common/SearchBar';
import FilterBar from '../components/common/FilterBar';
import EmptyState from '../components/common/EmptyState';
import ExportModal from '../components/common/ExportModal';
import { useLeads } from '../context/LeadContext';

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
 * Consumes:
 * - `useLeads` Context Hook for global leads data state and CRUD operations.
 *
 * State:
 * - `isModalOpen` — Controls the form modal visibility
 * - `selectedLead` — The lead being edited (null = create mode)
 * - `viewMode` — Toggle between 'card' and 'table' display
 * - `searchQuery` — Text filter applied to name, company, and email
 *
 * @returns {React.ReactElement}
 */
const Leads = () => {
  // ── Context ───────────────────────────────────────────────
  const { leads, addLead, updateLead, deleteLead } = useLeads();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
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
        updateLead(selectedLead.id, formData);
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
        addLead(formData);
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
    [selectedLead, handleCloseModal, addLead, updateLead]
  );

  /**
   * Deletes a lead by its ID after user confirmation.
   * Shows a red-themed toast notification.
   *
   * @param {string} id - The lead ID to delete
   */
  const handleDelete = useCallback(
    (id) => {
      const lead = leads.find((l) => l.id === id);
      if (!lead) return;

      // Confirm deletion
      const confirmed = window.confirm(
        `Are you sure you want to delete "${lead.name}"? This action cannot be undone.`
      );
      if (!confirmed) return;

      deleteLead(id);
      toast.success(`${lead.name} removed from pipeline`, {
        icon: '🗑️',
        style: {
          borderRadius: '10px',
          background: '#fef2f2',
          color: '#991b1b',
          border: '1px solid #fecaca',
        },
      });
    },
    [leads, deleteLead]
  );

  // ── Render ────────────────────────────────────────────────

  return (
    <div className="space-y-6">
      {/* ── Page Header ──────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Lead Management
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Organize, qualify, and track conversations with your prospects.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 md:py-2.5 min-h-[44px] md:min-h-0 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-sm font-semibold rounded-lg border border-slate-200 dark:border-slate-700 shadow-sm transition-all shrink-0 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Export Data
          </button>
          <button
            onClick={handleOpenCreate}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 md:py-2.5 min-h-[44px] md:min-h-0 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm shadow-blue-500/20 hover:shadow-blue-500/30 transition-all shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add Lead
          </button>
        </div>
      </div>

      {/* ── Toolbar: Search + View Toggle ─────────────────── */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 bg-white dark:bg-slate-800 p-4 rounded-xl border border-slate-200/60 dark:border-slate-700 shadow-sm">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />

        {/* Right side: count + view toggle */}
        <div className="flex items-center justify-between md:justify-end gap-4">
          {/* Lead count badge */}
          <div className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            <Users className="w-4 h-4" />
            <span>
              <span className="font-semibold text-slate-700 dark:text-slate-200">{filteredLeads.length}</span>
              {' '}lead{filteredLeads.length !== 1 ? 's' : ''}
            </span>
          </div>

          {/* View mode toggle: Visible only on tablet (md to lg) */}
          <div className="hidden md:flex lg:hidden items-center bg-slate-100 dark:bg-slate-700 rounded-lg p-0.5">
            <button
              onClick={() => setViewMode('table')}
              className={`p-2 rounded-md transition-all duration-150 cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white dark:bg-slate-600 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-400 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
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
                  ? 'bg-white dark:bg-slate-600 text-blue-600 dark:text-blue-400 shadow-sm'
                  : 'text-slate-400 dark:text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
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
      ) : (
        <>
          {/* Card grid view:
              - Forced on mobile (block md:hidden or block lg:hidden)
              - Rendered on tablet if viewMode === 'card'
              - Hidden on desktop (lg:hidden)
          */}
          <div className={viewMode === 'card' ? 'block lg:hidden' : 'block md:hidden'}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filteredLeads.map((lead) => (
                <LeadCard
                  key={lead.id}
                  lead={lead}
                  onEdit={handleOpenEdit}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          </div>

          {/* Table view:
              - Hidden on mobile
              - Rendered on tablet if viewMode === 'table'
              - Forced on desktop (lg:block)
          */}
          <div className={viewMode === 'table' ? 'hidden md:block' : 'hidden lg:block'}>
            <LeadTable
              leads={filteredLeads}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
            />
          </div>
        </>
      )}

      {/* ── Lead Form Modal ──────────────────────────────── */}
      {isModalOpen && (
        <LeadForm
          initialData={selectedLead}
          onSubmit={handleSubmit}
          onCancel={handleCloseModal}
        />
      )}

      {/* ── Export Modal ─────────────────────────────────── */}
      {isExportModalOpen && (
        <ExportModal
          leads={leads}
          onClose={() => setIsExportModalOpen(false)}
        />
      )}
    </div>
  );
};

export default Leads;
