/**
 * analyticsHelpers.js
 * Pure, memoization-friendly functions for transforming raw lead data
 * into chart-ready datasets. All functions are null-safe.
 */

import { STATUS_COLORS } from '../constants/analyticsColors';

// ─── Date Utilities ────────────────────────────────────────────────

/**
 * Returns start-of-day Date for N days ago.
 */
export const daysAgo = (n) => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  d.setDate(d.getDate() - n);
  return d;
};

/**
 * Returns start of current year.
 */
export const startOfYear = () => {
  const d = new Date();
  d.setMonth(0, 1);
  d.setHours(0, 0, 0, 0);
  return d;
};

/**
 * Filters leads array by date range.
 * @param {Array} leads
 * @param {Date} from
 * @param {Date} to
 */
export const filterLeadsByDateRange = (leads, from, to) => {
  if (!Array.isArray(leads)) return [];
  return leads.filter((lead) => {
    const d = new Date(lead.createdAt);
    return d >= from && d <= to;
  });
};

/**
 * Returns filtered leads based on a filter key string.
 * @param {Array} leads
 * @param {'7d'|'30d'|'90d'|'year'|'all'} filter
 * @param {Date|null} customFrom
 * @param {Date|null} customTo
 */
export const applyDateFilter = (leads, filter, customFrom = null, customTo = null) => {
  const now = new Date();
  now.setHours(23, 59, 59, 999);

  if (!Array.isArray(leads)) return [];

  switch (filter) {
    case '7d':
      return filterLeadsByDateRange(leads, daysAgo(7), now);
    case '30d':
      return filterLeadsByDateRange(leads, daysAgo(30), now);
    case '90d':
      return filterLeadsByDateRange(leads, daysAgo(90), now);
    case 'year':
      return filterLeadsByDateRange(leads, startOfYear(), now);
    case 'custom':
      if (customFrom && customTo) {
        return filterLeadsByDateRange(leads, new Date(customFrom), new Date(customTo));
      }
      return leads;
    default:
      return leads;
  }
};

// ─── KPI Helpers ───────────────────────────────────────────────────

/**
 * Returns distribution of leads by status.
 * @param {Array} leads
 * @returns {Array<{name, value, color, percentage}>}
 */
export const getStatusDistribution = (leads) => {
  if (!Array.isArray(leads) || leads.length === 0) return [];
  const counts = {};
  leads.forEach((lead) => {
    const s = lead.status || 'Unknown';
    counts[s] = (counts[s] || 0) + 1;
  });
  const total = leads.length;
  return Object.entries(counts).map(([name, value]) => ({
    name,
    value,
    color: STATUS_COLORS[name] || '#94A3B8',
    percentage: Math.round((value / total) * 100),
  }));
};

/**
 * Gets total pipeline value (all non-Lost leads).
 * @param {Array} leads
 */
export const getPipelineValue = (leads) => {
  if (!Array.isArray(leads)) return 0;
  return leads
    .filter((l) => l.status !== 'Lost' && l.status !== 'Won')
    .reduce((sum, l) => sum + (Number(l.value) || 0), 0);
};

/**
 * Gets total revenue from Won leads.
 * @param {Array} leads
 */
export const getWonRevenue = (leads) => {
  if (!Array.isArray(leads)) return 0;
  return leads
    .filter((l) => l.status === 'Won')
    .reduce((sum, l) => sum + (Number(l.value) || 0), 0);
};

/**
 * Average sales cycle length (wonAt - createdAt) in days.
 * Falls back to a rough estimate if wonAt is missing.
 * @param {Array} leads
 */
export const getAverageSalesCycle = (leads) => {
  if (!Array.isArray(leads)) return 0;
  const wonLeads = leads.filter((l) => l.status === 'Won' && l.createdAt);
  if (wonLeads.length === 0) return 0;

  const totalDays = wonLeads.reduce((sum, l) => {
    const start = new Date(l.createdAt);
    const end = l.wonAt ? new Date(l.wonAt) : new Date();
    const diffMs = end - start;
    return sum + Math.max(0, diffMs / (1000 * 60 * 60 * 24));
  }, 0);

  return Math.round(totalDays / wonLeads.length);
};

/**
 * Lost rate as percentage.
 * @param {Array} leads
 */
export const getLostRate = (leads) => {
  if (!Array.isArray(leads) || leads.length === 0) return 0;
  const lost = leads.filter((l) => l.status === 'Lost').length;
  return Math.round((lost / leads.length) * 100);
};

/**
 * Conversion rate (Won / Total) as percentage.
 * @param {Array} leads
 */
export const getConversionRate = (leads) => {
  if (!Array.isArray(leads) || leads.length === 0) return 0;
  const won = leads.filter((l) => l.status === 'Won').length;
  return Math.round((won / leads.length) * 100);
};

// ─── Monthly Aggregation ───────────────────────────────────────────

const MONTH_LABELS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Returns last N months as [{month, year, label}]
 */
