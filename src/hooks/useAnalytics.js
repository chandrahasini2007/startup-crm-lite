/**
 * useAnalytics.js
 * Custom hook that derives all analytics data from the leads context.
 * Uses useMemo for heavy computations to avoid unnecessary recalculations.
 */

import { useMemo, useState, useCallback } from 'react';
import { useLeads } from '../context/LeadContext';
import {
  applyDateFilter,
  getStatusDistribution,
  getMonthlyLeads,
  getConversionByMonth,
  getRevenueByMonth,
  getPipelineValue,
  getWonRevenue,
  getAverageSalesCycle,
  getLostRate,
  getConversionRate,
  getLeadSourceStats,
  getFunnelData,
  getSalesVelocity,
  getForecastRevenue,
  getTopPerformers,
  getActivityHeatmapData,
} from '../utils/analyticsHelpers';

/**
 * @returns {{
 *   leads: Array,
 *   filteredLeads: Array,
 *   dateFilter: string,
 *   setDateFilter: Function,
 *   customRange: {from: string, to: string},
 *   setCustomRange: Function,
 *   isLoading: boolean,
 *   kpis: Object,
 *   statusDistribution: Array,
 *   monthlyLeads: Array,
 *   conversionByMonth: Array,
 *   revenueByMonth: Array,
 *   leadSourceStats: Array,
 *   funnelData: Array,
 *   salesVelocity: Object,
 *   forecast: Object,
 *   topPerformers: Array,
 *   heatmapData: Array,
 * }}
 */
const useAnalytics = () => {
  const { leads } = useLeads();
  const [dateFilter, setDateFilter] = useState('30d');
  const [customRange, setCustomRange] = useState({ from: '', to: '' });
  const [isLoading] = useState(false);

  // Apply date filter to leads
  const filteredLeads = useMemo(() => {
    return applyDateFilter(leads, dateFilter, customRange.from, customRange.to);
  }, [leads, dateFilter, customRange]);

  // KPI Cards
  const kpis = useMemo(() => {
    const total = filteredLeads.length;
    const won = filteredLeads.filter((l) => l.status === 'Won').length;
    const lost = filteredLeads.filter((l) => l.status === 'Lost').length;
    return {
      totalLeads: total,
      conversionRate: getConversionRate(filteredLeads),
      pipelineValue: getPipelineValue(filteredLeads),
      wonRevenue: getWonRevenue(filteredLeads),
      avgSalesCycle: getAverageSalesCycle(filteredLeads),
      lostRate: getLostRate(filteredLeads),
      wonLeads: won,
      lostLeads: lost,
    };
  }, [filteredLeads]);

  // Status distribution for Pie Chart
  const statusDistribution = useMemo(() => getStatusDistribution(filteredLeads), [filteredLeads]);

  // Monthly leads for Bar Chart — always uses all leads for trend context
  const monthlyLeads = useMemo(() => getMonthlyLeads(leads), [leads]);

  // Monthly conversion for Line Chart
  const conversionByMonth = useMemo(() => getConversionByMonth(leads), [leads]);

  // Monthly revenue for Area Chart
  const revenueByMonth = useMemo(() => getRevenueByMonth(leads), [leads]);

  // Lead sources for Horizontal Bar
  const leadSourceStats = useMemo(() => getLeadSourceStats(filteredLeads), [filteredLeads]);

  // Funnel data
  const funnelData = useMemo(() => getFunnelData(filteredLeads), [filteredLeads]);

  // Sales velocity
  const salesVelocity = useMemo(() => getSalesVelocity(filteredLeads), [filteredLeads]);

  // Forecast
  const forecast = useMemo(() => getForecastRevenue(leads), [leads]);

  // Top performers
  const topPerformers = useMemo(() => getTopPerformers(leads), [leads]);

  // Heatmap — always full history
  const heatmapData = useMemo(() => getActivityHeatmapData(leads), [leads]);

  const handleFilterChange = useCallback((filter) => {
    setDateFilter(filter);
  }, []);

  const handleCustomRangeChange = useCallback((range) => {
    setCustomRange(range);
    setDateFilter('custom');
  }, []);

  return {
    leads,
    filteredLeads,
    dateFilter,
    setDateFilter: handleFilterChange,
    customRange,
    setCustomRange: handleCustomRangeChange,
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
  };
};

export default useAnalytics;
