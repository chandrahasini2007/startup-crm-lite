import React from 'react';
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

// ──────────────────────────────────────────────────────────────
// SAMPLE DATA
// These will be replaced by real data from context/API in Phase 8.
// ──────────────────────────────────────────────────────────────

/**
 * Sample stats cards configuration.
 * Each object maps to a StatsCard component instance.
 *
 * @type {Array<{title: string, value: string, icon: React.ElementType, change: number, color: string}>}
 */
const STATS = [
  {
    title: 'Total Leads',
    value: '1,248',
    icon: Users,
    change: 12.5,
    color: 'primary',
  },
  {
    title: 'Qualified',
    value: '342',
    icon: Target,
    change: 8.2,
    color: 'success',
  },
  {
    title: 'Conversion Rate',
    value: '3.4%',
    icon: TrendingUp,
    change: -1.8,
    color: 'warning',
  },
  {
    title: 'Revenue Pipeline',
    value: '$84.2K',
    icon: DollarSign,
    change: 22.4,
    color: 'danger',
  },
];

/**
 * Sample leads for the pipeline overview and recent leads table.
 * Represents a realistic snapshot of a startup's sales pipeline.
 *
 * @type {Array<{id: string, name: string, company: string, status: string, date: string}>}
 */
const SAMPLE_LEADS = [
  {
    id: '1',
    name: 'Sarah Chen',
    company: 'TechVentures Inc.',
    status: 'New',
    date: '2025-06-14',
  },
  {
    id: '2',
    name: 'Michael Park',
    company: 'DataFlow Systems',
    status: 'Contacted',
    date: '2025-06-13',
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    company: 'CloudScale AI',
    status: 'Qualified',
    date: '2025-06-12',
  },
  {
    id: '4',
    name: 'James Wilson',
    company: 'FinEdge Solutions',
    status: 'Proposal',
    date: '2025-06-11',
  },
  {
    id: '5',
    name: 'Aisha Patel',
    company: 'GreenTech Labs',
    status: 'Won',
    date: '2025-06-10',
  },
  {
    id: '6',
    name: 'Carlos Mendez',
    company: 'UrbanLogix',
    status: 'New',
    date: '2025-06-09',
  },
  {
    id: '7',
    name: 'Lisa Thompson',
    company: 'Quantum Retail',
    status: 'Lost',
    date: '2025-06-08',
  },
  {
    id: '8',
    name: 'David Kim',
    company: 'NovaPay',
    status: 'Contacted',
    date: '2025-06-07',
  },
  {
    id: '9',
    name: 'Rachel Green',
    company: 'EcoSmart Energy',
    status: 'Qualified',
    date: '2025-06-06',
  },
  {
    id: '10',
    name: 'Omar Hassan',
    company: 'MedConnect Pro',
    status: 'Proposal',
    date: '2025-06-05',
  },
  {
    id: '11',
    name: 'Nina Kowalski',
    company: 'ByteForge',
    status: 'New',
    date: '2025-06-04',
  },
  {
    id: '12',
    name: 'Thomas Wright',
    company: 'Atlas Commerce',
    status: 'Won',
    date: '2025-06-03',
  },
];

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
 * Data is currently sourced from local sample constants.
 * In Phase 8, this will be wired to the LeadsContext provider.
 *
 * @returns {React.ReactElement}
 */
const Dashboard = () => {
  return (
    <div className="space-y-6">
      {/* ── Page Header ───────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Dashboard
          </h1>
          <p className="text-slate-500 text-sm mt-1">
            Welcome back — here's your pipeline at a glance.
          </p>
        </div>
        <p className="text-xs text-slate-400 font-medium shrink-0">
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
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-6">
        {STATS.map((stat) => (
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
      <PipelineOverview leads={SAMPLE_LEADS} />

      {/* ── Quick Actions + Recent Leads ──────────────────── */}
      {/* Side-by-side on large screens, stacked on smaller viewports */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-6">
        {/* Quick actions takes 1 column */}
        <div className="lg:col-span-1">
          <QuickActions />
        </div>

        {/* Recent leads table takes 2 columns */}
        <div className="lg:col-span-2">
          <RecentLeads leads={SAMPLE_LEADS} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
