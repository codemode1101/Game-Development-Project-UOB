import React from 'react';
import { Navigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ShieldAlert, ArrowLeft, Loader2 } from 'lucide-react';
import { CyberLoader } from './CyberLoader';

export const AdminRoute = ({ children }) => {
  const { user, isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <CyberLoader
          size="md"
          message="VERIFYING SECURITY CLEARANCE"
          subtext="Validating Role-Based Access Control (RBAC) token claims"
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user?.role !== 'admin') {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <div className="max-w-md w-full glass-panel-glow border border-rose-500/30 p-8 rounded-2xl text-center space-y-6">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center border border-rose-500/40 animate-pulse">
            <ShieldAlert className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-white tracking-wide">Access Denied</h2>
            <p className="text-slate-400 text-sm">
              Role-Based Access Control (RBAC): Your current account (<span className="text-cyan-400 font-mono">{user?.username}</span>) has role <span className="px-2 py-0.5 rounded bg-slate-800 text-amber-300 font-mono text-xs font-semibold">{user?.role || 'user'}</span>, which lacks Administrator privileges.
            </p>
          </div>
          <Link
            to="/play"
            className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-medium transition-all shadow-lg shadow-cyan-600/30"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Mission</span>
          </Link>
        </div>
      </div>
    );
  }

  return children;
};
