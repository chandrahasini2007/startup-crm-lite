/**
 * BarChartCard.jsx
 * Monthly lead count bar chart for last 6 months.
 */
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-bold text-slate-800 dark:text-white mb-1">{payload[0]?.payload?.fullLabel || label}</p>
      <p className="text-blue-600 dark:text-blue-400 font-semibold">{payload[0]?.value} Leads</p>
    </div>
  );
};

const BarChartCard = ({ data }) => {
  const { isDarkMode } = useTheme();

  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex items-center justify-center h-72">
        <p className="text-slate-400 dark:text-slate-500 text-sm">No data available</p>
      </div>
    );
  }

  const maxCount = Math.max(...data.map((d) => d.count));

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Monthly Leads Trend</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Lead volume over last 6 months</p>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barCategoryGap="30%" margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#F1F5F9'} vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: isDarkMode ? '#64748B' : '#94A3B8', fontWeight: 500 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: isDarkMode ? '#64748B' : '#94A3B8' }} axisLine={false} tickLine={false} allowDecimals={false} />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: isDarkMode ? '#1E293B' : '#EFF6FF', radius: 6 }} />
            <Bar dataKey="count" radius={[6, 6, 0, 0]} animationDuration={800} animationBegin={100}>
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.count === maxCount ? (isDarkMode ? '#3B82F6' : '#1D4ED8') : (isDarkMode ? '#334155' : '#BFDBFE')}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default React.memo(BarChartCard);
