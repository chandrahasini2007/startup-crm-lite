import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../../../src/context/AuthContext';

/**
 * PrivateRoute — guards all authenticated routes.
 *
 * Behaviour:
 *  • While the auth provider is re-hydrating the token on first load,
 *    renders a full-screen spinner so the user never sees a flash-redirect.
 *  • If not authenticated after loading: redirects to /login (replace
 *    so the login page doesn't pollute the browser history stack).
 *  • If authenticated: renders child routes via <Outlet />.
 */
const PrivateRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  // ── Loading state: token found in localStorage, waiting for /auth/me ──────
  if (loading) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          {/* Dual-ring spinner */}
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

  // ── Not authenticated: redirect to login ───────────────────────────────────
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // ── Authenticated: render nested routes ───────────────────────────────────
  return <Outlet />;
};

export default PrivateRoute;
