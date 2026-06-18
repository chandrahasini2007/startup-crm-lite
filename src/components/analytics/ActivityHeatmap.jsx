/**
 * ActivityHeatmap.jsx
 * GitHub-style contribution heatmap of lead creation activity.
 */
import React, { useState } from 'react';

const LEVEL_COLORS = [
  'bg-slate-100 dark:bg-slate-700/55',
  'bg-blue-200 dark:bg-blue-900/40',
  'bg-blue-400 dark:bg-blue-700/70',
  'bg-blue-600 dark:bg-blue-500',
  'bg-blue-800 dark:bg-blue-400',
];

const WEEK_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

const ActivityHeatmap = ({ data }) => {
  const [tooltip, setTooltip] = useState(null);

  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex items-center justify-center h-40">
        <p className="text-slate-400 dark:text-slate-500 text-sm">No activity data</p>
      </div>
    );
  }

  // Group days into weeks
  const weeks = [];
  let currentWeek = [];

  // Pad start so first day aligns to correct day of week
  const firstDate = new Date(data[0].date);
  const startPad = firstDate.getDay(); // 0=Sun
  for (let i = 0; i < startPad; i++) currentWeek.push(null);

  data.forEach((day) => {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) currentWeek.push(null);
    weeks.push(currentWeek);
  }

  // Build month labels
  const monthLabels = [];
  let lastMonth = -1;
  weeks.forEach((week, wi) => {
    const firstDay = week.find((d) => d !== null);
    if (firstDay) {
      const d = new Date(firstDay.date);
      if (d.getMonth() !== lastMonth) {
        monthLabels.push({ weekIndex: wi, label: d.toLocaleString('default', { month: 'short' }) });
        lastMonth = d.getMonth();
      }
    }
  });

  const formatDate = (dateStr) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-IN', { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' });
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Activity Heatmap</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Lead creation activity — last 26 weeks</p>
      </div>

      <div className="overflow-x-auto">
        <div className="inline-block min-w-full">
          {/* Month labels */}
          <div className="flex mb-1 pl-8">
            {weeks.map((_, wi) => {
              const monthLabel = monthLabels.find((m) => m.weekIndex === wi);
              return (
                <div key={wi} className="w-4 flex-shrink-0 mr-0.5">
                  {monthLabel ? (
                    <span className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">{monthLabel.label}</span>
                  ) : null}
                </div>
              );
            })}
          </div>

          <div className="flex gap-0.5">
            {/* Day-of-week labels */}
            <div className="flex flex-col gap-0.5 mr-1">
              {WEEK_LABELS.map((day, i) => (
                <div key={day} className="h-4 w-6 flex items-center">
                  {i % 2 === 1 && (
                    <span className="text-[9px] text-slate-400 dark:text-slate-500">{day}</span>
                  )}
                </div>
              ))}
            </div>

            {/* Heatmap grid */}
            {weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-0.5">
                {week.map((day, di) => (
                  <div
                    key={di}
                    className={`w-4 h-4 rounded-sm cursor-pointer transition-transform hover:scale-125 relative ${
                      day ? LEVEL_COLORS[day.level] : 'bg-transparent'
                    }`}
                    onMouseEnter={() => day && setTooltip({ ...day, wx: wi, wy: di })}
                    onMouseLeave={() => setTooltip(null)}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div className="mt-2 text-xs text-slate-650 dark:text-slate-350 bg-slate-50 dark:bg-slate-900 rounded-lg px-3 py-2 inline-block">
          <span className="font-semibold">{formatDate(tooltip.date)}</span>
          {' · '}
          <span className="text-blue-600 dark:text-blue-400 font-bold">{tooltip.count} lead{tooltip.count !== 1 ? 's' : ''}</span>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-1.5 mt-3">
        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Less</span>
        {LEVEL_COLORS.map((cls, i) => (
          <div key={i} className={`w-3.5 h-3.5 rounded-sm ${cls} border border-slate-100 dark:border-slate-700/50`} />
        ))}
        <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">More</span>
      </div>
    </div>
  );
};

export default React.memo(ActivityHeatmap);
