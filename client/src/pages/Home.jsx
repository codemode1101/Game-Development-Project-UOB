import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Heart, Play, Trophy, ShieldCheck, Zap, Server, Cpu, Lock, Sparkles } from 'lucide-react';

export const Home = () => {
  const { isAuthenticated, loginAsGuest } = useAuth();
  const navigate = useNavigate();

  const handleGuestPlay = async () => {
    try {
      await loginAsGuest();
      navigate('/play');
    } catch (err) {
      console.error('Guest login failed:', err);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-16 space-y-16">
      {/* Hero Section */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-rose-400" />
          University of Bedfordshire Coursework Edition
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
          TEST YOUR INSTINCTS IN THE{' '}
          <span className="bg-gradient-to-r from-rose-500 via-pink-400 to-rose-300 bg-clip-text text-transparent text-glow">
            HEART HUNTER
          </span>{' '}
          ARENA
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          Decipher heart matrix puzzles in real-time against an accelerating clock.
          Powered by Express, React, WebSockets, and the external Heart API.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/play"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 shadow-xl shadow-rose-600/30 hover:shadow-rose-600/50 hover:scale-105 transition-all"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Launch Game</span>
          </Link>

          {!isAuthenticated && (
            <button
              onClick={handleGuestPlay}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-slate-300 bg-slate-900/80 hover:bg-slate-800/80 border border-slate-700 hover:border-slate-600 transition-all"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Instant Guest Play</span>
            </button>
          )}

          <Link
            to="/leaderboard"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-slate-300 hover:text-white bg-slate-900/40 hover:bg-slate-800/60 border border-slate-800 transition-all"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>View Hall of Fame</span>
          </Link>
        </div>
      </div>

      {/* Game Rules / Mechanics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl glass-panel space-y-3 border-t-2 border-t-rose-500">
          <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center font-black">
            <Heart className="w-6 h-6 fill-current" />
          </div>
          <h3 className="text-xl font-bold text-white">3 Lives & 10 Rounds</h3>
          <p className="text-sm text-slate-400">
            Every match consists of 10 escalating rounds. Wrong answers or timer
            expirations cost a life. Keep at least 1 heart beating to survive.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-panel space-y-3 border-t-2 border-t-amber-500">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Dynamic Timer & Multipliers</h3>
          <p className="text-sm text-slate-400">
            Speed matters: 30s in Level 1 drops to 10s in Level 3. Chain 3+
            correct answers to unlock explosive 2x and 3x streak multipliers.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-panel space-y-3 border-t-2 border-t-purple-500">
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-black">
            <Trophy className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Real-Time Leaderboard</h3>
          <p className="text-sm text-slate-400">
            Powered by Socket.io WebSockets. High scores instantly ripple across
            all active browser sessions without requiring page refreshes.
          </p>
        </div>
      </div>

      {/* Architectural Theme Highlights (For Video Presentation) */}
      <div className="p-8 rounded-3xl glass-panel-glow border border-rose-500/30 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Engineered For Software Architecture Excellence
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto">
            Heart Hunter exemplifies the four core themes required in modern distributed software systems.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-rose-400 font-bold">
              <Cpu className="w-4 h-4" />
              <span>Low Coupling / High Cohesion</span>
            </div>
            <p className="text-slate-400">
              Layered MVC: routes, controllers (waiters), services (chefs), and models (pantry). Single responsibility.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <Zap className="w-4 h-4" />
              <span>Event-Driven Flow</span>
            </div>
            <p className="text-slate-400">
              Internal Node.js EventEmitter bus orchestrates round transitions, decoupled from Socket.io WebSocket broadcasts.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <Server className="w-4 h-4" />
              <span>Interoperability</span>
            </div>
            <p className="text-slate-400">
              Backend communicates with external PHP/JSON Heart API with resilient retries, timeout safeguards, and fallback.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-purple-400 font-bold">
              <Lock className="w-4 h-4" />
              <span>Virtual Identity</span>
            </div>
            <p className="text-slate-400">
              Bcrypt salted hashing, stateless JWT in secure httpOnly cookies immune to client-side XSS attacks, plus guest mode.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
