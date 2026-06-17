import React, { useState } from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3, Menu, X } from 'lucide-react';

// The Layout component wraps the dashboard screens.
// It defines a persistent Sidebar on desktop, a responsive header on mobile,
// and manages the sub-routing view using the React Router `<Outlet />`.
const Layout = () => {
  // Mobile drawer navigation toggle state
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Navigation items structure for the sidebar and mobile menus
  const navItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Lead Management', path: '/leads', icon: Users },
    { name: 'Analytics', path: '/analytics', icon: BarChart3 }
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row text-slate-800">
      
      {/* 1. DESKTOP SIDEBAR: Hidden on mobile, persistent on medium screens and up */}
      <aside className="hidden md:flex flex-col w-64 bg-white border-r border-slate-200/80 p-5 shrink-0">
        
        {/* Brand logo container */}
        <div className="flex items-center space-x-3 px-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg shadow-sm shadow-blue-500/30">
            S
          </div>
          <span className="font-semibold text-slate-900 tracking-tight text-md">StartupCRM Lite</span>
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
                  `flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 font-semibold'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50/80'
                  }`
                }
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Sidebar Footer info */}
        <div className="border-t border-slate-100 pt-4 px-2">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-medium text-xs">
              AD
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-900 leading-none">Admin Demo</p>
              <p className="text-[10px] text-slate-400 mt-1">admin@startup.crm</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. MOBILE HEADER: Responsive bar visible only on small screens */}
      <header className="md:hidden flex items-center justify-between bg-white border-b border-slate-200 px-4 py-3 shrink-0 sticky top-0 z-30">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
            S
          </div>
          <span className="font-semibold text-slate-900 text-sm">StartupCRM Lite</span>
        </div>
        {/* Toggle navigation panel button */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="p-1 rounded-md hover:bg-slate-100 text-slate-600 focus:outline-none"
        >
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </header>

      {/* 3. MOBILE SLIDEOUT DRAWER: Triggered via state */}
      {isSidebarOpen && (
        <div className="md:hidden fixed inset-0 z-40 flex">
          {/* Backdrop screen filter */}
          <div 
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm" 
            onClick={() => setIsSidebarOpen(false)}
          />

          {/* Drawer container */}
          <div className="relative flex flex-col w-4/5 max-w-xs bg-white h-full p-5 shadow-xl">
            <div className="flex items-center justify-between mb-8 px-2">
              <span className="font-bold text-slate-950">Navigation</span>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="p-1 rounded-md text-slate-500 hover:bg-slate-100"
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
                      `flex items-center space-x-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-blue-50 text-blue-700 font-semibold'
                          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.name}</span>
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>
      )}

      {/* 4. MAIN PAGE DISPLAY CONTENT: Holds our page header, router Outlet wrapper, and dashboard space */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-w-7xl mx-auto w-full">
        {/* React Router DOM `<Outlet />` renders child routes dynamically based on matching paths */}
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
