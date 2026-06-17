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
  New: 'bg-blue-50 text-blue-700 ring-blue-600/10',
  Contacted: 'bg-sky-50 text-sky-700 ring-sky-600/10',
  Qualified: 'bg-amber-50 text-amber-700 ring-amber-600/10',
  Proposal: 'bg-violet-50 text-violet-700 ring-violet-600/10',
  Won: 'bg-emerald-50 text-emerald-700 ring-emerald-600/10',
  Lost: 'bg-red-50 text-red-700 ring-red-600/10',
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
    <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm overflow-hidden">
      {/* Section header */}
      <div className="px-6 py-5 border-b border-slate-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center ring-1 ring-blue-500/10">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-slate-900">
                Recent Leads
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Last 5 leads added to the pipeline
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Empty state */}
      {recentLeads.length === 0 ? (
        <div className="px-6 py-12 text-center">
          <p className="text-sm text-slate-400">No leads added yet.</p>
        </div>
      ) : (
        /* Table container with horizontal scroll on mobile */
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-100">
                <th className="px-6 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-6 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                  Date Added
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {recentLeads.map((lead, index) => {
                const badgeClasses =
                  STATUS_BADGES[lead.status] || STATUS_BADGES.New;

                return (
                  <tr
                    key={lead.id || index}
                    className="group hover:bg-slate-50/50 transition-colors duration-150"
                  >
                    {/* Name cell with avatar initial */}
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-xs font-semibold text-slate-600 shrink-0">
                          {lead.name
                            ?.split(' ')
                            .map((n) => n[0])
                            .join('')
                            .substring(0, 2)
                            .toUpperCase() || '?'}
                        </div>
                        <span className="text-sm font-medium text-slate-800">
                          {lead.name}
                        </span>
                      </div>
                    </td>

                    {/* Company cell */}
                    <td className="px-6 py-3.5 whitespace-nowrap">
                      <span className="text-sm text-slate-600">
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
                      <span className="text-sm text-slate-500">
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
