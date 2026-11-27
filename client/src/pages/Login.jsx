import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Fish, Lock, User, AlertCircle, ArrowRight, Zap, Loader2, ShieldCheck, Key } from 'lucide-react';

export const Login = () => {
  const [activeTab, setActiveTab] = useState('player'); // 'player' | 'admin'
  const [usernameOrEmail, setUsernameOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { login, loginAsGuest } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || '/play';

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!usernameOrEmail || !password) {
      setErrorMsg('Please enter both identifier and password');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg('');
      const res = await login({ usernameOrEmail, password });
      if (res?.user?.role === 'admin' || activeTab === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate(from, { replace: true });
      }
    } catch (err) {
      setErrorMsg(err.message || 'Login failed. Please check your credentials.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGuest = async () => {
    try {
      setSubmitting(true);
      setErrorMsg('');
      await loginAsGuest();
      navigate('/play', { replace: true });
    } catch (err) {
      setErrorMsg(err.message || 'Failed to start guest session.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6 glass-panel-glow p-8 rounded-2xl border border-cyan-500/30">
        {/* Header */}
        <div className="text-center space-y-2">
          {/* Operative vs Admin Tab Switcher */}
          <div className="flex rounded-xl bg-slate-900/80 p-1 border border-slate-800 mb-4">
            <button
              type="button"
              onClick={() => setActiveTab('player')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'player'
                  ? 'bg-gradient-to-r from-cyan-600 to-teal-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Player Login
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('admin')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                activeTab === 'admin'
                  ? 'bg-gradient-to-r from-cyan-500/30 to-blue-600/30 text-cyan-300 border border-cyan-400/40 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Admin Portal</span>
            </button>
          </div>

          <div className="inline-flex w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 items-center justify-center mb-2">
            {activeTab === 'admin' ? (
              <ShieldCheck className="w-6 h-6 text-cyan-400" />
            ) : (
              <Fish className="w-6 h-6 fill-current animate-pulse-fast" />
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {activeTab === 'admin' ? 'Administrator Login' : 'Operative Login'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {activeTab === 'admin'
              ? 'Enter administrative credentials for privileged telemetry & RBAC oversight'
              : 'Sign in to your Fish Hunter profile to record and track your ocean rankings'}
          </p>

          {activeTab === 'admin' && (
            <button
              type="button"
              onClick={() => {
                setUsernameOrEmail('admin');
                setPassword('Admin123!');
              }}
              className="mt-2 px-3 py-1.5 rounded-lg bg-cyan-950/60 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-900/60 text-xs font-mono transition-all flex items-center justify-center gap-1.5 mx-auto"
            >
              <Key className="w-3 h-3 text-cyan-400" />
              <span>Fill Admin Credentials (admin / Admin123!)</span>
            </button>
          )}
        </div>

        {/* Error Alert */}
        {errorMsg && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Username or Email
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
                placeholder="e.g. OceanHunter or diver@domain.com"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm text-white placeholder-slate-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm text-white placeholder-slate-500 outline-none transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-600 via-teal-500 to-sky-500 hover:from-cyan-500 hover:to-sky-400 shadow-lg shadow-cyan-600/30 transition-all hover:scale-[1.02] disabled:opacity-50"
          >
            {submitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <span>Sign In</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Guest Option */}
        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-slate-800"></div>
          <span className="flex-shrink mx-4 text-[10px] uppercase font-mono text-slate-500">
            OR
          </span>
          <div className="flex-grow border-t border-slate-800"></div>
        </div>

        <button
          type="button"
          onClick={handleGuest}
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-semibold text-amber-300 bg-amber-950/30 hover:bg-amber-900/40 border border-amber-500/40 transition-all"
        >
          <Zap className="w-4 h-4 text-amber-400" />
          <span>Quick Play as Guest</span>
        </button>

        {/* Footer Link */}
        <p className="text-center text-xs text-slate-400">
          Don't have an account yet?{' '}
          <Link
            to="/register"
            className="text-cyan-400 font-semibold hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};
