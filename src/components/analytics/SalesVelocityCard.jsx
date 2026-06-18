/**
 * SalesVelocityCard.jsx
 * Shows sales velocity metric with formula breakdown.
 */
import React from 'react';
import { Zap, TrendingUp, TrendingDown } from 'lucide-react';
import { formatINR } from '../../utils/analyticsHelpers';

const MetricRow = ({ label, value }) => (
  <div className="flex items-center justify-between py-2 border-b border-slate-50 dark:border-slate-700/50 last:border-0">
    <span className="text-xs text-slate-500 dark:text-slate-400">{label}</span>
    <span className="text-xs font-bold text-slate-800 dark:text-white">{value}</span>
  </div>
);

const SalesVelocityCard = ({ data }) => {
  const { velocity, opportunities, winRate, avgDealSize, cycleLength } = data || {};
  const isPositive = velocity > 0;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Sales Velocity</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Revenue generated per day</p>
        </div>
        <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
          <Zap className="w-4 h-4 text-amber-500 dark:text-amber-400" />
        </div>
      </div>

      {/* Primary metric */}
      <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 rounded-xl p-4 mb-4">
        <p className="text-xs text-amber-600 dark:text-amber-400 font-semibold mb-1">Daily Revenue Rate</p>
        <p className="text-3xl font-bold text-slate-900 dark:text-white">
          {formatINR(velocity)}
          <span className="text-sm text-slate-500 dark:text-slate-400 font-normal">/day</span>
        </p>
        <div className="flex items-center gap-1 mt-2">
          {isPositive ? (
            <TrendingUp className="w-3.5 h-3.5 text-emerald-500" />
          ) : (
            <TrendingDown className="w-3.5 h-3.5 text-red-400" />
          )}
          <span className={`text-xs font-semibold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
            {isPositive ? 'Pipeline is healthy' : 'Needs attention'}
          </span>
        </div>
      </div>

      {/* Formula breakdown */}
      <div className="space-y-0">
        <MetricRow label="Open Opportunities" value={opportunities || 0} />
        <MetricRow label="Win Rate" value={`${winRate || 0}%`} />
        <MetricRow label="Avg Deal Size" value={formatINR(avgDealSize)} />
        <MetricRow label="Avg Sales Cycle" value={`${cycleLength || 0} days`} />
      </div>

      {/* Formula note */}
      <p className="text-[10px] text-slate-300 dark:text-slate-600 mt-3 text-center">
        (Opps × Win Rate × Avg Deal) ÷ Cycle Length
      </p>
    </div>
  );
};

export default React.memo(SalesVelocityCard);
