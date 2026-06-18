import React, { useMemo } from 'react';

/**
 * @typedef {Object} Lead
 * @property {string} id - Unique lead identifier
 * @property {string} name - Contact name
 * @property {string} company - Company name
 * @property {'New'|'Contacted'|'Qualified'|'Proposal'|'Won'|'Lost'} status - Pipeline stage
 * @property {string} date - Date added (ISO string or display string)
 */

/**
 * Pipeline status configuration.
 * Maps each status to its display color, Tailwind background class, and sort order.
 *
 * @type {Record<string, {label: string, bg: string, text: string, order: number}>}
 */
const STATUS_CONFIG = {
  New: {
    label: 'New',
    bg: 'bg-blue-500',
    text: 'text-blue-700 dark:text-blue-400',
    lightBg: 'bg-blue-50 dark:bg-blue-950/20',
    order: 0,
  },
  Contacted: {
    label: 'Contacted',
    bg: 'bg-sky-400',
    text: 'text-sky-700 dark:text-sky-400',
    lightBg: 'bg-sky-50 dark:bg-sky-950/20',
    order: 1,
  },
  'Meeting Scheduled': {
    label: 'Meeting Scheduled',
    bg: 'bg-amber-400',
    text: 'text-amber-700 dark:text-amber-400',
    lightBg: 'bg-amber-50 dark:bg-amber-950/20',
    order: 2,
  },
  'Proposal Sent': {
    label: 'Proposal Sent',
    bg: 'bg-violet-500',
    text: 'text-violet-700 dark:text-violet-400',
    lightBg: 'bg-violet-50 dark:bg-violet-950/20',
    order: 3,
  },
  Won: {
    label: 'Won',
    bg: 'bg-emerald-500',
    text: 'text-emerald-700 dark:text-emerald-400',
    lightBg: 'bg-emerald-50 dark:bg-emerald-950/20',
    order: 4,
  },
  Lost: {
    label: 'Lost',
    bg: 'bg-red-400',
    text: 'text-red-700 dark:text-red-400',
    lightBg: 'bg-red-50 dark:bg-red-950/20',
    order: 5,
  },
};

/**
 * PipelineOverview renders a visual horizontal stacked bar representing
 * the distribution of leads across pipeline stages.
 *
 * Each colored segment is proportional to its count relative to total leads.
 * Below the bar, a legend shows each status with its count.
 *
 * @param {{ leads: Lead[] }} props
 * @returns {React.ReactElement}
 */
const PipelineOverview = ({ leads = [] }) => {
  /**
   * Compute per-status counts and percentages from the leads array.
   * Memoized to avoid recomputing on every render when leads hasn't changed.
   */
  const segments = useMemo(() => {
    const total = leads.length;
    if (total === 0) return [];

    // Count occurrences per status
    const counts = {};
    leads.forEach((lead) => {
      const status = lead.status || 'New';
      counts[status] = (counts[status] || 0) + 1;
    });

    // Build sorted segment array with percentages
    return Object.entries(counts)
      .map(([status, count]) => ({
        status,
        count,
        percentage: Math.round((count / total) * 100),
        config: STATUS_CONFIG[status] || STATUS_CONFIG.New,
      }))
      .sort((a, b) => a.config.order - b.config.order);
  }, [leads]);

  const totalLeads = leads.length;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm p-6 transition-colors duration-200">
      {/* Section header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-white">
            Pipeline Overview
          </h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
            {totalLeads} total leads across all stages
          </p>
        </div>
      </div>

      {/* Empty state */}
      {totalLeads === 0 ? (
        <div className="h-20 flex items-center justify-center text-sm text-slate-400 dark:text-slate-500">
          No leads in the pipeline yet.
        </div>
      ) : (
        <>
          {/* Stacked horizontal bar */}
          <div className="flex h-4 rounded-full overflow-hidden bg-slate-100 dark:bg-slate-900 mb-6">
            {segments.map((segment, index) => (
              <div
                key={segment.status}
                className={`${segment.config.bg} transition-all duration-500 ease-out relative group`}
                style={{ width: `${Math.max(segment.percentage, 2)}%` }}
                title={`${segment.config.label}: ${segment.count} (${segment.percentage}%)`}
              >
                {/* Hover tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2.5 py-1.5 bg-slate-800 dark:bg-slate-900 text-white text-[11px] font-medium rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-10 shadow-lg border border-transparent dark:border-slate-700">
                  {segment.config.label}: {segment.count} ({segment.percentage}%)
                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-slate-800 dark:border-t-slate-900" />
                </div>

                {/* Subtle separator between segments */}
                {index > 0 && (
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-white/30" />
                )}
              </div>
            ))}
          </div>

          {/* Legend grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {segments.map((segment) => (
              <div
                key={segment.status}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg ${segment.config.lightBg} transition-colors`}
              >
                <div
                  className={`w-2.5 h-2.5 rounded-full ${segment.config.bg} shrink-0 ring-2 ring-white dark:ring-slate-800`}
                />
                <div className="min-w-0">
                  <p className={`text-xs font-semibold ${segment.config.text} truncate`}>
                    {segment.config.label}
                  </p>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">
                    {segment.count} · {segment.percentage}%
                  </p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default PipelineOverview;
