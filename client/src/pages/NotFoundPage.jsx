import React from 'react';
import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';

const NotFoundPage = () => {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center p-6">
      <div className="w-20 h-20 rounded-3xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-6 border border-amber-500/20">
        <AlertTriangle className="w-10 h-10" />
      </div>
      <h1 className="text-5xl font-black text-white tracking-tight">404 - Endpoint Not Found</h1>
      <p className="text-slate-400 max-w-md mt-3 mb-8 text-sm">
        The route module or platform resource you are attempting to access does not exist or has been moved.
      </p>
      <Link to="/dashboard" className="gradient-btn px-6 py-3.5 rounded-2xl flex items-center gap-2 font-bold text-sm shadow-lg">
        <Home className="w-4 h-4" /> Return to Developer Dashboard
      </Link>
    </div>
  );
};

export default NotFoundPage;
