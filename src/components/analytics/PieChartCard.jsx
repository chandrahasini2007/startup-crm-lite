/**
 * PieChartCard.jsx
 * Doughnut chart showing lead status distribution.
 */
import React, { useState, useCallback } from 'react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Sector
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const renderActiveShape = (props) => {
  const {
    cx, cy, innerRadius, outerRadius, startAngle, endAngle,
    fill, payload, value, isDarkMode
  } = props;
  return (
    <g>
      <text x={cx} y={cy - 10} textAnchor="middle" fill={isDarkMode ? '#FFF8FA' : '#2E1B23'} style={{ fontSize: 24, fontWeight: 700 }}>
        {value}
      </text>
      <text x={cx} y={cy + 16} textAnchor="middle" fill={isDarkMode ? '#B793A2' : '#8C6A7A'} style={{ fontSize: 12 }}>
        {payload.name}
      </text>
      <Sector cx={cx} cy={cy} innerRadius={innerRadius} outerRadius={outerRadius + 8} startAngle={startAngle} endAngle={endAngle} fill={fill} />
      <Sector cx={cx} cy={cy} innerRadius={outerRadius + 12} outerRadius={outerRadius + 15} startAngle={startAngle} endAngle={endAngle} fill={fill} />
    </g>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3 text-xs">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-2.5 h-2.5 rounded-full" style={{ background: d.color }} />
        <span className="font-semibold text-slate-800 dark:text-white">{d.name}</span>
      </div>
      <p className="text-slate-600 dark:text-slate-300">{d.value} Leads</p>
      <p className="text-slate-400 dark:text-slate-500">{d.percentage}%</p>
    </div>
  );
};

const PieChartCard = ({ data, total }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const { isDarkMode } = useTheme();

  const onPieEnter = useCallback((_, index) => setActiveIndex(index), []);

  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex items-center justify-center h-80">
        <p className="text-slate-400 dark:text-slate-500 text-sm">No data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Lead Status Distribution</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Breakdown by pipeline stage</p>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-4">
        <div className="w-full lg:w-56 h-56 flex-shrink-0">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                activeIndex={activeIndex}
                activeShape={(props) => renderActiveShape({ ...props, isDarkMode })}
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                dataKey="value"
                onMouseEnter={onPieEnter}
                animationBegin={0}
                animationDuration={800}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-2.5 w-full">
          {data.map((entry) => (
            <div key={entry.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: entry.color }} />
                <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{entry.name}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-slate-900 dark:text-white">{entry.value}</span>
                <span className="text-xs text-slate-400 dark:text-slate-500 w-8 text-right">{entry.percentage}%</span>
              </div>
            </div>
          ))}
          <div className="pt-2 border-t border-slate-100 dark:border-slate-700 flex items-center justify-between">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Total</span>
            <span className="text-xs font-bold text-slate-900 dark:text-white">{total}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default React.memo(PieChartCard);
