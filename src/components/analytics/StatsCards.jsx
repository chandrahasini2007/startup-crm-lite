/**
 * StatsCards.jsx
 * 6 KPI cards showing key analytics metrics.
 */
import React from 'react';
import {
  Users, TrendingUp, TrendingDown, DollarSign,
  Target, Clock, XCircle, Minus
} from 'lucide-react';
import { formatINR } from '../../utils/analyticsHelpers';

const TrendBadge = ({ value, suffix = '%', invert = false }) => {
  if (value === 0) return (
    <span className="inline-flex items-center gap-0.5 text-xs font-medium text-slate-400 dark:text-slate-500">
      <Minus className="w-3 h-3" /> No change
    </span>
  );
  const isPositive = invert ? value < 0 : value > 0;
  return (
    <span className={`inline-flex items-center gap-0.5 text-xs font-semibold ${isPositive ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}>
      {isPositive ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
      {Math.abs(value)}{suffix}
    </span>
  );
};

const StatCard = ({ title, value, subtitle, icon: Icon, iconBg, trend, trendSuffix, invertTrend }) => (
  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-5 shadow-sm hover:shadow-md transition-all duration-300 group">
    <div className="flex items-start justify-between mb-3">
      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">{title}</p>
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center shadow-sm ${iconBg}`}>
        <Icon className="w-4 h-4 text-white" />
      </div>
    </div>
    <p className="text-2xl font-bold text-slate-900 dark:text-white mb-1 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">{value}</p>
    <div className="flex items-center gap-2">
      {trend !== undefined ? (
        <TrendBadge value={trend} suffix={trendSuffix || '%'} invert={invertTrend} />
      ) : (
        <span className="text-xs text-slate-400 dark:text-slate-500">{subtitle}</span>
      )}
    </div>
  </div>
);

const StatsCards = ({ kpis }) => {
  const cards = [
    {
      title: 'Total Leads',
      value: kpis.totalLeads.toLocaleString(),
      icon: Users,
      iconBg: 'bg-blue-500',
      trend: undefined,
      subtitle: 'In selected period',
    },
    {
      title: 'Conversion Rate',
      value: `${kpis.conversionRate}%`,
      icon: Target,
      iconBg: 'bg-emerald-500',
      trend: kpis.conversionRate,
      trendSuffix: '% win rate',
    },
    {
      title: 'Pipeline Value',
      value: formatINR(kpis.pipelineValue),
      icon: TrendingUp,
      iconBg: 'bg-violet-500',
      trend: undefined,
      subtitle: 'Active opportunities',
    },
    {
      title: 'Won Revenue',
      value: formatINR(kpis.wonRevenue),
      icon: DollarSign,
      iconBg: 'bg-green-500',
      trend: undefined,
      subtitle: `${kpis.wonLeads} deals closed`,
    },
    {
      title: 'Avg Sales Cycle',
      value: kpis.avgSalesCycle > 0 ? `${kpis.avgSalesCycle}d` : 'N/A',
      icon: Clock,
      iconBg: 'bg-amber-500',
      trend: undefined,
      subtitle: 'From lead to close',
    },
    {
      title: 'Lost Rate',
      value: `${kpis.lostRate}%`,
      icon: XCircle,
      iconBg: 'bg-red-500',
      trend: kpis.lostRate > 0 ? kpis.lostRate : undefined,
      trendSuffix: '% lost',
      invertTrend: true,
      subtitle: `${kpis.lostLeads} leads lost`,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {cards.map((card) => (
        <StatCard key={card.title} {...card} />
      ))}
    </div>
  );
};

export default React.memo(StatsCards);
