import { useState, useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';

/**
 * SearchBar renders a controlled search input with a magnifying glass icon
 * and a clear (X) button. It implements a 300ms debounce delay before
 * calling `onChange` to prevent redundant computations or API requests.
 *
 * @param {Object} props
 * @param {string} props.value - The parent-controlled search value.
 * @param {(val: string) => void} props.onChange - Debounced callback on value change.
 */
const SearchBar = ({ value, onChange }) => {
  const [localValue, setLocalValue] = useState(value);
  const [prevValue, setPrevValue] = useState(value);
  const timeoutRef = useRef(null);

  // Sync local state when the value prop changes (e.g. cleared from outside)
  // using the render-phase adjustment pattern to avoid setState-in-effect warnings.
  if (value !== prevValue) {
    setPrevValue(value);
    setLocalValue(value);
  }

  // Clean up timer on component unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleChange = (e) => {
    const nextValue = e.target.value;
    setLocalValue(nextValue);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => {
      onChange(nextValue);
    }, 300);
  };

  const handleClear = () => {
    setLocalValue('');
    onChange('');
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  return (
    <div className="relative flex-1 max-w-md">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
      <input
        type="text"
        value={localValue}
        onChange={handleChange}
        placeholder="Search by name, company, or email..."
        className="w-full pl-9 pr-9 py-2.5 rounded-lg border border-slate-200 text-sm bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-colors placeholder:text-slate-400"
        aria-label="Search leads"
      />
      {localValue && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded text-slate-400 hover:text-slate-600 transition-colors cursor-pointer"
          aria-label="Clear search"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
