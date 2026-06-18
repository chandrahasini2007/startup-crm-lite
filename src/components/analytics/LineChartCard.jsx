/**
 * LineChartCard.jsx
 * Monthly conversion rate trend line chart.
 */
import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import { useTheme } from '../../context/ThemeContext';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-bold text-slate-800 dark:text-white mb-1">{label}</p>
      <p className="text-emerald-600 dark:text-emerald-450 font-semibold">{payload[0]?.value}% Conversion</p>
      {payload[0]?.payload && (
        <p className="text-slate-400 dark:text-slate-500 mt-0.5">{payload[0].payload.won} won / {payload[0].payload.total} total</p>
      )}
    </div>
  );
};

const CustomDot = (props) => {
  const { cx, cy } = props;
  if (!cx || !cy) return null;
  return (
    <g>
      <circle cx={cx} cy={cy} r={5} fill="#22C55E" stroke="#fff" strokeWidth={2} />
      <circle cx={cx} cy={cy} r={9} fill="#22C55E" fillOpacity={0.15} />
    </g>
  );
};

const LineChartCard = ({ data }) => {
  const { isDarkMode } = useTheme();

  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex items-center justify-center h-72">
        <p className="text-slate-400 dark:text-slate-500 text-sm">No data available</p>
      </div>
    );
  }

  const avg = Math.round(data.reduce((s, d) => s + d.rate, 0) / data.length);

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Conversion Rate Trend</h3>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Won leads per month</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-slate-400 dark:text-slate-500">Avg</p>
          <p className="text-sm font-bold text-emerald-600 dark:text-emerald-450">{avg}%</p>
        </div>
      </div>
      <div className="h-56">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#334155' : '#F1F5F9'} vertical={false} />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: isDarkMode ? '#64748B' : '#94A3B8', fontWeight: 500 }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: isDarkMode ? '#64748B' : '#94A3B8' }} axisLine={false} tickLine={false} domain={[0, 100]} tickFormatter={(v) => `${v}%`} />
            <ReferenceLine y={avg} stroke="#22C55E" strokeDasharray="4 4" strokeOpacity={0.5} />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="rate"
              stroke="#22C55E"
              strokeWidth={2.5}
              dot={<CustomDot />}
              activeDot={{ r: 6, fill: '#16A34A', stroke: '#fff', strokeWidth: 2 }}
              animationDuration={900}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default React.memo(LineChartCard);
