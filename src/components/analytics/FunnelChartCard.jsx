/**
 * FunnelChartCard.jsx
 * Sales funnel visualization using Recharts FunnelChart.
 */
import React from 'react';
import {
  FunnelChart, Funnel, Tooltip, ResponsiveContainer, LabelList
} from 'recharts';
import { ArrowDown } from 'lucide-react';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-bold text-slate-800 dark:text-white mb-1">{d.fullName || d.name}</p>
      <p className="text-slate-600 dark:text-slate-300">{d.value} Leads</p>
      <p className="text-slate-400 dark:text-slate-500">{d.overallPct}% of total</p>
      {d.dropOff > 0 && (
        <p className="text-red-400 mt-1">↓ {d.dropOff}% drop-off</p>
      )}
    </div>
  );
};

const FunnelChartCard = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm flex items-center justify-center h-80">
        <p className="text-slate-400 dark:text-slate-500 text-sm">No funnel data available</p>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="mb-4">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white">Sales Funnel</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Pipeline stage conversion</p>
      </div>

      <div className="flex gap-4">
        {/* Recharts Funnel */}
        <div className="flex-1 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <FunnelChart>
              <Tooltip content={<CustomTooltip />} />
              <Funnel
                dataKey="value"
                data={data}
                isAnimationActive
                animationDuration={800}
              >
                <LabelList position="center" fill="#fff" fontSize={12} fontWeight={700} dataKey="value" />
              </Funnel>
            </FunnelChart>
          </ResponsiveContainer>
        </div>

        {/* Stage breakdown table */}
        <div className="flex flex-col justify-around py-2 min-w-[140px]">
          {data.map((stage, i) => (
            <div key={stage.name} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: stage.fill }} />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{stage.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-xs font-bold text-slate-900 dark:text-white">{stage.value}</span>
                  {i > 0 && stage.dropOff > 0 && (
                    <span className="text-[10px] text-red-400 flex items-center gap-0.5">
                      <ArrowDown className="w-2.5 h-2.5" />{stage.dropOff}%
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default React.memo(FunnelChartCard);
