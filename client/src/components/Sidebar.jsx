import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  FolderCode,
  FileText,
  UserCheck,
  BrainCircuit,
  Briefcase,
  ShieldAlert,
  Sparkles,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { user } = useAuth();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Projects', path: '/projects', icon: FolderCode },
    { name: 'Resume', path: '/resume', icon: FileText },
    { name: 'Portfolio', path: '/portfolio', icon: UserCheck },
    { name: 'Mock Interview', path: '/interview', icon: BrainCircuit },
    { name: 'Placement Tracker', path: '/placement', icon: Briefcase },
  ];

  if (user?.role === 'admin') {
    navItems.push({ name: 'Admin Panel', path: '/admin', icon: ShieldAlert });
  }

  return (
    <aside
      className={`fixed top-0 left-0 z-40 h-screen w-64 glass-card border-r transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-slate-200/60 dark:border-gray-800/60">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-indigo-600 to-purple-600 flex items-center justify-center shadow-lg shadow-brand-500/30 text-white font-black text-xl">
            ⚡
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight gradient-text">DevTrack AI</h1>
            <p className="text-xs text-slate-500 dark:text-gray-400 font-medium">Developer OS v2.4</p>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 space-y-1.5 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setIsOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-brand-600 to-indigo-600 text-white shadow-lg shadow-brand-500/25 scale-[1.02]'
                      : 'text-slate-600 dark:text-gray-400 hover:bg-slate-100 dark:hover:bg-gray-800/60 hover:text-slate-900 dark:hover:text-white'
                  }`
                }
              >
                <Icon className="w-5 h-5" />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        {/* Pro Banner Bottom Card */}
        <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-indigo-900/40 via-purple-900/40 to-brand-900/40 border border-brand-500/30 backdrop-blur-md">
          <div className="flex items-center gap-2 text-brand-400 font-semibold text-xs mb-1">
            <Sparkles className="w-4 h-4" /> AI Accelerated
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Generate customized technical interview questions with live evaluation.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