const getLastNMonths = (n = 6) => {
  const result = [];
  const now = new Date();
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    result.push({ month: d.getMonth(), year: d.getFullYear(), label: MONTH_LABELS[d.getMonth()] });
  }
  return result;
};

/**
 * Monthly lead counts for the last 6 months.
 * @param {Array} leads
 */
export const getMonthlyLeads = (leads) => {
  if (!Array.isArray(leads)) return [];
  const months = getLastNMonths(6);
  return months.map(({ month, year, label }) => {
    const count = leads.filter((l) => {
      const d = new Date(l.createdAt);
      return d.getMonth() === month && d.getFullYear() === year;
    }).length;
    return { month: label, count, fullLabel: `${label} ${year}` };
  });
};

/**
 * Monthly conversion rate (Won/Total) for the last 6 months.
 * @param {Array} leads
 */
export const getConversionByMonth = (leads) => {
  if (!Array.isArray(leads)) return [];
  const months = getLastNMonths(6);
  return months.map(({ month, year, label }) => {
    const monthLeads = leads.filter((l) => {
      const d = new Date(l.createdAt);
      return d.getMonth() === month && d.getFullYear() === year;
    });
    const won = monthLeads.filter((l) => l.status === 'Won').length;
    const rate = monthLeads.length > 0 ? Math.round((won / monthLeads.length) * 100) : 0;
    return { month: label, rate, won, total: monthLeads.length };
  });
};

/**
 * Monthly revenue from Won deals for last 6 months.
 * @param {Array} leads
 */
export const getRevenueByMonth = (leads) => {
  if (!Array.isArray(leads)) return [];
  const months = getLastNMonths(6);
  return months.map(({ month, year, label }) => {
    const revenue = leads
      .filter((l) => {
        if (l.status !== 'Won') return false;
        const d = new Date(l.wonAt || l.createdAt);
        return d.getMonth() === month && d.getFullYear() === year;
      })
      .reduce((sum, l) => sum + (Number(l.value) || 0), 0);
    return { month: label, revenue };
  });
};

// ─── Lead Source Stats ─────────────────────────────────────────────

/**
 * Counts leads by source, sorted descending.
 * @param {Array} leads
 */
export const getLeadSourceStats = (leads) => {
  if (!Array.isArray(leads) || leads.length === 0) return [];
  const counts = {};
  leads.forEach((l) => {
    const src = l.source || 'Unknown';
    counts[src] = (counts[src] || 0) + 1;
  });
  return Object.entries(counts)
    .map(([source, count]) => ({ source, count }))
    .sort((a, b) => b.count - a.count);
};

// ─── Funnel Data ───────────────────────────────────────────────────

const FUNNEL_STAGES = ['New', 'Contacted', 'Meeting Scheduled', 'Proposal Sent', 'Won'];
const FUNNEL_SHORT = ['New', 'Contacted', 'Meeting', 'Proposal', 'Won'];
const FUNNEL_COLORS = ['#B793A2', '#E281A6', '#F59E0B', '#6C63FF', '#22C55E'];

/**
 * Generates funnel data showing pipeline stages with counts and conversion rates.
 * @param {Array} leads
 */
export const getFunnelData = (leads) => {
  if (!Array.isArray(leads) || leads.length === 0) return [];

  // Count leads at each stage (cumulative — a Won lead also passed through Contacted, etc.)
  const stageCounts = FUNNEL_STAGES.map((stage) => {
    const stageIndex = FUNNEL_STAGES.indexOf(stage);
    // Count leads that have reached this stage or beyond
    const count = leads.filter((l) => {
      const leadStageIndex = FUNNEL_STAGES.indexOf(l.status);
      return leadStageIndex >= stageIndex;
    }).length;
    return count;
  });

  const top = stageCounts[0] || 1;

  return FUNNEL_STAGES.map((stage, i) => {
    const count = stageCounts[i];
    const prevCount = i === 0 ? count : stageCounts[i - 1];
    const conversionFromPrev = prevCount > 0 ? Math.round((count / prevCount) * 100) : 0;
    const dropOff = 100 - conversionFromPrev;
    const overallPct = Math.round((count / top) * 100);

    return {
      name: FUNNEL_SHORT[i],
      fullName: stage,
      value: count,
      fill: FUNNEL_COLORS[i],
      conversionFromPrev: i === 0 ? 100 : conversionFromPrev,
      dropOff: i === 0 ? 0 : dropOff,
      overallPct,
    };
  });
};

// ─── Sales Velocity ────────────────────────────────────────────────

/**
 * Sales velocity = (Opportunities × Win Rate × Avg Deal Size) / Sales Cycle Days
 * @param {Array} leads
 * @returns {{ velocity: number, opportunities: number, winRate: number, avgDealSize: number, cycleLength: number }}
 */
