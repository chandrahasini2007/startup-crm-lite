/**
 * Analytics.jsx
 * Main analytics dashboard page. Orchestrates all chart components
 * and connects them to the useAnalytics hook.
 */
import React, { useState } from 'react';
import { RefreshCw, Download } from 'lucide-react';

import useAnalytics from '../hooks/useAnalytics';

import AnalyticsFilters from '../components/analytics/AnalyticsFilters';
import StatsCards from '../components/analytics/StatsCards';
import PieChartCard from '../components/analytics/PieChartCard';
import FunnelChartCard from '../components/analytics/FunnelChartCard';
import BarChartCard from '../components/analytics/BarChartCard';
import LineChartCard from '../components/analytics/LineChartCard';
import RevenueChartCard from '../components/analytics/RevenueChartCard';
import LeadSourceChart from '../components/analytics/LeadSourceChart';
import SalesVelocityCard from '../components/analytics/SalesVelocityCard';
import ForecastCard from '../components/analytics/ForecastCard';
import ActivityHeatmap from '../components/analytics/ActivityHeatmap';
import TopPerformersCard from '../components/analytics/TopPerformersCard';
import EmptyAnalyticsState from '../components/analytics/EmptyAnalyticsState';
import LoadingSkeleton from '../components/analytics/LoadingSkeleton';
import ExportModal from '../components/common/ExportModal';

const Analytics = () => {
  const {
    leads,
    filteredLeads,
    dateFilter,
    setDateFilter,
    customRange,
    setCustomRange,
    isLoading,
    kpis,
    statusDistribution,
    monthlyLeads,
    conversionByMonth,
    revenueByMonth,
    leadSourceStats,
    funnelData,
    salesVelocity,
    forecast,
    topPerformers,
    heatmapData,
  } = useAnalytics();

  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Show loading skeleton
  if (isLoading) return <LoadingSkeleton />;

  // Show empty state if no leads at all
  if (!leads || leads.length === 0) return <EmptyAnalyticsState />;

  return (
    <div className="space-y-6 pb-10">

      {/* ── Section 1: Header ─────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
            Analytics Dashboard
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Track sales performance, pipeline health, and growth trends.
          </p>
          {/* Live lead count badge */}
          <div className="flex items-center gap-2 mt-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 dark:text-blue-300 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-pulse" />
              {filteredLeads.length} leads in view
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <AnalyticsFilters
            dateFilter={dateFilter}
            onFilterChange={setDateFilter}
            customRange={customRange}
            onCustomRangeChange={setCustomRange}
          />
          <button
            onClick={() => setIsExportModalOpen(true)}
            title="Export Data"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-700 transition-all shadow-sm"
          >
            <Download className="w-4 h-4" />
          </button>
          <button
            onClick={() => window.location.reload()}
            title="Refresh"
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-700 transition-all shadow-sm"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ── Section 2: KPI Cards ───────────────────────────── */}
      <StatsCards kpis={kpis} />

      {/* ── Section 3: Pie + Funnel ────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PieChartCard data={statusDistribution} total={filteredLeads.length} />
        <FunnelChartCard data={funnelData} />
      </div>

      {/* ── Section 4: Bar + Line ──────────────────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <BarChartCard data={monthlyLeads} />
        <LineChartCard data={conversionByMonth} />
      </div>

      {/* ── Section 5: Revenue + Lead Sources ─────────────── */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <RevenueChartCard data={revenueByMonth} />
        <LeadSourceChart data={leadSourceStats} />
      </div>

      {/* ── Section 6: Heatmap (full width) ───────────────── */}
      <ActivityHeatmap data={heatmapData} />

      {/* ── Section 7: Top Performers + Forecast + Velocity ─ */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <TopPerformersCard data={topPerformers} />
        <ForecastCard data={forecast} />
        <SalesVelocityCard data={salesVelocity} />
      </div>

      {/* ── Export Modal ─────────────────────────────────── */}
      {isExportModalOpen && (
        <ExportModal
          leads={leads}
          onClose={() => setIsExportModalOpen(false)}
        />
      )}

    </div>
  );
};

export default Analytics;
