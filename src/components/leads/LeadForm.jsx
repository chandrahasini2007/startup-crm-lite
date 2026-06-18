import React, { useState, useEffect, useId } from 'react';
import { X } from 'lucide-react';

/**
 * Pipeline status options available in the dropdown.
 * @type {string[]}
 */
const STATUS_OPTIONS = [
  'New',
  'Contacted',
  'Meeting Scheduled',
  'Proposal Sent',
  'Won',
  'Lost',
];

/**
 * Lead source options for the source dropdown.
 * @type {string[]}
 */
const SOURCE_OPTIONS = [
  'Website',
  'Referral',
  'LinkedIn',
  'Cold Call',
  'Email Campaign',
  'Other',
];

/**
 * Default empty form state used when creating a new lead.
 * @type {Object}
 */
const EMPTY_FORM = {
  name: '',
  company: '',
  email: '',
  phone: '',
  status: 'New',
  source: 'Website',
};

/**
 * @typedef {Object} LeadFormProps
 * @property {Object} [initialData] - Pre-filled data for edit mode. When absent, form operates in create mode.
 * @property {(data: Object) => void} onSubmit - Called with the validated form data on submit.
 * @property {() => void} onCancel - Called when the user cancels or closes the form.
 */

/**
 * LeadForm is a dual-purpose form component for creating and editing leads.
 *
 * Features:
 * - Required field validation (Name, Company, Email) with inline error messages
 * - Auto-detects edit mode via `initialData` prop
 * - Accessible labels, keyboard navigation, and focus management
 * - Renders inside a modal overlay (backdrop + centered card)
 *
 * @param {LeadFormProps} props
 * @returns {React.ReactElement}
 */
