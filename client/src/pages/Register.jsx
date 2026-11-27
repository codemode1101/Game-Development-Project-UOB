import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Fish, Lock, User, Mail, AlertCircle, ArrowRight, Loader2, ShieldCheck, Key } from 'lucide-react';

export const Register = () => {
  const [accountRole, setAccountRole] = useState('user'); // 'user' | 'admin'
  const [adminCode, setAdminCode] = useState('UOB_ADMIN_2026');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!username || !email || !password) {
      setErrorMsg('All fields are required');
      return;
    }

    if (username.length < 3) {
      setErrorMsg('Username must be at least 3 characters long');
      return;
    }

    if (password.length < 6) {
      setErrorMsg('Password must be at least 6 characters long');
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg('Passwords do not match');
      return;
    }

    try {
      setSubmitting(true);
      setErrorMsg('');
      const res = await register({
        username,
        email,
        password,
        adminCode: accountRole === 'admin' ? adminCode : undefined,
      });
      if (res?.user?.role === 'admin' || accountRole === 'admin') {
        navigate('/admin');
      } else {
        navigate('/play');
      }
    } catch (err) {
      setErrorMsg(err.message || 'Registration failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6 glass-panel-glow p-8 rounded-2xl border border-cyan-500/30">
        {/* Header */}
        <div className="text-center space-y-2">
          {/* Role Mode Selector */}
          <div className="flex rounded-xl bg-slate-900/80 p-1 border border-slate-800 mb-4">
            <button
              type="button"
              onClick={() => setAccountRole('user')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                accountRole === 'user'
                  ? 'bg-gradient-to-r from-cyan-600 to-teal-500 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Player Profile
            </button>
            <button
              type="button"
              onClick={() => setAccountRole('admin')}
              className={`flex-1 py-1.5 rounded-lg text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all ${
                accountRole === 'admin'
                  ? 'bg-gradient-to-r from-cyan-500/30 to-blue-600/30 text-cyan-300 border border-cyan-400/40 shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>Admin Profile</span>
            </button>
          </div>

          <div className="inline-flex w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 items-center justify-center mb-2">
            {accountRole === 'admin' ? (
              <ShieldCheck className="w-6 h-6 text-cyan-400" />
            ) : (
              <Fish className="w-6 h-6 fill-current animate-pulse-fast" />
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
            {accountRole === 'admin' ? 'Create Admin Account' : 'Create Profile'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {accountRole === 'admin'
              ? 'RBAC Privileged account with access to system telemetry and player management'
              : 'Join the global Fish Hunter leaderboards and save your career records'}
          </p>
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
              Username
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. FishStriker"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm text-white placeholder-slate-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="player@example.com"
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
                placeholder="Minimum 6 characters"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm text-white placeholder-slate-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              Confirm Password
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat password"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-700 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 text-sm text-white placeholder-slate-500 outline-none transition-all"
              />
            </div>
          </div>

          {/* Admin Secret Code Input (Visible in Admin Mode) */}
          {accountRole === 'admin' && (
            <div className="space-y-1 p-3 rounded-xl bg-cyan-950/40 border border-cyan-500/40 animate-fadeIn">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold text-cyan-300 uppercase tracking-wider flex items-center space-x-1.5">
                  <Key className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Admin Secret Key</span>
                </label>
                <span className="text-[10px] text-cyan-400/80 font-mono">CIS045-3 Preset</span>
              </div>
              <input
                type="text"
                required
                value={adminCode}
                onChange={(e) => setAdminCode(e.target.value)}
                placeholder="UOB_ADMIN_2026"
                className="w-full px-3 py-2 rounded-lg bg-slate-900 border border-cyan-500/50 text-sm text-cyan-200 font-mono focus:ring-1 focus:ring-cyan-400 outline-none"
              />
              <p className="text-[11px] text-slate-400">
                Preset with official course token: <code className="text-cyan-300">UOB_ADMIN_2026</code>
              </p>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-600 via-teal-500 to-sky-500 hover:from-cyan-500 hover:to-sky-400 shadow-lg shadow-cyan-600/30 transition-all hover:scale-[1.02] disabled:opacity-50"
          >
            {submitting ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : (
              <>
                <span>Create Account</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-xs text-slate-400">
          Already registered?{' '}
          <Link to="/login" className="text-cyan-400 font-semibold hover:underline">
            Sign in here
          </Link>
        </p>
      </div>
    </div>
  );
};
