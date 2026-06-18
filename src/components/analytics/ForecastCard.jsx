/**
 * ForecastCard.jsx
 * Revenue forecast widget for next month based on historical average.
 */
import React from 'react';
import { Sparkles, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { formatINR } from '../../utils/analyticsHelpers';

const ForecastCard = ({ data }) => {
  const { predicted, avg, confidence, trend } = data || {};

  const TrendIcon = trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;
  const trendColor = trend > 0 ? 'text-emerald-600 dark:text-emerald-400' : trend < 0 ? 'text-red-500 dark:text-red-400' : 'text-slate-400 dark:text-slate-500';
  const trendBg = trend > 0 ? 'bg-emerald-50 dark:bg-emerald-950/20' : trend < 0 ? 'bg-red-50 dark:bg-red-950/20' : 'bg-slate-50 dark:bg-slate-900/40';

  const confidenceColor =
    confidence >= 80 ? 'bg-emerald-500' :
    confidence >= 60 ? 'bg-amber-500' : 'bg-red-400';

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300 h-full">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Revenue Forecast</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Predicted next month</p>
        </div>
        <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-violet-500 dark:text-violet-400" />
        </div>
      </div>

      {/* Main forecast value */}
      <div className="bg-gradient-to-br from-violet-50 to-indigo-50 dark:from-violet-950/10 dark:to-indigo-950/10 rounded-xl p-4 mb-4">
        <p className="text-xs text-violet-600 dark:text-violet-400 font-semibold mb-1">Predicted Revenue</p>
        <p className="text-3xl font-bold text-slate-900 dark:text-white">{formatINR(predicted || 0)}</p>
        <p className="text-xs text-slate-505 dark:text-slate-400 mt-1">Based on last 6 months avg: {formatINR(avg || 0)}</p>
      </div>

      {/* Trend & Confidence */}
      <div className="grid grid-cols-2 gap-3">
        {/* Growth Trend */}
        <div className={`rounded-xl p-3 ${trendBg}`}>
          <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Growth Trend</p>
          <div className="flex items-center gap-1">
            <TrendIcon className={`w-4 h-4 ${trendColor}`} />
            <span className={`text-sm font-bold ${trendColor}`}>
              {trend > 0 ? '+' : ''}{trend || 0}%
            </span>
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">MoM change</p>
        </div>

        {/* Confidence Score */}
        <div className="bg-slate-50 dark:bg-slate-900/40 rounded-xl p-3">
          <p className="text-[10px] font-semibold text-slate-500 dark:text-slate-400 mb-1.5">Confidence</p>
          <p className="text-sm font-bold text-slate-800 dark:text-white">{confidence || 0}%</p>
          <div className="mt-1.5 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-700 ${confidenceColor}`}
              style={{ width: `${confidence || 0}%` }}
            />
          </div>
        </div>
      </div>

      <p className="text-[10px] text-slate-300 dark:text-slate-600 mt-3 text-center">
        Linear regression on 6-month revenue data
      </p>
    </div>
  );
};

export default React.memo(ForecastCard);
