/**
 * exportHelpers.js
 *
 * Utilities for exporting CRM lead data as CSV files.
 * Provides field selection, filtering, formatting, and browser download.
 */

// ── Column Definitions ────────────────────────────────────────────────────────

/**
 * All exportable columns with display labels and data accessor functions.
 * @type {Array<{ key: string, label: string, getValue: (lead: Object) => string }>}
 */
export const EXPORT_COLUMNS = [
  {
    key: 'id',
    label: 'ID',
    getValue: (lead) => lead.id ?? '',
  },
  {
    key: 'name',
    label: 'Full Name',
    getValue: (lead) => lead.name ?? '',
  },
  {
    key: 'company',
    label: 'Company',
    getValue: (lead) => lead.company ?? '',
  },
  {
    key: 'email',
    label: 'Email',
    getValue: (lead) => lead.email ?? '',
  },
  {
    key: 'phone',
    label: 'Phone',
    getValue: (lead) => lead.phone ?? '',
  },
  {
    key: 'status',
    label: 'Status',
    getValue: (lead) => lead.status ?? '',
  },
  {
    key: 'source',
    label: 'Lead Source',
    getValue: (lead) => lead.source ?? '',
  },
  {
    key: 'value',
    label: 'Deal Value (₹)',
    getValue: (lead) => (lead.value != null ? String(lead.value) : ''),
  },
  {
    key: 'owner',
    label: 'Owner',
    getValue: (lead) => lead.owner ?? '',
  },
  {
    key: 'date',
    label: 'Date Added',
    getValue: (lead) => lead.date ?? (lead.createdAt ? lead.createdAt.split('T')[0] : ''),
  },
  {
    key: 'createdAt',
    label: 'Created At (ISO)',
    getValue: (lead) => lead.createdAt ?? '',
  },
  {
    key: 'wonAt',
    label: 'Won At (ISO)',
    getValue: (lead) => lead.wonAt ?? '',
  },
];

/** Default selected column keys for a standard export */
export const DEFAULT_SELECTED_COLUMNS = [
  'name', 'company', 'email', 'phone', 'status', 'source', 'value', 'owner', 'date',
];

// ── Filtering Helpers ─────────────────────────────────────────────────────────

/**
 * All available lead status options.
 * @type {string[]}
 */
export const STATUS_OPTIONS = [
  'All',
  'New',
  'Contacted',
  'Meeting Scheduled',
  'Proposal Sent',
  'Won',
  'Lost',
];

/**
 * Filters an array of leads by status and an optional date range.
 *
 * @param {Object[]} leads - Full leads array from context
 * @param {string}   statusFilter - Status string or 'All'
 * @param {string}   dateFrom     - ISO date string 'YYYY-MM-DD' (inclusive), or ''
 * @param {string}   dateTo       - ISO date string 'YYYY-MM-DD' (inclusive), or ''
 * @returns {Object[]} Filtered leads
 */
export const filterLeadsForExport = (leads, statusFilter, dateFrom, dateTo) => {
  return leads.filter((lead) => {
    // Status filter
    if (statusFilter !== 'All' && lead.status !== statusFilter) return false;

    // Date range filter (using date or createdAt)
    const leadDate = lead.date || (lead.createdAt ? lead.createdAt.split('T')[0] : null);
    if (leadDate) {
      if (dateFrom && leadDate < dateFrom) return false;
      if (dateTo   && leadDate > dateTo)   return false;
    }

    return true;
  });
};

// ── CSV Generation ────────────────────────────────────────────────────────────

/**
 * Escapes a single CSV cell value.
 * Wraps in double-quotes if the value contains a comma, newline, or double-quote.
 *
 * @param {string} value
 * @returns {string}
 */
const escapeCell = (value) => {
  const str = String(value ?? '');
  if (str.includes(',') || str.includes('\n') || str.includes('"')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
};

/**
 * Converts an array of lead objects into a CSV string.
 *
 * @param {Object[]} leads       - The leads to export
 * @param {string[]} columnKeys  - Keys from EXPORT_COLUMNS to include
 * @returns {string} Full CSV text including header row
 */
export const leadsToCSV = (leads, columnKeys) => {
  const selectedColumns = EXPORT_COLUMNS.filter((col) => columnKeys.includes(col.key));

  // Header row
  const header = selectedColumns.map((col) => escapeCell(col.label)).join(',');

  // Data rows
  const rows = leads.map((lead) =>
    selectedColumns.map((col) => escapeCell(col.getValue(lead))).join(',')
  );

  return [header, ...rows].join('\r\n');
};

// ── Download Trigger ──────────────────────────────────────────────────────────

/**
 * Triggers a browser file download for the given CSV content.
 *
 * @param {string} csvContent - The CSV string to download
 * @param {string} fileName   - Desired file name (without extension)
 */
export const downloadCSV = (csvContent, fileName) => {
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url  = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.href     = url;
  link.download = `${fileName}.csv`;
  link.style.display = 'none';

  document.body.appendChild(link);
  link.click();

  // Cleanup
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 500);
};

// ── High-Level Export Entry Point ─────────────────────────────────────────────

/**
 * Full export pipeline: filter → convert to CSV → download.
 *
 * @param {Object[]} leads         - Full leads array from LeadContext
 * @param {Object}   options
 * @param {string}   options.statusFilter    - Status or 'All'
 * @param {string}   options.dateFrom        - 'YYYY-MM-DD' or ''
 * @param {string}   options.dateTo          - 'YYYY-MM-DD' or ''
 * @param {string[]} options.columnKeys      - Column keys to include
 * @param {string}   [options.fileName]      - Base file name (default: 'crm-leads')
 * @returns {{ count: number }} Number of exported rows
 */
export const exportLeadsCSV = (leads, options = {}) => {
  const {
    statusFilter = 'All',
    dateFrom     = '',
    dateTo       = '',
    columnKeys   = DEFAULT_SELECTED_COLUMNS,
    fileName     = 'crm-leads',
  } = options;

  const filtered = filterLeadsForExport(leads, statusFilter, dateFrom, dateTo);

  if (filtered.length === 0) {
    return { count: 0 };
  }

  const timestamp = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
  const csv = leadsToCSV(filtered, columnKeys);
  downloadCSV(csv, `${fileName}-${timestamp}`);

  return { count: filtered.length };
};
