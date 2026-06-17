import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

/**
 * @typedef {Object} StatsCardProps
 * @property {string} title - The metric label displayed above the value
 * @property {string|number} value - The primary metric value (e.g., "1,248" or "3.4%")
 * @property {React.ElementType} icon - A Lucide React icon component to render in the card header
 * @property {number} change - Percentage change vs last month (positive, negative, or zero)
 * @property {'primary'|'success'|'warning'|'danger'} color - Theme color key for the icon container accent
 */

/**
 * StatsCard renders a single KPI metric in a card layout.
 * Displays the metric title, a prominent value, an accent-colored icon,
 * and a trend indicator showing month-over-month percentage change.
 *
 * @param {StatsCardProps} props
 * @returns {React.ReactElement}
 */
const StatsCard = ({ title, value, icon: Icon, change, color = 'primary' }) => {
  // Map semantic color names to Tailwind v4 theme-aware class sets.
  // Each key produces bg + text combos for the icon container and the change badge.
  const colorMap = {
    primary: {
      iconBg: 'bg-blue-50',
      iconText: 'text-blue-600',
      ring: 'ring-blue-500/10',
    },
    success: {
      iconBg: 'bg-emerald-50',
      iconText: 'text-emerald-600',
      ring: 'ring-emerald-500/10',
    },
    warning: {
      iconBg: 'bg-amber-50',
      iconText: 'text-amber-600',
      ring: 'ring-amber-500/10',
    },
    danger: {
      iconBg: 'bg-red-50',
      iconText: 'text-red-600',
      ring: 'ring-red-500/10',
    },
  };

  const colors = colorMap[color] || colorMap.primary;

  // Determine trend direction for styling and icon selection
  const isPositive = change > 0;
  const isNegative = change < 0;
  const isNeutral = change === 0;

  /**
   * Returns the appropriate trend icon component based on change direction.
   * @returns {React.ReactElement}
   */
  const TrendIcon = () => {
    if (isPositive) return <TrendingUp className="w-3.5 h-3.5" />;
    if (isNegative) return <TrendingDown className="w-3.5 h-3.5" />;
    return <Minus className="w-3.5 h-3.5" />;
  };

  // Trend badge color classes
  const trendClasses = isPositive
    ? 'bg-emerald-50 text-emerald-700'
    : isNegative
      ? 'bg-red-50 text-red-700'
      : 'bg-slate-100 text-slate-600';

  return (
    <div className="group bg-white rounded-xl border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300 p-6 relative overflow-hidden">
      {/* Subtle gradient accent bar at top */}
      <div
        className={`absolute top-0 left-0 right-0 h-0.5 ${colors.iconBg} opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
        style={{
          background: color === 'primary' ? '#2563EB'
            : color === 'success' ? '#22C55E'
            : color === 'warning' ? '#F59E0B'
            : '#EF4444',
        }}
      />

      {/* Header row: title + icon */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-medium text-slate-500 tracking-wide">
          {title}
        </span>
        <div
          className={`w-10 h-10 rounded-lg ${colors.iconBg} ${colors.iconText} ring-1 ${colors.ring} flex items-center justify-center transition-transform duration-300 group-hover:scale-110`}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Value row */}
      <div className="flex items-end justify-between">
        <span className="text-3xl font-bold text-slate-900 tracking-tight leading-none">
          {value}
        </span>

        {/* Trend badge */}
        <div
          className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-semibold ${trendClasses}`}
        >
          <TrendIcon />
          <span>{isNeutral ? '0%' : `${isPositive ? '+' : ''}${change}%`}</span>
        </div>
      </div>

      {/* Footer note */}
      <p className="text-xs text-slate-400 mt-3">vs last month</p>
    </div>
  );
};

export default StatsCard;
