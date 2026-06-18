import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle } from 'lucide-react';

// The NotFound component manages the fallback route path: '*'.
// It renders when the user hits a route path that hasn't been defined.
const NotFound = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center p-4 transition-colors duration-300">
      {/* Container card using soft shadow and card borders */}
      <div className="max-w-md w-full bg-white dark:bg-slate-800 p-8 rounded-2xl border border-slate-200/60 dark:border-slate-700 shadow-lg text-center space-y-6">
        
        {/* Error icon wrapper */}
        <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full flex items-center justify-center mx-auto shadow-sm">
          <HelpCircle className="w-8 h-8" />
        </div>

        {/* Text descriptions */}
        <div className="space-y-2">
          <h1 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">404</h1>
          <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-200">Page Not Found</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto">
            The page you are looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
        </div>

        {/* Redirection button */}
        <div>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm shadow-sm transition-colors w-full"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
