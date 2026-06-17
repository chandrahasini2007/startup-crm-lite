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
    bg: 'bg-slate-50',
    text: 'text-slate-700',
    ring: 'ring-slate-600/10',
    dot: 'bg-slate-400',
  },
  Contacted: {
    bg: 'bg-sky-50',
    text: 'text-sky-700',
    ring: 'ring-sky-600/10',
    dot: 'bg-sky-400',
  },
  'Meeting Scheduled': {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    ring: 'ring-amber-600/10',
    dot: 'bg-amber-400',
  },
  'Proposal Sent': {
    bg: 'bg-violet-50',
    text: 'text-violet-700',
    ring: 'ring-violet-600/10',
    dot: 'bg-violet-400',
  },
  Won: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    ring: 'ring-emerald-600/10',
    dot: 'bg-emerald-400',
  },
  Lost: {
    bg: 'bg-red-50',
    text: 'text-red-700',
    ring: 'ring-red-600/10',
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
