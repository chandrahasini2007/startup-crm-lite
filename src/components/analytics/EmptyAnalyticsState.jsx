/**
 * EmptyAnalyticsState.jsx
 * Shown when there are no leads to generate analytics from.
 */
import React from 'react';
import { BarChart3, PlusCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const EmptyAnalyticsState = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center py-24 px-6 text-center">
      {/* Icon container */}
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center shadow-lg shadow-blue-100/10 dark:shadow-none">
          <BarChart3 className="w-12 h-12 text-blue-500" />
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-blue-500 animate-ping opacity-30" />
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-blue-400" />
      </div>

      {/* Text */}
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">No analytics available yet</h2>
      <p className="text-slate-500 dark:text-slate-400 text-sm max-w-sm mb-8 leading-relaxed">
        Add your first lead to start tracking business performance, conversion rates, and revenue trends.
      </p>

      {/* CTA */}
      <button
        onClick={() => navigate('/leads')}
        className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all duration-200 cursor-pointer"
      >
        <PlusCircle className="w-5 h-5" />
        Add Lead
      </button>
    </div>
  );
};

export default EmptyAnalyticsState;
