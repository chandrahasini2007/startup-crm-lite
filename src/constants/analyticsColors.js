/**
 * Analytics Color Palette — Cherry Blossom Brand
 * Centralized color tokens for all chart components.
 * Mapped to match the existing LeadContext status values.
 */

// Primary brand colors
const BRAND_PRIMARY   = '#C94F7C'; // cherry blossom pink
const BRAND_ACCENT    = '#6C63FF'; // indigo accent
const BRAND_SUCCESS   = '#22C55E'; // green (semantic, kept)
const BRAND_WARNING   = '#F59E0B'; // amber (semantic, kept)
const BRAND_DANGER    = '#EF4444'; // red (semantic, kept)
const BRAND_SLATE     = '#B793A2'; // muted rose-slate

export const STATUS_COLORS = {
  New:                '#B793A2', // muted rose-slate
  Contacted:          '#E281A6', // soft rose (brand secondary)
  'Meeting Scheduled': '#F59E0B', // amber (semantic warning — unchanged)
  'Proposal Sent':    '#6C63FF', // indigo accent
  Won:                '#22C55E', // green (semantic success — unchanged)
  Lost:               '#EF4444', // red (semantic danger — unchanged)
};

// Aliases for convenience in funnel/short labels
export const FUNNEL_STAGE_COLORS = {
  New:      '#B793A2',
  Contacted: '#E281A6',
  Meeting:  '#F59E0B',
  Proposal: '#6C63FF',
  Won:      '#22C55E',
};

export const CHART_COLORS = {
  primary:   BRAND_PRIMARY,
  success:   BRAND_SUCCESS,
  warning:   BRAND_WARNING,
  danger:    BRAND_DANGER,
  purple:    BRAND_ACCENT,
  slate:     BRAND_SLATE,
  indigo:    '#857DFF',
  pink:      '#FF8FB3',
  cyan:      '#C94F7C',
  orange:    '#F97316',
};

export const SOURCE_COLORS = [
  '#C94F7C', // cherry blossom primary
  '#22C55E', // green
  '#F59E0B', // amber
  '#6C63FF', // indigo accent
  '#EF4444', // red
  '#E281A6', // rose secondary
  '#F97316', // orange
  '#FF8FB3', // light pink
];

export const GRADIENT_COLORS = {
  revenue: ['#22C55E', '#16A34A'],
  leads:   ['#C94F7C', '#A83860'],
  pipeline: ['#6C63FF', '#564EE5'],
};
