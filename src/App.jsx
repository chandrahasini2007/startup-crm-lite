import React, { Suspense } from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';

// The LoadingFallback component is rendered while the lazy-loaded page chunks are fetched.
// Using a clean, center-positioned spinner keeps user interaction expectations high.
const LoadingFallback = () => (
  <div className="min-h-screen bg-slate-50 flex items-center justify-center">
    <div className="flex flex-col items-center space-y-4">
      {/* Premium circular progress indicator */}
      <div className="w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin"></div>
      <p className="text-slate-400 text-xs font-medium tracking-wide">Loading application modules...</p>
    </div>
  </div>
);

// App is the root container of our application.
// We configure `BrowserRouter` here to provide browser history state down the tree,
// and wrap routing with `Suspense` to support our dynamic code-split lazy routes.
function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Suspense fallback={<LoadingFallback />}>
          <AppRoutes />
        </Suspense>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