export const getSalesVelocity = (leads) => {
  if (!Array.isArray(leads) || leads.length === 0) {
    return { velocity: 0, opportunities: 0, winRate: 0, avgDealSize: 0, cycleLength: 0 };
  }
  const opportunities = leads.filter((l) => l.status !== 'Lost').length;
  const won = leads.filter((l) => l.status === 'Won');
  const winRate = leads.length > 0 ? won.length / leads.length : 0;
  const avgDealSize =
    won.length > 0 ? won.reduce((s, l) => s + (Number(l.value) || 0), 0) / won.length : 0;
  const cycleLength = getAverageSalesCycle(leads) || 1;
  const velocity = Math.round((opportunities * winRate * avgDealSize) / cycleLength);

  return { velocity, opportunities, winRate: Math.round(winRate * 100), avgDealSize: Math.round(avgDealSize), cycleLength };
};

// ─── Forecast Revenue ──────────────────────────────────────────────

/**
 * Predicts next month's revenue based on average of last 6 months.
 * @param {Array} leads
 * @returns {{ predicted: number, avg: number, confidence: number, trend: number }}
 */
export const getForecastRevenue = (leads) => {
  if (!Array.isArray(leads)) return { predicted: 0, avg: 0, confidence: 0, trend: 0 };
  const monthly = getRevenueByMonth(leads);
  const nonZero = monthly.filter((m) => m.revenue > 0);
  if (nonZero.length === 0) return { predicted: 0, avg: 0, confidence: 0, trend: 0 };

  const avg = Math.round(monthly.reduce((s, m) => s + m.revenue, 0) / monthly.length);

  // Simple linear trend using last 3 vs first 3 months
  const first3 = monthly.slice(0, 3).reduce((s, m) => s + m.revenue, 0) / 3;
  const last3 = monthly.slice(3).reduce((s, m) => s + m.revenue, 0) / 3;
  const trend = first3 > 0 ? Math.round(((last3 - first3) / first3) * 100) : 0;

  // Predicted = avg + trend adjustment
  const predicted = Math.round(avg * (1 + trend / 100));
  const confidence = Math.min(95, Math.max(40, 50 + nonZero.length * 7));

  return { predicted, avg, confidence, trend };
};

// ─── Top Performers ────────────────────────────────────────────────

/**
 * Ranks sales reps by Won revenue.
 * @param {Array} leads
 * @returns {Array<{name, revenue, deals, conversionRate}>}
 */
export const getTopPerformers = (leads) => {
  if (!Array.isArray(leads) || leads.length === 0) return [];
  const reps = {};

  leads.forEach((l) => {
    const owner = l.owner || 'Unassigned';
    if (!reps[owner]) reps[owner] = { total: 0, won: 0, wonRevenue: 0 };
    reps[owner].total += 1;
    if (l.status === 'Won') {
      reps[owner].won += 1;
      reps[owner].wonRevenue += Number(l.value) || 0;
    }
  });

  return Object.entries(reps)
    .map(([name, data]) => ({
      name,
      revenue: data.wonRevenue,
      deals: data.won,
      totalLeads: data.total,
      conversionRate: data.total > 0 ? Math.round((data.won / data.total) * 100) : 0,
    }))
    .sort((a, b) => b.revenue - a.revenue)
    .slice(0, 5);
};

// ─── Activity Heatmap ──────────────────────────────────────────────

/**
 * Builds a 52-week (GitHub-style) heatmap of lead activity.
 * @param {Array} leads
 * @returns {Array<{date: string, count: number, level: 0|1|2|3|4}>}
 */
export const getActivityHeatmapData = (leads) => {
  if (!Array.isArray(leads)) return [];

  const counts = {};
  leads.forEach((l) => {
    const d = new Date(l.createdAt);
    const key = d.toISOString().split('T')[0];
    counts[key] = (counts[key] || 0) + 1;
  });

  const days = [];
  const now = new Date();
  // Build last 182 days (26 weeks)
  for (let i = 181; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = d.toISOString().split('T')[0];
    const count = counts[key] || 0;
    const level = count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : count <= 5 ? 3 : 4;
    days.push({ date: key, count, level });
  }

  return days;
};

// ─── Growth Comparison ─────────────────────────────────────────────

/**
 * Computes growth % between current period and previous period.
 * @param {Array} current
 * @param {Array} previous
 * @param {Function} metric - Function to compute metric from leads array
 */
export const getGrowthPct = (current, previous, metric) => {
  const curr = metric(current);
  const prev = metric(previous);
  if (prev === 0) return curr > 0 ? 100 : 0;
  return Math.round(((curr - prev) / prev) * 100);
};

// ─── Currency Formatter ────────────────────────────────────────────

/**
 * Formats a number as Indian Rupee string.
 * @param {number} value
 */
export const formatINR = (value) => {
  if (value === null || value === undefined) return '₹0';
  const num = Number(value);
  if (num >= 10_00_000) return `₹${(num / 10_00_000).toFixed(1)}L`;
  if (num >= 1_000) return `₹${(num / 1_000).toFixed(0)}K`;
  return `₹${num.toLocaleString('en-IN')}`;
};
