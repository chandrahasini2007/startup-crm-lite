/**
 * AnalyticsFilters.jsx
 * Date range filter bar for the analytics dashboard.
 */
import React, { useState } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';

const FILTERS = [
  { label: 'Last 7 Days', value: '7d' },
  { label: 'Last 30 Days', value: '30d' },
  { label: 'Last 90 Days', value: '90d' },
  { label: 'This Year', value: 'year' },
  { label: 'All Time', value: 'all' },
];

const AnalyticsFilters = ({ dateFilter, onFilterChange, customRange, onCustomRangeChange }) => {
  const [showCustom, setShowCustom] = useState(false);
  const [localRange, setLocalRange] = useState(customRange || { from: '', to: '' });

  const handleFilterClick = (value) => {
    if (value === 'custom') {
      setShowCustom(true);
    } else {
      setShowCustom(false);
      onFilterChange(value);
    }
  };

  const handleApplyCustom = () => {
    if (localRange.from && localRange.to) {
      onCustomRangeChange(localRange);
      setShowCustom(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Pill filters */}
      <div className="flex flex-wrap gap-1.5 bg-slate-100 dark:bg-slate-900 rounded-xl p-1 transition-colors duration-200">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => handleFilterClick(f.value)}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 cursor-pointer ${
              dateFilter === f.value && !showCustom
                ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 shadow-sm shadow-slate-200/50 dark:shadow-none'
                : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-250 hover:bg-white/60 dark:hover:bg-slate-800/40'
            }`}
          >
            {f.label}
          </button>
        ))}

        {/* Custom Range toggle */}
        <button
          onClick={() => setShowCustom((v) => !v)}
          className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200 inline-flex items-center gap-1 cursor-pointer ${
            dateFilter === 'custom' || showCustom
              ? 'bg-white dark:bg-slate-800 text-blue-700 dark:text-blue-400 shadow-sm shadow-slate-200/50 dark:shadow-none'
              : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-250 hover:bg-white/60 dark:hover:bg-slate-800/40'
          }`}
        >
          <Calendar className="w-3 h-3" />
          Custom
          <ChevronDown className={`w-3 h-3 transition-transform ${showCustom ? 'rotate-180' : ''}`} />
        </button>
      </div>

      {/* Custom range picker */}
      {showCustom && (
        <div className="flex items-center gap-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-3 py-2 shadow-sm transition-colors duration-200">
          <input
            type="date"
            value={localRange.from}
            onChange={(e) => setLocalRange((r) => ({ ...r, from: e.target.value }))}
            className="text-xs text-slate-700 dark:text-slate-200 border-none outline-none bg-transparent cursor-pointer [color-scheme:light] dark:[color-scheme:dark]"
          />
          <span className="text-slate-400 dark:text-slate-550 text-xs">→</span>
          <input
            type="date"
            value={localRange.to}
            onChange={(e) => setLocalRange((r) => ({ ...r, to: e.target.value }))}
            className="text-xs text-slate-700 dark:text-slate-200 border-none outline-none bg-transparent cursor-pointer [color-scheme:light] dark:[color-scheme:dark]"
          />
          <button
            onClick={handleApplyCustom}
            disabled={!localRange.from || !localRange.to}
            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold rounded-lg disabled:opacity-40 transition-colors cursor-pointer"
          >
            Apply
          </button>
        </div>
      )}
    </div>
  );
};

export default React.memo(AnalyticsFilters);
