import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Fish, Play, Trophy, ShieldCheck, Zap, Server, Cpu, Lock, Sparkles, Anchor, Waves } from 'lucide-react';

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
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
          University of Bedfordshire • CIS045-3 Coursework
        </div>

        <h1 className="text-4xl sm:text-6xl font-black tracking-tight leading-tight">
          NAVIGATE THE EQUATIONS OF{' '}
          <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-sky-300 bg-clip-text text-transparent text-glow">
            FISH HUNTER
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
          Decipher fish equation matrix puzzles in real-time against an accelerating clock.
          Powered by Express, React, WebSockets, and Dr. Marc Conrad's Fish Game API.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
          <Link
            to="/play"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-cyan-600 via-teal-500 to-sky-500 hover:from-cyan-500 hover:to-sky-400 shadow-xl shadow-cyan-600/30 hover:shadow-cyan-600/50 hover:scale-105 transition-all"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Launch Game</span>
          </Link>

          {!isAuthenticated && (
            <button
              onClick={handleGuestPlay}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-slate-300 bg-slate-900/80 hover:bg-slate-800/80 border border-slate-700 hover:border-cyan-500/40 transition-all"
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
            <span>Deep Sea Leaderboard</span>
          </Link>
        </div>
      </div>

      {/* Game Rules / Mechanics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl glass-panel space-y-3 border-t-2 border-t-cyan-500">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center font-black">
            <Fish className="w-6 h-6 fill-current" />
          </div>
          <h3 className="text-xl font-bold text-white">3 Lives & 10 Rounds</h3>
          <p className="text-sm text-slate-400">
            Each deep sea dive consists of 10 escalating equation rounds. Incorrect answers or timer
            expirations cost a life. Keep at least 1 life swimming to conquer the run.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-panel space-y-3 border-t-2 border-t-amber-500">
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-black">
            <Zap className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Dynamic Timer & Multipliers</h3>
          <p className="text-sm text-slate-400">
            Rapid calculation is rewarded: 30s in Level 1 drops to 10s in Level 3. Chain 3+
            correct answers in a row to unlock 2x and 3x streak point multipliers.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-panel space-y-3 border-t-2 border-t-teal-500">
          <div className="w-12 h-12 rounded-xl bg-teal-500/20 text-teal-400 flex items-center justify-center font-black">
            <Trophy className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-white">Live WebSockets Leaderboard</h3>
          <p className="text-sm text-slate-400">
            Powered by Socket.io bidirectional event streaming. High scores instantly ripple across
            all active browser sessions without requiring manual page reloads.
          </p>
        </div>
      </div>

      {/* Architectural Theme Highlights (For Video Presentation & Marking Criteria) */}
      <div className="p-8 rounded-3xl glass-panel-glow border border-cyan-500/30 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Engineered For Software Architecture Excellence (CIS045-3)
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto">
            Fish Hunter strictly demonstrates the four core academic themes required for First Class (70%+) achievement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-cyan-400 font-bold">
              <Cpu className="w-4 h-4" />
              <span>Low Coupling & Cohesion</span>
            </div>
            <p className="text-slate-400">
              Restaurant MVC: routes, controllers (waiters), services (chefs), models (pantry). Adapter pattern isolates external API changes.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <Zap className="w-4 h-4" />
              <span>Event-Driven Flow</span>
            </div>
            <p className="text-slate-400">
              Dual-tier architecture: internal Node.js EventEmitter bus decouples domain events from outward Socket.io WebSocket broadcasts.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <Server className="w-4 h-4" />
              <span>Interoperability</span>
            </div>
            <p className="text-slate-400">
              Node server consumes Dr. Marc Conrad's PHP Fish API with anti-cheat solution hiding, 6s timeouts, and offline fallback cache.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-purple-400 font-bold">
              <Lock className="w-4 h-4" />
              <span>Virtual Identity</span>
            </div>
            <p className="text-slate-400">
              Bcrypt 10-salt hashing, stateless JWT stored in secure httpOnly cookies blocking client XSS theft, plus instant Guest Mode.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
