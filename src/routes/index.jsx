import React, { lazy } from 'react';
import { useRoutes, Navigate, Outlet } from 'react-router-dom';
import Layout from '../components/common/Layout';
import { useAuth } from '../context/AuthContext';

// React.lazy performs code-splitting, dynamically importing chunks only when requested by the router.
// This significantly improves initial page load times for modern SaaS applications.
const Dashboard  = lazy(() => import('../pages/Dashboard'));
const Leads      = lazy(() => import('../pages/Leads'));
const Analytics  = lazy(() => import('../pages/Analytics'));
const NotFound   = lazy(() => import('../pages/NotFound'));
const Login      = lazy(() => import('../pages/Login'));
const Register   = lazy(() => import('../pages/Register'));

/**
 * ProtectedRoute Component
 * - If no token is present: redirect to /login
 * - If token is present: render <Outlet /> (the protected child routes)
 * - Includes a loading state to prevent flash redirects while verifying session on mount.
 */
const ProtectedRoute = () => {
  const { token, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          {/* Premium circular progress indicator */}
          <div className="relative w-14 h-14">
            <div className="absolute inset-0 rounded-full border-4 border-blue-500/20" />
            <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-blue-500 animate-spin" />
          </div>
          <p className="text-slate-400 text-sm font-medium tracking-wide animate-pulse">
            Authenticating…
          </p>
        </div>
      </div>
    );
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

// The AppRoutes component defines the React Router DOM v6 route config tree.
// It leverages `useRoutes` hook to return the rendered elements.
const AppRoutes = () => {
  const routes = [
    // ── Public auth routes ──────────────────────────────────────────────────
    {
      path: '/login',
      element: <Login />,
    },
    {
      path: '/register',
      element: <Register />,
    },

    // ── Protected app routes ────────────────────────────────────────────────
    // ProtectedRoute checks auth state; if unauthenticated, redirects to /login
    {
      element: <ProtectedRoute />,
      children: [
        {
          // Layout wraps all protected sub-screens (Sidebar + Navbar + Page Area)
          path: '/',
          element: <Layout />,
          children: [
            {
              // Index route handles requests targeting the base path ('/')
              index: true,
              element: <Dashboard />,
            },
            {
              // Lead Management page mapped to '/leads'
              path: 'leads',
              element: <Leads />,
            },
            {
              // Analytics and performance graphs page mapped to '/analytics'
              path: 'analytics',
              element: <Analytics />,
            },
          ],
        },
      ],
    },

    // ── 404 fallback ────────────────────────────────────────────────────────
    // Keeping it outside <Layout /> ensures the sidebar doesn't show for dead URLs.
    {
      path: '*',
      element: <NotFound />,
    },
  ];

  return useRoutes(routes);
};

export default AppRoutes;
