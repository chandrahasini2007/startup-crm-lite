import React from 'react';
import { Pencil, Trash2, Mail, Phone, Building2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

/**
 * @typedef {Object} Lead
 * @property {string} id - Unique identifier
 * @property {string} name - Contact full name
 * @property {string} company - Company name
 * @property {string} email - Email address
 * @property {string} [phone] - Phone number (optional)
 * @property {string} status - Pipeline status
 * @property {string} source - Lead acquisition source
 * @property {string} date - Date added (ISO string)
 */

/**
 * @typedef {Object} LeadCardProps
 * @property {Lead} lead - The lead data object
 * @property {(lead: Lead) => void} onEdit - Callback when the edit button is clicked
 * @property {(id: string) => void} onDelete - Callback when the delete button is clicked
 */

/**
 * LeadCard renders a single lead as a visually rich card.
 *
 * Displays the contact name with an avatar initial, company, status badge,
 * email, and phone. Provides edit (pencil) and delete (trash) action buttons.
 * Designed for the mobile/card-view layout of the leads page.
 *
 * @param {LeadCardProps} props
 * @returns {React.ReactElement}
 */
const LeadCard = ({ lead, onEdit, onDelete }) => {
  /**
   * Extracts initials from the lead's full name.
   * Takes the first letter of the first two words.
   *
   * @returns {string} Up to 2-character initials string
   */
  const getInitials = () => {
    return lead.name
      ?.split(' ')
      .map((word) => word[0])
      .join('')
      .substring(0, 2)
      .toUpperCase() || '?';
  };

  return (
    <div className="group bg-white dark:bg-slate-800 rounded-xl border border-slate-200/60 dark:border-slate-700/60 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
      {/* Card header: avatar, name, status */}
      <div className="p-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          {/* Avatar + name block */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-sm shadow-blue-500/20">
              {getInitials()}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                {lead.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5 text-slate-500 dark:text-slate-400">
                <Building2 className="w-3 h-3 shrink-0" />
                <span className="text-xs truncate">{lead.company}</span>
              </div>
            </div>
          </div>

          {/* Status badge */}
          <StatusBadge status={lead.status} />
        </div>
      </div>

      {/* Contact details */}
      <div className="px-5 pb-4 space-y-2">
        {/* Email row */}
        <div className="flex items-center gap-2 text-slate-600 dark:text-slate-350">
          <Mail className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
          <a
            href={`mailto:${lead.email}`}
            className="text-xs hover:text-blue-600 dark:hover:text-blue-400 transition-colors truncate"
            title={lead.email}
          >
            {lead.email}
          </a>
        </div>

        {/* Phone row (only if phone exists) */}
        {lead.phone && (
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-350">
            <Phone className="w-3.5 h-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
            <a
              href={`tel:${lead.phone}`}
              className="text-xs hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {lead.phone}
            </a>
          </div>
        )}
      </div>

      {/* Action footer */}
      <div className="flex items-center justify-end gap-2 px-4 py-3 border-t border-slate-100 dark:border-slate-700/50 bg-slate-50/30 dark:bg-slate-900/10">
        {/* Edit button */}
        <button
          onClick={() => onEdit(lead)}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 md:py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-blue-50 dark:hover:bg-blue-900/30 hover:text-blue-700 dark:hover:text-blue-400 hover:border-blue-200 dark:hover:border-blue-800 transition-all duration-150 cursor-pointer min-h-[44px] md:min-h-0"
          aria-label={`Edit ${lead.name}`}
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit
        </button>

        {/* Delete button */}
        <button
          onClick={() => onDelete(lead.id)}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 md:py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/30 hover:text-red-700 dark:hover:text-red-400 hover:border-red-200 dark:hover:border-red-800 transition-all duration-150 cursor-pointer min-h-[44px] md:min-h-0"
          aria-label={`Delete ${lead.name}`}
        >
          <Trash2 className="w-3.5 h-3.5" />
          Delete
        </button>
      </div>
    </div>
  );
};

export default LeadCard;
