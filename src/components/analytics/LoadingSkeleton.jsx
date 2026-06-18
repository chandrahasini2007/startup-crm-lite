/**
 * LoadingSkeleton.jsx
 * Animated skeleton placeholders for the analytics dashboard.
 */
import React from 'react';

const SkeletonBlock = ({ className = '' }) => (
  <div className={`bg-slate-200 dark:bg-slate-750 rounded-lg animate-pulse ${className}`} />
);

const KpiSkeleton = () => (
  <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm space-y-3">
    <div className="flex items-center justify-between">
      <SkeletonBlock className="h-4 w-24" />
      <SkeletonBlock className="h-8 w-8 rounded-xl" />
    </div>
    <SkeletonBlock className="h-8 w-32" />
    <SkeletonBlock className="h-3 w-20" />
  </div>
);

const ChartSkeleton = ({ tall = false }) => (
  <div className={`bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm ${tall ? 'h-80' : 'h-72'}`}>
    <div className="space-y-2 mb-4">
      <SkeletonBlock className="h-5 w-36" />
      <SkeletonBlock className="h-3 w-24" />
    </div>
    <div className="flex items-end gap-3 h-40 mt-6">
      {[60, 80, 50, 90, 70, 85, 45, 75].map((h, i) => (
        <SkeletonBlock key={i} className="flex-1 rounded-md" style={{ height: `${h}%` }} />
      ))}
    </div>
  </div>
);

const LoadingSkeleton = () => (
  <div className="space-y-6">
    {/* KPI row */}
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
      {Array.from({ length: 6 }).map((_, i) => <KpiSkeleton key={i} />)}
    </div>
    {/* Charts row 1 */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ChartSkeleton tall />
      <ChartSkeleton tall />
    </div>
    {/* Charts row 2 */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ChartSkeleton />
      <ChartSkeleton />
    </div>
  </div>
);

export default LoadingSkeleton;
