import React from 'react';

/**
 * Status configuration map.
 * Each pipeline status is mapped to its Tailwind color classes for
 * background, text, and ring (used with `ring-inset` for subtle borders).
 *
 * @type {Record<string, {bg: string, text: string, ring: string, dot: string}>}
 */
const STATUS_STYLES = {
  New: {
    bg: 'bg-slate-50 dark:bg-slate-900/50',
    text: 'text-slate-700 dark:text-slate-300',
    ring: 'ring-slate-600/10 dark:ring-slate-500/20',
    dot: 'bg-slate-400 dark:bg-slate-500',
  },
  Contacted: {
    bg: 'bg-sky-50 dark:bg-sky-900/20',
    text: 'text-sky-700 dark:text-sky-300',
    ring: 'ring-sky-600/10 dark:ring-sky-500/20',
    dot: 'bg-sky-400',
  },
  'Meeting Scheduled': {
    bg: 'bg-amber-50 dark:bg-amber-900/20',
    text: 'text-amber-700 dark:text-amber-300',
    ring: 'ring-amber-600/10 dark:ring-amber-500/20',
    dot: 'bg-amber-400',
  },
  'Proposal Sent': {
    bg: 'bg-violet-50 dark:bg-violet-900/20',
    text: 'text-violet-700 dark:text-violet-300',
    ring: 'ring-violet-600/10 dark:ring-violet-500/20',
    dot: 'bg-violet-400',
  },
  Won: {
    bg: 'bg-emerald-50 dark:bg-emerald-900/20',
    text: 'text-emerald-700 dark:text-emerald-300',
    ring: 'ring-emerald-600/10 dark:ring-emerald-500/20',
    dot: 'bg-emerald-400',
  },
  Lost: {
    bg: 'bg-red-50 dark:bg-red-900/20',
    text: 'text-red-700 dark:text-red-300',
    ring: 'ring-red-600/10 dark:ring-red-500/20',
    dot: 'bg-red-400',
  },
};

/**
 * StatusBadge renders a pill-shaped, color-coded badge for a lead's pipeline status.
 *
 * Each status maps to a distinct color palette for instant visual recognition.
 * Includes a small leading dot indicator for enhanced scanability in tables.
 *
 * @param {{ status: string }} props
 * @param {string} props.status - One of the pipeline status values
 * @returns {React.ReactElement}
 */
const StatusBadge = ({ status }) => {
  // Fallback to 'New' styling if an unknown status is provided
  const style = STATUS_STYLES[status] || STATUS_STYLES.New;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ring-1 ring-inset ${style.bg} ${style.text} ${style.ring}`}
    >
      {/* Small colored dot preceding the label */}
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {status}
    </span>
  );
};

export default StatusBadge;
