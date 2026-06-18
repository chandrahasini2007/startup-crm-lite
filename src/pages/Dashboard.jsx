import {
  Users,
  Target,
  TrendingUp,
  DollarSign,
} from 'lucide-react';

import StatsCard from '../components/dashboard/StatsCard';
import PipelineOverview from '../components/dashboard/PipelineOverview';
import RecentLeads from '../components/dashboard/RecentLeads';
import QuickActions from '../components/dashboard/QuickActions';
import { useLeads } from '../context/LeadContext';

// ──────────────────────────────────────────────────────────────
// DASHBOARD PAGE
// ──────────────────────────────────────────────────────────────

/**
 * Dashboard is the primary landing page of the CRM application (path: `/`).
 *
 * It assembles four sub-components into a responsive grid layout:
 * 1. **StatsCard** × 4 — Key metrics in a responsive 1/2/4 column grid
 * 2. **PipelineOverview** — Horizontal stacked bar of lead statuses
 * 3. **QuickActions** — Shortcut buttons for common tasks
 * 4. **RecentLeads** — Table of the 5 most recently added leads
 *
 * Data is dynamically sourced from the global LeadContext.
 *
 * @returns {React.ReactElement}
 */
const Dashboard = () => {
  const { leads } = useLeads();

  // ── Dynamic stats calculations ────────────────────────────
  const totalLeads = leads.length;
  
  // Count leads in active advanced pipeline stages (qualified stages)
  const qualifiedLeads = leads.filter((lead) =>
    ['Meeting Scheduled', 'Proposal Sent', 'Won'].includes(lead.status)
  ).length;

  // Conversion rate: Won leads / Total leads
  const wonLeadsCount = leads.filter((lead) => lead.status === 'Won').length;
  const conversionRate = totalLeads > 0
    ? `${((wonLeadsCount / totalLeads) * 100).toFixed(1)}%`
    : '0.0%';

  // Dynamic estimated pipeline revenue (e.g. $10.5K average value per lead)
  const pipelineValue = `$${(totalLeads * 10.5).toFixed(1)}K`;

  const stats = [
    {
      title: 'Total Leads',
      value: totalLeads.toLocaleString(),
      icon: Users,
      change: 12.5,
      color: 'primary',
    },
    {
      title: 'Qualified',
      value: qualifiedLeads.toLocaleString(),
      icon: Target,
      change: 8.2,
      color: 'success',
    },
    {
      title: 'Conversion Rate',
      value: conversionRate,
      icon: TrendingUp,
      change: -1.8,
      color: 'warning',
    },
    {
      title: 'Revenue Pipeline',
      value: pipelineValue,
      icon: DollarSign,
      change: 22.4,
      color: 'danger',
    },
  ];

  return (
    <div className="space-y-6">
      {/* ── Page Header ───────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
            Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Welcome back — here's your pipeline at a glance.
          </p>
        </div>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-medium shrink-0">
          Last updated: {new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
          })}
        </p>
      </div>

      {/* ── Stats Cards Grid ──────────────────────────────── */}
      {/* Responsive: 1 col mobile → 2 col tablet → 4 col desktop */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat) => (
          <StatsCard
            key={stat.title}
            title={stat.title}
            value={stat.value}
            icon={stat.icon}
            change={stat.change}
            color={stat.color}
          />
        ))}
      </div>

      {/* ── Pipeline Overview ─────────────────────────────── */}
      <PipelineOverview leads={leads} />

      {/* ── Quick Actions + Recent Leads ──────────────────── */}
      {/* Stacked on mobile and tablet, side-by-side on desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
        <QuickActions />
        <RecentLeads leads={leads} />
      </div>
    </div>
  );
};

export default Dashboard;
