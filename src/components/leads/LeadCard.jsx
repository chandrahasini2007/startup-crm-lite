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
    <div className="group bg-white rounded-xl border border-slate-200/60 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
      {/* Card header: avatar, name, status */}
      <div className="p-5 pb-4">
        <div className="flex items-start justify-between gap-3">
          {/* Avatar + name block */}
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold shrink-0 shadow-sm shadow-blue-500/20">
              {getInitials()}
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-slate-900 truncate">
                {lead.name}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5 text-slate-500">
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
        <div className="flex items-center gap-2 text-slate-600">
          <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          <a
            href={`mailto:${lead.email}`}
            className="text-xs hover:text-blue-600 transition-colors truncate"
            title={lead.email}
          >
            {lead.email}
          </a>
        </div>

        {/* Phone row (only if phone exists) */}
        {lead.phone && (
          <div className="flex items-center gap-2 text-slate-600">
            <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <a
              href={`tel:${lead.phone}`}
              className="text-xs hover:text-blue-600 transition-colors"
            >
              {lead.phone}
            </a>
          </div>
        )}
      </div>

      {/* Action footer */}
      <div className="flex items-center justify-end gap-1 px-4 py-3 border-t border-slate-100 bg-slate-50/30">
        {/* Edit button */}
        <button
          onClick={() => onEdit(lead)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-blue-50 hover:text-blue-700 hover:border-blue-200 transition-all duration-150"
          aria-label={`Edit ${lead.name}`}
        >
          <Pencil className="w-3.5 h-3.5" />
          Edit
        </button>

        {/* Delete button */}
        <button
          onClick={() => onDelete(lead.id)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-all duration-150"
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
