/**
 * Analytics Color Palette
 * Centralized color tokens for all chart components.
 * Mapped to match the existing LeadContext status values.
 */

export const STATUS_COLORS = {
  New: '#94A3B8',
  Contacted: '#2563EB',
  'Meeting Scheduled': '#F59E0B',
  'Proposal Sent': '#7C3AED',
  Won: '#22C55E',
  Lost: '#EF4444',
};

// Aliases for convenience in funnel/short labels
export const FUNNEL_STAGE_COLORS = {
  New: '#94A3B8',
  Contacted: '#2563EB',
  Meeting: '#F59E0B',
  Proposal: '#7C3AED',
  Won: '#22C55E',
};

export const CHART_COLORS = {
  primary: '#2563EB',
  success: '#22C55E',
  warning: '#F59E0B',
  danger: '#EF4444',
  purple: '#7C3AED',
  slate: '#94A3B8',
  indigo: '#6366F1',
  pink: '#EC4899',
  cyan: '#06B6D4',
  orange: '#F97316',
};

export const SOURCE_COLORS = [
  '#2563EB',
  '#22C55E',
  '#F59E0B',
  '#7C3AED',
  '#EF4444',
  '#06B6D4',
  '#F97316',
  '#EC4899',
];

export const GRADIENT_COLORS = {
  revenue: ['#22C55E', '#16A34A'],
  leads: ['#2563EB', '#1D4ED8'],
  pipeline: ['#7C3AED', '#6D28D9'],
};
