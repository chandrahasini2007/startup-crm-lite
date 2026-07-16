/**
 * RevenueChartCard.jsx
 * Monthly Won revenue area chart with gradient fill.
 */
import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts';
import { formatINR } from '../../utils/analyticsHelpers';
import { useTheme } from '../../context/ThemeContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-bold text-slate-800 dark:text-white mb-1">{label} Revenue</p>
      <p className="text-emerald-600 dark:text-emerald-400 font-bold text-sm">{formatINR(payload[0]?.value)}</p>
    </div>
  );
};

const RevenueChartCard = ({ data }) => {
  const { isDarkMode } = useTheme();
  const totalRevenue = data?.reduce((s, d) => s + d.revenue, 0) || 0;

  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex items-center justify-center h-72">
        <p className="text-slate-400 dark:text-slate-500 text-sm">No revenue data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Revenue Analytics</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Won deal revenue by month</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 dark:text-slate-500">6-month total</p>
          <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400">{formatINR(totalRevenue)}</p>
        </div>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 4, left: -10, bottom: 0 }}>
            <defs>
              <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#C94F7C" stopOpacity={isDarkMode ? 0.18 : 0.25} />
                <stop offset="95%" stopColor="#C94F7C" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#F1F5F9'} vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: isDarkMode ? '#64748B' : '#94A3B8', fontWeight: 500 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: isDarkMode ? '#64748B' : '#94A3B8' }} axisLine={false} tickLine={false} tickFormatter={(v) => formatINR(v)} width={55} />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#C94F7C"
              strokeWidth={2.5}
              fill="url(#revenueGrad)"
              dot={{ fill: '#C94F7C', strokeWidth: 2, stroke: isDarkMode ? '#29171F' : '#FDEEF2', r: 4 }}
              activeDot={{ r: 6, fill: '#A83860', stroke: isDarkMode ? '#29171F' : '#FDEEF2', strokeWidth: 2 }}
              animationDuration={900}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default React.memo(RevenueChartCard);
