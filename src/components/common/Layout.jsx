import React, { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3, Menu, X, LogOut } from 'lucide-react';
import DarkModeToggle from './DarkModeToggle';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

// The Layout component wraps the dashboard screens.
// It defines a persistent Sidebar on desktop, a responsive header on mobile,
// and manages the sub-routing view using the React Router `<Outlet />`.
const Layout = () => {
  // Mobile drawer navigation toggle state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // Derive initials from user name for the avatar
  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : '?';

  const handleLogout = () => {
    logout();
    toast.success('Signed out successfully');
    navigate('/login', { replace: true });
  };

  // Navigation items structure for the sidebar and mobile menus
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard, subLabel: 'Overview & key metrics' },
    { name: 'Lead Management', path: '/leads', icon: Users, subLabel: 'Pipeline & prospects' },
    { name: 'Analytics', path: '/analytics', icon: BarChart3, subLabel: 'Sales & growth reports' }
  ];

  return (
    <>
      {/* Outer bg wrapper — fills the full viewport with the page background color on XL screens */}
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
        {/* Inner shell — capped at 1440px and centered on screens wider than 1440px (2xl) */}
        <div className="min-h-screen flex flex-col md:flex-row text-slate-800 dark:text-slate-100 w-full 2xl:max-w-[1440px] 2xl:mx-auto 2xl:shadow-[0_0_60px_rgba(0,0,0,0.06)] dark:2xl:shadow-[0_0_60px_rgba(0,0,0,0.4)]">
      
      {/* 1. DESKTOP/TABLET LEFT SIDEBAR: Hidden on mobile, persistent on medium screens and up */}
      <aside className="hidden md:flex flex-col md:w-60 lg:w-72 bg-white dark:bg-slate-800 border-r border-slate-200/80 dark:border-slate-700/80 p-5 shrink-0 transition-all duration-200">
        
        {/* Brand logo container */}
        <div className="flex items-center space-x-3 px-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-blue-500/30">
            S
          </div>
          <span className="font-semibold text-slate-900 dark:text-white tracking-tight text-md truncate">StartupCRM Lite</span>
        </div>

        {/* Navigation list */}
        <nav className="space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                // NavLink `className` receives a function with an `isActive` property to conditionally apply styles.
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50/80 dark:hover:bg-slate-700/50'
                  }`
                }
              >
                <Icon className="w-5 h-5 shrink-0" />
                <div className="flex flex-col min-w-0">
                  <span className="truncate">{item.name}</span>
                  <span className="hidden lg:block text-[10px] text-slate-400 dark:text-slate-500 font-normal mt-0.5 truncate leading-tight">
                    {item.subLabel}
                  </span>
                </div>
              </NavLink>
            );
          })}
        </nav>

        {/* Dark Mode Toggle */}
        <div className="mb-4 px-2">
          <DarkModeToggle />
        </div>

        {/* Sidebar Footer — real user info + logout */}
        <div className="border-t border-slate-100 dark:border-slate-700/50 pt-4 px-2">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-xs shrink-0 shadow-sm shadow-blue-500/30">
              {initials}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-slate-900 dark:text-white leading-none truncate">{user?.name || 'User'}</p>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 truncate">{user?.email || ''}</p>
            </div>
            {/* Logout button */}
            <button
              onClick={handleLogout}
              title="Sign out"
              aria-label="Sign out"
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-150 cursor-pointer shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* 2. MOBILE HEADER: Responsive bar visible only on small screens */}
      <header className="md:hidden flex items-center justify-between bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 px-4 py-3 shrink-0 sticky top-0 z-30 transition-colors duration-200">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
            S
          </div>
          <span className="font-semibold text-slate-900 dark:text-white text-sm">StartupCRM Lite</span>
        </div>
        
        {/* Toggle navigation panel button and DarkModeToggle */}
        <div className="flex items-center space-x-2">
          <DarkModeToggle />
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-750 text-slate-600 dark:text-slate-400 focus:outline-none min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
            aria-label="Open navigation menu"
          >
            {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* 3. MOBILE SLIDEOUT DRAWER: Triggered via state */}
      {isSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          {/* Backdrop screen filter */}
          <div 
            className="fixed inset-0 bg-slate-900/30 dark:bg-slate-955/40 backdrop-blur-sm" 
            onClick={() => setIsSidebarOpen(false)}
          />

          {/* Drawer container */}
          <div className="relative flex flex-col w-4/5 max-w-xs bg-white dark:bg-slate-800 h-full p-5 shadow-xl transition-colors duration-200">
            <div className="flex items-center justify-between mb-8 px-2">
              <span className="font-bold text-slate-900 dark:text-white">Navigation</span>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="p-3 rounded-md text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-750 min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <nav className="space-y-2 flex-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsSidebarOpen(false)} // Close drawer on route select
                    className={({ isActive }) =>
                      `flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all min-h-[44px] ${
                        isActive
                          ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 font-semibold'
                          : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700'
                      }`
                    }
                  >
                    <Icon className="w-5 h-5 shrink-0" />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* 4. MOBILE FIXED BOTTOM NAVIGATION BAR */}
      <nav className="fixed bottom-0 left-0 right-0 z-30 md:hidden bg-white/80 dark:bg-slate-800/80 backdrop-blur-md border-t border-slate-200/50 dark:border-slate-700/50 flex justify-around items-center h-16 pb-safe shadow-[0_-4px_12px_rgba(0,0,0,0.03)] dark:shadow-[0_-4px_12px_rgba(0,0,0,0.25)] transition-all duration-200">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex-1 h-full flex flex-col items-center justify-center p-3 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-all ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-450 font-bold scale-105'
                    : ''
                }`
              }
              aria-label={item.name}
              title={item.name}
            >
              <Icon className="w-6 h-6" />
            </NavLink>
          );
        })}
      </nav>

      {/* 5. MAIN PAGE DISPLAY CONTENT */}
      <main className="flex-1 p-4 sm:p-6 md:p-8 lg:p-10 overflow-y-auto w-full pb-24 md:pb-10">
        {/* React Router DOM `<Outlet />` renders child routes dynamically based on matching paths */}
        <Outlet />
      </main>
        </div>{/* end: inner 1440px shell */}
      </div>{/* end: outer bg wrapper */}
    </>
  );
};

export default Layout;
