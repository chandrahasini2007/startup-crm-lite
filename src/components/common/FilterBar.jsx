/**
 * FilterBar displays a horizontal list/row of status filter buttons.
 * Each button displays the status name and the calculated count of leads
 * belonging to that status.
 *
 * @param {Object} props
 * @param {string} props.activeFilter - The currently selected filter status.
 * @param {(filter: string) => void} props.onFilterChange - Callback when filter is clicked.
 * @param {Array<Object>} props.leads - Raw list of leads to compute counts.
 */
const FILTER_OPTIONS = [
  'All',
  'New',
  'Contacted',
  'Meeting Scheduled',
  'Proposal Sent',
  'Won',
  'Lost',
];

const FilterBar = ({ activeFilter, onFilterChange, leads = [] }) => {
  // Compute counts for each status filter
  const getCount = (filter) => {
    if (filter === 'All') return leads.length;
    return leads.filter((lead) => lead.status === filter).length;
  };

  return (
    <div className="flex flex-wrap gap-2 py-2">
      {FILTER_OPTIONS.map((filter) => {
        const isActive = activeFilter === filter;
        const count = getCount(filter);

        return (
          <button
            key={filter}
            type="button"
            onClick={() => onFilterChange(filter)}
            className={`px-4 py-2.5 md:py-2 text-xs font-semibold rounded-full border transition-all duration-300 cursor-pointer min-h-[44px] md:min-h-0 flex items-center justify-center ${
              isActive
                ? 'bg-blue-600 border-blue-600 text-white shadow-sm shadow-blue-500/20'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:border-slate-300 dark:hover:border-slate-600'
            }`}
          >
            <span>{filter}</span>
            <span
              className={`ml-1 transition-colors duration-300 ${
                isActive ? 'text-blue-100 font-medium' : 'text-slate-400 dark:text-slate-550 font-normal'
              }`}
            >
              ({count})
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default FilterBar;
