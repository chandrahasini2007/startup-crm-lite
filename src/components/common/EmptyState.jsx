import { SearchX, Inbox } from 'lucide-react';

/**
 * EmptyState renders a visually appealing placeholder state when
 * the leads list is empty. It shows a custom message depending on whether
 * leads exist in the system but were filtered out, or if there are no leads at all.
 *
 * @param {Object} props
 * @param {number} props.totalLeadsCount - Total number of leads in the system.
 * @param {() => void} props.onClearFilters - Callback to reset all search/filter states.
 */
const EmptyState = ({ totalLeadsCount, onClearFilters }) => {
  const hasLeadsButFiltered = totalLeadsCount > 0;

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm transition-all duration-300">
      <div className="w-16 h-16 rounded-full bg-slate-50 dark:bg-slate-900/50 flex items-center justify-center mb-4 text-slate-400 dark:text-slate-500">
        {hasLeadsButFiltered ? (
          <SearchX className="w-8 h-8" />
        ) : (
          <Inbox className="w-8 h-8" />
        )}
      </div>
      
      <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-1">
        {hasLeadsButFiltered ? 'No leads found' : 'No leads yet'}
      </h3>
      
      <p className="text-sm text-slate-500 dark:text-slate-400 text-center max-w-sm mb-6">
        {hasLeadsButFiltered
          ? 'No leads match your current search and status filter. Try clearing them to see all leads.'
          : 'Your lead pipeline is empty. Add your first lead to get started.'}
      </p>

      {hasLeadsButFiltered && (
        <button
          type="button"
          onClick={onClearFilters}
          className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-lg shadow-sm shadow-blue-500/10 hover:shadow-blue-500/20 transition-all cursor-pointer"
        >
          Clear filters
        </button>
      )}
    </div>
  );
};

export default EmptyState;
