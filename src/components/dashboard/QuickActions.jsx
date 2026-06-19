import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserPlus, ListFilter, Download } from 'lucide-react';
import { useLeads } from '../../context/LeadContext';
import ExportModal from '../common/ExportModal';

/**
 * @typedef {Object} QuickAction
 * @property {string} label - Button display text
 * @property {string} description - Brief helper text below the label
 * @property {React.ElementType} icon - Lucide icon component
 * @property {'primary'|'secondary'|'outline'} variant - Visual style variant
 * @property {() => void} onClick - Click handler
 */

/**
 * QuickActions renders a row of shortcut action buttons for common CRM tasks.
 *
 * Actions:
 * - **Add New Lead**: Navigates to the leads page (future: open modal)
 * - **View All Leads**: Navigates to /leads
 * - **Export Data**: Opens CSV export dialog
 *
 * Uses React Router `useNavigate` for client-side navigation.
 *
 * @returns {React.ReactElement}
 */
const QuickActions = () => {
  const navigate = useNavigate();
  const { leads } = useLeads();
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  /** @type {QuickAction[]} */
  const actions = [
    {
      label: 'Add New Lead',
      description: 'Create a new contact',
      icon: UserPlus,
      variant: 'primary',
      onClick: () => navigate('/leads'),
    },
    {
      label: 'View All Leads',
      description: 'Browse full pipeline',
      icon: ListFilter,
      variant: 'secondary',
      onClick: () => navigate('/leads'),
    },
    {
      label: 'Export Data',
      description: 'Download as CSV',
      icon: Download,
      variant: 'outline',
      onClick: () => setIsExportModalOpen(true),
    },
  ];

  /**
   * Returns Tailwind classes for a given button variant.
   * @param {'primary'|'secondary'|'outline'} variant
   * @returns {string}
   */
  const getVariantClasses = (variant) => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-600 hover:bg-blue-700 text-white shadow-sm shadow-blue-500/20 hover:shadow-blue-500/30';
      case 'secondary':
        return 'bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 dark:hover:bg-slate-600 text-white shadow-sm';
      case 'outline':
        return 'bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/50 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 shadow-sm hover:border-slate-300 dark:hover:border-slate-600';
      default:
        return '';
    }
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm p-6 transition-colors duration-200">
      {/* Section header */}
      <div className="mb-5">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">
          Quick Actions
        </h3>
        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
          Common tasks at your fingertips
        </p>
      </div>

      {/* Action buttons grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <button
              key={action.label}
              onClick={action.onClick}
              className={`group flex items-center gap-3 px-4 py-3.5 rounded-lg font-medium text-sm transition-all duration-200 cursor-pointer ${getVariantClasses(action.variant)}`}
            >
              <div className="shrink-0">
                <Icon className="w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110" />
              </div>
              <div className="text-left min-w-0">
                <span className="block text-sm font-semibold leading-tight">
                  {action.label}
                </span>
                <span className="block text-[11px] opacity-70 mt-0.5 leading-tight">
                  {action.description}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Export modal */}
      {isExportModalOpen && (
        <ExportModal
          leads={leads}
          onClose={() => setIsExportModalOpen(false)}
        />
      )}
    </div>
  );
};

export default QuickActions;