const LeadForm = ({ initialData = null, onSubmit, onCancel }) => {
  // Generate unique IDs for form field labels to satisfy a11y requirements
  const formId = useId();

  // Determine if we're editing an existing lead or creating a new one
  const isEditMode = Boolean(initialData);

  // Local form state, initialized from props or defaults
  const [formData, setFormData] = useState(EMPTY_FORM);

  // Validation error messages keyed by field name
  const [errors, setErrors] = useState({});

  // Track whether the user has attempted to submit (to show errors only after first attempt)
  const [hasAttemptedSubmit, setHasAttemptedSubmit] = useState(false);

  // Sync state when initialData prop changes
  const [prevInitialData, setPrevInitialData] = useState(initialData);
  if (initialData !== prevInitialData) {
    setPrevInitialData(initialData);
    setFormData(initialData ? { ...EMPTY_FORM, ...initialData } : EMPTY_FORM);
    setErrors({});
    setHasAttemptedSubmit(false);
  }

  /**
   * Validates the current form state.
   * Returns an object of field → error message entries (empty if valid).
   *
   * @returns {Record<string, string>}
   */
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    }
    if (!formData.company.trim()) {
      newErrors.company = 'Company is required.';
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      newErrors.email = 'Please enter a valid email address.';
    }

    return newErrors;
  };

  /**
   * Handles input and select field changes.
   * Clears the field's validation error when the user starts correcting it.
   *
   * @param {React.ChangeEvent<HTMLInputElement|HTMLSelectElement>} e
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear individual field error once the user starts typing again
    if (hasAttemptedSubmit && errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  /**
   * Form submission handler.
   * Validates all required fields before calling the parent onSubmit callback.
   *
   * @param {React.FormEvent} e
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    setHasAttemptedSubmit(true);

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Pass trimmed form data upstream
    onSubmit({
      ...formData,
      name: formData.name.trim(),
      company: formData.company.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
    });
  };

  /**
   * Handle Escape key to close the modal.
   */
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onCancel();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onCancel]);

  /**
   * Renders a single form input field with label and optional error.
   *
   * @param {Object} config
   * @param {string} config.label - The field label text
   * @param {string} config.name - The field name (matches formData key)
   * @param {string} config.type - Input type (text, email, tel)
   * @param {string} config.placeholder - Input placeholder
   * @param {boolean} config.required - Whether the field is required
   * @returns {React.ReactElement}
   */
  const renderField = ({ label, name, type = 'text', placeholder, required = false }) => {
    const fieldId = `${formId}-${name}`;
    const error = errors[name];

    return (
      <div>
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
        >
          {label}
          {required && <span className="text-red-500 ml-0.5">*</span>}
        </label>
        <input
          id={fieldId}
          name={name}
          type={type}
          value={formData[name]}
          onChange={handleChange}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${fieldId}-error` : undefined}
          className={`w-full px-3.5 py-3 md:py-2.5 min-h-[44px] md:min-h-0 rounded-lg border text-sm transition-colors duration-150 outline-none
            ${error
              ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-500/20 bg-red-50/30 dark:bg-red-950/20 dark:border-red-800'
              : 'border-slate-200 dark:border-slate-700 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 bg-white dark:bg-slate-800 text-slate-900 dark:text-white'
            }
            placeholder:text-slate-400 dark:placeholder:text-slate-500`}
        />
        {error && (
          <p
            id={`${fieldId}-error`}
            className="mt-1.5 text-xs text-red-600 flex items-center gap-1"
            role="alert"
          >
            <span className="w-1 h-1 rounded-full bg-red-500 shrink-0" />
            {error}
          </p>
        )}
      </div>
    );
  };

  /**
   * Renders a select dropdown field.
   *
   * @param {Object} config
   * @param {string} config.label - Dropdown label
   * @param {string} config.name - Field name key
   * @param {string[]} config.options - Array of option strings
   * @returns {React.ReactElement}
   */
  const renderSelect = ({ label, name, options }) => {
    const fieldId = `${formId}-${name}`;

    return (
      <div>
        <label
          htmlFor={fieldId}
          className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
        >
          {label}
        </label>
        <select
          id={fieldId}
          name={name}
          value={formData[name]}
          onChange={handleChange}
          className="w-full px-3.5 py-3 md:py-2.5 min-h-[44px] md:min-h-0 rounded-lg border border-slate-200 dark:border-slate-700 text-sm bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-colors duration-150 appearance-none cursor-pointer"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%2364748b' d='M2.22 4.47a.75.75 0 0 1 1.06 0L6 7.19l2.72-2.72a.75.75 0 0 1 1.06 1.06l-3.25 3.25a.75.75 0 0 1-1.06 0L2.22 5.53a.75.75 0 0 1 0-1.06Z'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 0.75rem center',
          }}
        >
          {options.map((opt) => (
            <option key={opt} value={opt} className="dark:bg-slate-800 dark:text-white">
              {opt}
            </option>
          ))}
        </select>
      </div>
    );
  };

  return (    /* Modal backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-0 md:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`${formId}-title`}
    >
      {/* Dimmed backdrop — click to close */}
      <div
        className="absolute inset-0 bg-slate-900/40 dark:bg-slate-955/60 backdrop-blur-sm"
        onClick={onCancel}
        aria-hidden="true"
      />

      {/* Modal card */}
      <div className="relative w-full h-full md:h-auto md:max-w-lg bg-white dark:bg-slate-800 rounded-none md:rounded-2xl shadow-2xl border-none md:border md:border-slate-200/60 dark:md:border-slate-700/60 overflow-hidden flex flex-col animate-in">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-900/50 shrink-0">
          <h2
            id={`${formId}-title`}
            className="text-lg font-semibold text-slate-900 dark:text-white"
          >
            {isEditMode ? 'Edit Lead' : 'Add New Lead'}
          </h2>
          <button
            onClick={onCancel}
            className="p-3 md:p-1.5 rounded-lg text-slate-400 dark:text-slate-500 hover:text-slate-650 dark:hover:text-slate-350 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors cursor-pointer min-w-[44px] min-h-[44px] md:min-w-0 md:min-h-0 flex items-center justify-center"
            aria-label="Close form"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form body */}
        <form onSubmit={handleSubmit} noValidate className="flex flex-col flex-1 md:block overflow-hidden">
          <div className="px-6 py-5 space-y-4 flex-grow overflow-y-auto max-h-none md:max-h-[70vh]">
            {/* Row 1: Name + Company */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {renderField({
                label: 'Full Name',
                name: 'name',
                placeholder: 'e.g. Sarah Chen',
                required: true,
              })}
              {renderField({
                label: 'Company',
                name: 'company',
                placeholder: 'e.g. TechVentures Inc.',
                required: true,
              })}
            </div>

            {/* Row 2: Email + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {renderField({
                label: 'Email Address',
                name: 'email',
                type: 'email',
                placeholder: 'e.g. sarah@techventures.com',
                required: true,
              })}
              {renderField({
                label: 'Phone Number',
                name: 'phone',
                type: 'tel',
                placeholder: 'e.g. +1 (555) 123-4567',
              })}
            </div>

            {/* Row 3: Status + Source dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {renderSelect({
                label: 'Status',
                name: 'status',
                options: STATUS_OPTIONS,
              })}
              {renderSelect({
                label: 'Source',
                name: 'source',
                options: SOURCE_OPTIONS,
              })}
            </div>
          </div>

          {/* Footer actions */}
          <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-slate-100 dark:border-slate-700 bg-slate-50/30 dark:bg-slate-900/20 shrink-0">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-3 md:py-2.5 text-sm font-medium text-slate-600 dark:text-slate-300 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-600 transition-colors cursor-pointer min-h-[44px] md:min-h-0 flex items-center justify-center"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-3 md:py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-sm shadow-blue-500/20 hover:shadow-blue-500/30 transition-all cursor-pointer min-h-[44px] md:min-h-0 flex items-center justify-center"
            >
              {isEditMode ? 'Save Changes' : 'Create Lead'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LeadForm;
