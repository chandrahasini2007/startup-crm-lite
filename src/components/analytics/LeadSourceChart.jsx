/**
 * LeadSourceChart.jsx
 * Horizontal bar chart of lead acquisition sources.
 */
import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell, LabelList
} from 'recharts';
import { SOURCE_COLORS } from '../../constants/analyticsColors';
import { useTheme } from '../../context/ThemeContext';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-bold text-slate-800 dark:text-white mb-1">{payload[0]?.payload?.source}</p>
      <p className="text-blue-600 dark:text-blue-400 font-semibold">{payload[0]?.value} Leads</p>
    </div>
  );
};

const LeadSourceChart = ({ data }) => {
  const { isDarkMode } = useTheme();

  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex items-center justify-center h-72">
        <p className="text-slate-400 dark:text-slate-500 text-sm">No source data available</p>
      </div>
    );
  }

  const maxVal = Math.max(...data.map((d) => d.count));

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-5">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Lead Source Analytics</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Leads by acquisition channel</p>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            layout="vertical"
            data={data}
            margin={{ top: 0, right: 40, left: 0, bottom: 0 }}
            barCategoryGap="25%"
          >
            <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#F1F5F9'} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: isDarkMode ? '#64748B' : '#94A3B8' }} axisLine={false} tickLine={false} allowDecimals={false} />
            <YAxis
              dataKey="source"
              type="category"
              tick={{ fontSize: 11, fill: isDarkMode ? '#94A3B8' : '#64748B', fontWeight: 500 }}
              axisLine={false}
              tickLine={false}
              width={80}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: isDarkMode ? '#1E293B' : '#F8FAFC' }} />
            <Bar dataKey="count" radius={[0, 6, 6, 0]} animationDuration={800}>
              <LabelList dataKey="count" position="right" style={{ fontSize: 11, fill: isDarkMode ? '#94A3B8' : '#64748B', fontWeight: 600 }} />
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.count === maxVal ? '#2563EB' : SOURCE_COLORS[index % SOURCE_COLORS.length]}
                  fillOpacity={entry.count === maxVal ? 1 : 0.7}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default React.memo(LeadSourceChart);
