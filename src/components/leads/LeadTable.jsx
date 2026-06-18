import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * @typedef {Object} Lead
 * @property {string} id - Unique identifier
 * @property {string} name - Contact full name
 * @property {string} company - Company name
 * @property {string} email - Email address
 * @property {string} [phone] - Phone number
 * @property {string} status - Pipeline status
 * @property {string} source - Lead source channel
 * @property {string} date - Date added
 */

/**
 * Formats a date string into a short, locale-aware format.
 * Falls back to the raw string if parsing fails.
 *
 * @param {string} dateStr - ISO date string
 * @returns {string} e.g. "Jun 14, 2025"
 */
const formatDate = (dateStr) => {
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
};

/**
 * @typedef {Object} LeadTableProps
 * @property {Lead[]} leads - Array of lead objects to display
 * @property {(lead: Lead) => void} onEdit - Edit callback
 * @property {(id: string) => void} onDelete - Delete callback
 */

/**
 * LeadTable renders all leads in a full-width responsive table.
 *
 * Columns: Name, Company, Status, Email, Source, Date Added, Actions.
 * Includes avatar initials in the Name column, StatusBadge for status,
 * and hover-reveal edit/delete actions.
 *
 * Designed for the desktop view; on smaller screens the table container
 * scrolls horizontally to maintain readability.
 *
 * @param {LeadTableProps} props
 * @returns {React.ReactElement}
 */
const LeadTable = ({ leads = [], onEdit, onDelete }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm overflow-hidden">
      {/* Horizontal scroll wrapper for narrow viewports */}
      <div className="overflow-x-auto">
        <table className="w-full text-left min-w-[800px]">
          {/* Column headers */}
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50">
              <th className="px-6 py-3.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Company
              </th>
              <th className="px-6 py-3.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Source
              </th>
              <th className="px-6 py-3.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                Date Added
              </th>
              <th className="px-6 py-3.5 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider text-right">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
            {leads.length === 0 ? (
              /* Empty state row */
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-16 text-center text-sm text-slate-400 dark:text-slate-500"
                >
                  No leads found. Add your first lead to get started.
                </td>
              </tr>
            ) : (
              leads.map((lead) => {
                // Generate initials from the lead's name
                const initials = lead.name
                  ?.split(' ')
                  .map((w) => w[0])
                  .join('')
                  .substring(0, 2)
                  .toUpperCase() || '?';

                return (
                  <tr
                    key={lead.id}
                    className="group hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors duration-150"
                  >
                    {/* Name cell with avatar */}
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-[11px] font-bold shrink-0 shadow-sm shadow-blue-500/15">
                          {initials}
                        </div>
                        <span className="text-sm font-medium text-slate-800 dark:text-white">
                          {lead.name}
                        </span>
                      </div>
                    </td>

                    {/* Company */}
                    <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-600 dark:text-slate-300">
                      {lead.company}
                    </td>

                    {/* Status badge */}
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <StatusBadge status={lead.status} />
                    </td>

                    {/* Email */}
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <a
                        href={`mailto:${lead.email}`}
                        className="text-sm text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                      >
                        {lead.email}
                      </a>
                    </td>

                    {/* Source */}
                    <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                      {lead.source}
                    </td>

                    {/* Date added */}
                    <td className="px-6 py-3.5 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400">
                      {formatDate(lead.date)}
                    </td>

                    {/* Action buttons */}
                    <td className="px-6 py-3.5 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          onClick={() => onEdit(lead)}
                          className="p-1.5 rounded-lg text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition-all duration-150 cursor-pointer"
                          aria-label={`Edit ${lead.name}`}
                          title="Edit lead"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDelete(lead.id)}
                          className="p-1.5 rounded-lg text-slate-400 dark:text-slate-500 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all duration-150 cursor-pointer"
                          aria-label={`Delete ${lead.name}`}
                          title="Delete lead"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LeadTable;
