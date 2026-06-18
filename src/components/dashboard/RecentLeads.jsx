import React from 'react';
import { Clock } from 'lucide-react';

/**
 * @typedef {Object} Lead
 * @property {string} id - Unique lead identifier
 * @property {string} name - Contact name
 * @property {string} company - Company name
 * @property {'New'|'Contacted'|'Qualified'|'Proposal'|'Won'|'Lost'} status - Pipeline stage
 * @property {string} date - Date added (ISO string or human-readable string)
 */

/**
 * Status badge styling configuration.
 * Maps each pipeline status to a consistent visual badge style.
 *
 * @type {Record<string, {classes: string}>}
 */
const STATUS_BADGES = {
  New: 'bg-blue-50 dark:bg-blue-950/20 text-blue-700 dark:text-blue-400 ring-blue-600/10 dark:ring-blue-500/20',
  Contacted: 'bg-sky-50 dark:bg-sky-950/20 text-sky-700 dark:text-sky-400 ring-sky-600/10 dark:ring-sky-500/20',
  'Meeting Scheduled': 'bg-amber-50 dark:bg-amber-950/20 text-amber-700 dark:text-amber-400 ring-amber-600/10 dark:ring-amber-500/20',
  'Proposal Sent': 'bg-violet-50 dark:bg-violet-950/20 text-violet-700 dark:text-violet-400 ring-violet-600/10 dark:ring-violet-500/20',
  Won: 'bg-emerald-50 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-400 ring-emerald-600/10 dark:ring-emerald-500/20',
  Lost: 'bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 ring-red-600/10 dark:ring-red-500/20',
};

/**
 * Formats a date string into a short, human-friendly display format.
 * Falls back to the raw string if parsing fails.
 *
 * @param {string} dateStr - Date string to format
 * @returns {string} Formatted date like "Jun 15, 2025"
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
 * RecentLeads displays the 5 most recently added leads in a clean,
 * responsive table layout.
 *
 * On mobile viewports the table scrolls horizontally inside a rounded container.
 * Each row includes the contact name, company, a colored status badge, and the date added.
 *
 * @param {{ leads: Lead[] }} props
 * @returns {React.ReactElement}
 */
const RecentLeads = ({ leads = [] }) => {
  // Take only the last 5 leads (most recent first)
  const recentLeads = leads.slice(-5).reverse();

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm overflow-hidden transition-colors duration-200">
      {/* Section header */}
      <div className="px-6 py-5 border-b border-slate-100 dark:border-slate-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/30 text-blue-600 dark:text-blue-400 flex items-center justify-center ring-1 ring-blue-500/10 dark:ring-blue-500/20">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-white">
                Recent Leads
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                Last 5 leads added to the pipeline
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {recentLeads.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-sm text-slate-400 dark:text-slate-500">No leads added yet.</p>
        </div>
      ) : (
        /* Table container with horizontal scroll on mobile */
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-700">
                <th className="px-6 py-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-[11px] font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  Date Added
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-700/50">
              {recentLeads.map((lead, index) => {
                const badgeClasses =
                  STATUS_BADGES[lead.status] || STATUS_BADGES.New;

                return (
                  <tr
                    key={lead.id || index}
                    className="group hover:bg-slate-50/50 dark:hover:bg-slate-700/30 transition-colors duration-150"
                  >
                    {/* Name cell with avatar initial */}
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-105 to-slate-200 dark:from-slate-700 dark:to-slate-600 flex items-center justify-center text-xs font-semibold text-slate-600 dark:text-slate-300 shrink-0">
                          {lead.name
                            ?.split(' ')
                            .map((n) => n[0])
                            .join('')
                            .substring(0, 2)
                            .toUpperCase() || '?'}
                        </div>
                        <span className="text-sm font-medium text-slate-800 dark:text-white">
                          {lead.name}
                        </span>
                      </div>
                    </td>

                    {/* Company cell */}
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <span className="text-sm text-slate-600 dark:text-slate-300">
                        {lead.company}
                      </span>
                    </td>

                    {/* Status badge cell */}
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ring-1 ring-inset ${badgeClasses}`}
                      >
                        {lead.status}
                      </span>
                    </td>

                    {/* Date cell */}
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <span className="text-sm text-slate-550 dark:text-slate-400">
                        {formatDate(lead.date)}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RecentLeads;
