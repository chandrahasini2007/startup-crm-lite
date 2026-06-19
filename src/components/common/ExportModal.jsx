/**
 * ExportModal.jsx
 *
 * A full-featured modal for exporting CRM lead data as a CSV file.
 *
 * Features:
 * - Status filter (All / specific status)
 * - Date range picker (from / to)
 * - Column selector (toggle individual columns)
 * - Live preview of row count
 * - Animated entry/exit
 */

import { useState, useEffect, useMemo } from 'react';
import {
  X,
  Download,
  FileText,
  Filter,
  Calendar,
  Columns,
  CheckSquare,
  Square,
  ChevronDown,
  AlertCircle,
  CheckCircle2,
} from 'lucide-react';
import {
  EXPORT_COLUMNS,
  DEFAULT_SELECTED_COLUMNS,
  STATUS_OPTIONS,
  filterLeadsForExport,
  exportLeadsCSV,
} from '../../utils/exportHelpers';

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Section wrapper with a heading */
const Section = ({ icon: Icon, title, children }) => (
  <div className="space-y-3">
    <div className="flex items-center gap-2">
      <Icon className="w-4 h-4 text-blue-500" />
      <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{title}</h4>
    </div>
    {children}
  </div>
);

// ── Main Component ────────────────────────────────────────────────────────────

/**
 * @param {Object}   props
 * @param {Object[]} props.leads    - Full leads array from context
 * @param {Function} props.onClose  - Called when modal should close
 * @param {string}   [props.presetStatus] - Pre-selected status filter (e.g. from Leads page)
 */
