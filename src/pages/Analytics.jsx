import React from 'react';

// The Analytics component manages the '/analytics' route.
// It will present visual charts, graphs, and performance breakdowns.
const Analytics = () => {
  return (
    <div className="space-y-6">
      {/* Page header displaying analytics context */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Performance Analytics</h1>
          <p className="text-slate-500 mt-1">Deep-dive into sales metrics, user behaviors, and revenue growth.</p>
        </div>
        <div className="flex space-x-2">
          {/* Timeframe selection dropdown */}
          <select className="px-3 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-blue-500">
            <option>Last 7 Days</option>
            <option>Last 30 Days</option>
            <option>Last 90 Days</option>
          </select>
          <button className="px-4 py-2 bg-slate-950 text-white font-medium rounded-lg shadow-sm transition-colors text-sm hover:bg-slate-900">
            Export Report
          </button>
        </div>
      </div>

      {/* Grid for graphs and trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Analytics Card 1: Revenue Trend */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm min-h-[300px] flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-slate-800 text-sm">Monthly Recurring Revenue (MRR)</h3>
            <p className="text-xs text-slate-400 mt-0.5">Updated hourly</p>
          </div>
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-lg my-4">
            <span className="text-slate-400 text-xs">MRR Trend Line Chart will render here</span>
          </div>
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>Current Month Total: <strong className="text-slate-950">$24,850</strong></span>
            <span className="text-green-600 font-semibold">+18.2% MoM</span>
          </div>
        </div>

        {/* Analytics Card 2: Lead Acquisition Source */}
        <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm min-h-[300px] flex flex-col justify-between">
          <div>
            <h3 className="font-semibold text-slate-800 text-sm">Leads by Channel</h3>
            <p className="text-xs text-slate-400 mt-0.5">Top acquisition sources</p>
          </div>
          <div className="flex-1 flex items-center justify-center border-2 border-dashed border-slate-100 rounded-lg my-4">
            <span className="text-slate-400 text-xs">Channel Pie Chart will render here</span>
          </div>
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>Top Source: <strong className="text-slate-950">Organic Search (45%)</strong></span>
            <span className="text-slate-400">Total: 1,248 leads</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
