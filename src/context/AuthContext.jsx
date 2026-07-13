/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import authService from '../services/authService';
import toast from 'react-hot-toast';

// ──────────────────────────────────────────────────────────────────────────────
// AUTH CONTEXT
// ──────────────────────────────────────────────────────────────────────────────

export const AuthContext = createContext(null);

/**
 * AuthProvider — wraps the entire app and exposes authentication state.
 *
 * Persistence strategy:
 *  - JWT is stored in localStorage under 'crm-token'
 *  - On mount, if a token exists the provider silently calls GET /auth/profile
 *    to re-hydrate the user object and stay logged in across refreshes.
 *
 * @param {{ children: React.ReactNode }} props
 */
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('crm-token'));
  const [isLoading, setIsLoading] = useState(true);

  // ── Re-hydrate user on mount (handles page refresh) ───────────────────────
  useEffect(() => {
    const rehydrate = async () => {
      const storedToken = localStorage.getItem('crm-token');
      if (!storedToken) {
        setIsLoading(false);
        return;
      }
      try {
        const response = await authService.getProfile();
        // Extract user from authService.getProfile()
        const fetchedUser = response?.user || response?.data?.user || response;
        setUser(fetchedUser);
      } catch (err) {
        console.error('Session restoration failed:', err);
        // Clear token silently on invalid or expired token
        localStorage.removeItem('crm-token');
        setToken(null);
        setUser(null);
      } finally {
        setIsLoading(false);
      }
    };

    rehydrate();
  }, []);

  // ── register ───────────────────────────────────────────────────────────────
  /**
   * Registers a new account and logs the user in immediately.
   * @param {string} name
   * @param {string} email
   * @param {string} password
   */
  const register = useCallback(async (name, email, password) => {
    setIsLoading(true);
    try {
      const response = await authService.register(name, email, password);
      const newToken = response?.token || response?.data?.token;
      const newUser = response?.user || response?.data?.user;

      if (newToken) {
        localStorage.setItem('crm-token', newToken);
        setToken(newToken);
      }
      if (newUser) {
        setUser(newUser);
      }
      toast.success('Account created successfully! 🚀');
      return response;
    } catch (err) {
      const errMsg = err?.response?.data?.message || err?.message || 'Registration failed';
      toast.error(errMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── login ──────────────────────────────────────────────────────────────────
  /**
   * Authenticates with email + password and stores the returned JWT.
   * @param {string} email
   * @param {string} password
   */
  const login = useCallback(async (email, password) => {
    setIsLoading(true);
    try {
      const response = await authService.login(email, password);
      const newToken = response?.token || response?.data?.token;
      const newUser = response?.user || response?.data?.user;

      if (newToken) {
        localStorage.setItem('crm-token', newToken);
        setToken(newToken);
      }
      if (newUser) {
        setUser(newUser);
      }
      toast.success('Welcome back! 🎉');
      return response;
    } catch (err) {
      const errMsg = err?.response?.data?.message || err?.message || 'Login failed';
      toast.error(errMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // ── logout ─────────────────────────────────────────────────────────────────
  /**
   * Logs out the current user, clears client states, and redirects to login.
   */
  const logout = useCallback(() => {
    authService.logout();
    setToken(null);
    setUser(null);
    localStorage.removeItem('crm-token');
    toast.success('Signed out successfully');
    
    // Safety check redirecting to /login to ensure the login screen renders cleanly
    const { pathname } = window.location;
    if (pathname !== '/login') {
      window.location.href = '/login';
    }
  }, []);

  // ── updateProfile ──────────────────────────────────────────────────────────
  /**
   * Updates the user profile (name and/or password).
   * @param {{ name?: string, currentPassword?: string, newPassword?: string }} payload
   */
  const updateProfile = useCallback(async (payload) => {
    setIsLoading(true);
    try {
      const response = await authService.updateProfile(payload);
      const updatedUser = response?.user || response?.data?.user || response;
      setUser(updatedUser);
      toast.success('Profile updated successfully!');
      return updatedUser;
    } catch (err) {
      const errMsg = err?.response?.data?.message || err?.message || 'Failed to update profile';
      toast.error(errMsg);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = {
    user,
    token,
    isLoading,
    loading: isLoading, // Backwards compatibility for components expecting 'loading'
    isAuthenticated: !!user,
    register,
    login,
    logout,
    updateProfile,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

/**
 * Custom hook to consume AuthContext.
 */
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