const ExportModal = ({ leads, onClose, presetStatus = 'All' }) => {
  // ── State ────────────────────────────────────────────────────────
  const [statusFilter, setStatusFilter]     = useState(presetStatus);
  const [dateFrom, setDateFrom]             = useState('');
  const [dateTo, setDateTo]                 = useState('');
  const [selectedCols, setSelectedCols]     = useState(new Set(DEFAULT_SELECTED_COLUMNS));
  const [isExporting, setIsExporting]       = useState(false);
  const [exportResult, setExportResult]     = useState(null); // { count } or null
  const [visible, setVisible]               = useState(false);

  // Animate in
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 10);
    return () => clearTimeout(t);
  }, []);

  // ── Derived ──────────────────────────────────────────────────────
  const previewLeads = useMemo(
    () => filterLeadsForExport(leads, statusFilter, dateFrom, dateTo),
    [leads, statusFilter, dateFrom, dateTo]
  );

  const allColsSelected  = selectedCols.size === EXPORT_COLUMNS.length;
  const someColsSelected = selectedCols.size > 0 && !allColsSelected;

  // ── Handlers ─────────────────────────────────────────────────────

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 200);
  };

  const toggleColumn = (key) => {
    setSelectedCols((prev) => {
      const next = new Set(prev);
      next.has(key) ? next.delete(key) : next.add(key);
      return next;
    });
  };

  const toggleAllColumns = () => {
    if (allColsSelected) {
      // Keep at least one column selected
      setSelectedCols(new Set([EXPORT_COLUMNS[0].key]));
    } else {
      setSelectedCols(new Set(EXPORT_COLUMNS.map((c) => c.key)));
    }
  };

  const handleExport = () => {
    if (selectedCols.size === 0 || previewLeads.length === 0) return;

    setIsExporting(true);
    setExportResult(null);

    // Small delay to show loading state
    setTimeout(() => {
      const result = exportLeadsCSV(leads, {
        statusFilter,
        dateFrom,
        dateTo,
        columnKeys: [...selectedCols],
        fileName: 'crm-leads',
      });
      setExportResult(result);
      setIsExporting(false);
    }, 300);
  };

  // ── Render ───────────────────────────────────────────────────────

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={handleClose}
        className={`fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-200 ${
          visible ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Panel */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none`}
      >
        <div
          className={`pointer-events-auto w-full max-w-lg bg-white dark:bg-slate-800 rounded-2xl shadow-2xl shadow-black/20 border border-slate-200/80 dark:border-slate-700 transition-all duration-200 ${
            visible ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-4'
          }`}
        >
          {/* ── Header ───────────────────────────────────────── */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 dark:bg-blue-900/30 flex items-center justify-center">
                <FileText className="w-4.5 h-4.5 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white leading-tight">
                  Export Leads
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                  Download as CSV file
                </p>
              </div>
            </div>
            <button
              id="export-modal-close"
              onClick={handleClose}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* ── Body ─────────────────────────────────────────── */}
          <div className="px-6 py-5 space-y-5 max-h-[60vh] overflow-y-auto">

            {/* ── Status Filter ──────────────────────────────── */}
            <Section icon={Filter} title="Filter by Status">
              <div className="flex flex-wrap gap-2">
                {STATUS_OPTIONS.map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer border ${
                      statusFilter === status
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/20'
                        : 'bg-white dark:bg-slate-700 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400'
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </Section>

            {/* ── Date Range ─────────────────────────────────── */}
            <Section icon={Calendar} title="Date Range (optional)">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">
                    From
                  </label>
                  <input
                    id="export-date-from"
                    type="date"
                    value={dateFrom}
                    onChange={(e) => setDateFrom(e.target.value)}
                    max={dateTo || undefined}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-colors cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 dark:text-slate-400 mb-1 font-medium">
                    To
                  </label>
                  <input
                    id="export-date-to"
                    type="date"
                    value={dateTo}
                    onChange={(e) => setDateTo(e.target.value)}
                    min={dateFrom || undefined}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-colors cursor-pointer"
                  />
                </div>
              </div>
              {(dateFrom || dateTo) && (
                <button
                  onClick={() => { setDateFrom(''); setDateTo(''); }}
                  className="text-xs text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors cursor-pointer underline underline-offset-2"
                >
                  Clear date range
                </button>
              )}
            </Section>

            {/* ── Column Selector ────────────────────────────── */}
            <Section icon={Columns} title="Select Columns">
              {/* Select All toggle */}
              <button
                onClick={toggleAllColumns}
                className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400 font-semibold hover:text-blue-700 dark:hover:text-blue-300 transition-colors cursor-pointer"
              >
                {allColsSelected ? (
                  <CheckSquare className="w-3.5 h-3.5" />
                ) : someColsSelected ? (
                  <CheckSquare className="w-3.5 h-3.5 opacity-50" />
                ) : (
                  <Square className="w-3.5 h-3.5" />
                )}
                {allColsSelected ? 'Deselect all' : 'Select all'}
              </button>

              <div className="grid grid-cols-2 gap-1.5">
                {EXPORT_COLUMNS.map((col) => {
                  const isChecked = selectedCols.has(col.key);
                  return (
                    <button
                      key={col.key}
                      onClick={() => toggleColumn(col.key)}
                      className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-150 cursor-pointer text-left border ${
                        isChecked
                          ? 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-700 text-blue-700 dark:text-blue-300'
                          : 'bg-white dark:bg-slate-700/50 border-slate-200 dark:border-slate-600 text-slate-500 dark:text-slate-400 hover:border-slate-300 dark:hover:border-slate-500 hover:text-slate-700 dark:hover:text-slate-200'
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="w-3 h-3 shrink-0 text-blue-500" />
                      ) : (
                        <Square className="w-3 h-3 shrink-0" />
                      )}
                      <span className="truncate">{col.label}</span>
                    </button>
                  );
                })}
              </div>
            </Section>
          </div>

          {/* ── Footer ───────────────────────────────────────── */}
          <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-700 space-y-3">

            {/* Preview count / result feedback */}
            {exportResult ? (
              <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400 font-medium">
                <CheckCircle2 className="w-4 h-4" />
                {exportResult.count} lead{exportResult.count !== 1 ? 's' : ''} exported successfully!
              </div>
            ) : previewLeads.length === 0 ? (
              <div className="flex items-center gap-2 text-sm text-amber-600 dark:text-amber-400">
                <AlertCircle className="w-4 h-4" />
                No leads match the current filters.
              </div>
            ) : (
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <ChevronDown className="w-4 h-4 rotate-[-90deg] text-blue-500" />
                <span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {previewLeads.length}
                  </span>{' '}
                  lead{previewLeads.length !== 1 ? 's' : ''} •{' '}
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    {selectedCols.size}
                  </span>{' '}
                  column{selectedCols.size !== 1 ? 's' : ''} will be exported
                </span>
              </div>
            )}

            <div className="flex items-center gap-3">
              <button
                id="export-modal-cancel"
                onClick={handleClose}
                className="flex-1 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-300 bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                id="export-modal-download"
                onClick={handleExport}
                disabled={isExporting || previewLeads.length === 0 || selectedCols.size === 0}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white transition-all duration-200 cursor-pointer ${
                  isExporting || previewLeads.length === 0 || selectedCols.size === 0
                    ? 'bg-blue-400 dark:bg-blue-700 opacity-60 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 shadow-sm shadow-blue-500/30 hover:shadow-blue-500/40 active:scale-95'
                }`}
              >
                {isExporting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
                    </svg>
                    Exporting…
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4" />
                    Download CSV
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ExportModal;
