import React, { lazy } from 'react';
import { useRoutes } from 'react-router-dom';
import Layout from '../components/common/Layout';

// React.lazy performs code-splitting, dynamically importing chunks only when requested by the router.
// This significantly improves initial page load times for modern SaaS applications.
const Dashboard = lazy(() => import('../pages/Dashboard'));
const Leads = lazy(() => import('../pages/Leads'));
const Analytics = lazy(() => import('../pages/Analytics'));
const NotFound = lazy(() => import('../pages/NotFound'));

// The AppRoutes component defines the React Router DOM v6 route config tree.
// It leverages `useRoutes` hook to return the rendered elements.
const AppRoutes = () => {
  const routes = [
    {
      // The parent route wraps sub-screens in the Layout component (Sidebar + Navbar + Page Area)
      path: '/',
      element: <Layout />,
      children: [
        {
          // Index route handles requests targeting the base path ('/')
          index: true,
          element: <Dashboard />
        },
        {
          // Lead Management page mapped to '/leads'
          path: 'leads',
          element: <Leads />
        },
        {
          // Analytics and performance graphs page mapped to '/analytics'
          path: 'analytics',
          element: <Analytics />
        }
      ]
    },
    {
      // Fallback path '*' catches any unknown paths and redirects to the full-screen 404 template.
      // Keeping it outside of <Layout /> ensures the sidebar doesn't show for dead URLs.
      path: '*',
      element: <NotFound />
    }
  ];

  return useRoutes(routes);
};

export default AppRoutes;
