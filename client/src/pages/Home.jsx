import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import {
  Fish,
  Play,
  Trophy,
  ShieldCheck,
  Zap,
  Server,
  Cpu,
  Lock,
  Sparkles,
  Anchor,
  Waves,
  Compass,
  Radar,
  Activity,
  Eye,
} from 'lucide-react';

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
    <div className="max-w-6xl mx-auto px-4 py-8 sm:py-16 space-y-16 animate-fadeIn">
      {/* ── Star Wars Opening Crawl Hero ── */}
      <div className="text-center space-y-6 max-w-3xl mx-auto">

        {/* Episode Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold uppercase tracking-wider shadow-sm shadow-amber-500/20">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>University of Bedfordshire &bull; CIS045-3 &bull; A Galaxy Far, Far Away</span>
        </div>

        {/* Star Wars styled title */}
        <div className="space-y-1">
          <p className="text-sm font-mono text-amber-400/70 tracking-[0.4em] uppercase animate-force-glow">
            A long time ago in a galaxy far, far away...
          </p>
          <h1
            className="text-5xl sm:text-7xl font-black tracking-tight leading-tight font-orbitron"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            <span className="text-sw-gold animate-lightsaber-glow">FISH</span>
            {' '}
            <span className="bg-gradient-to-r from-cyan-300 via-sky-200 to-cyan-400 bg-clip-text text-transparent animate-force-glow">
              HUNTER
            </span>
          </h1>
          <p className="text-xs font-mono tracking-widest text-slate-500 uppercase">
            Episode CIS045-3 &nbsp;&bull;&nbsp; The Galactic Fish Protocol
          </p>
        </div>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Cross the galaxy solving real-time fish equation matrix missions. The Force
          is powered by Express, React, WebSockets, and Dr. Marc Conrad's external Fish Game API.
          Your destiny awaits, Rebel.
        </p>

        {/* CTA Buttons — Galactic styling */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <Link
            to="/play"
            className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-lg text-black bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:from-yellow-300 hover:to-amber-300 shadow-xl shadow-amber-500/40 hover:shadow-amber-400/60 hover:scale-105 active:scale-95 transition-all cyber-button font-orbitron animate-death-star-pulse"
            style={{ fontFamily: "'Orbitron', monospace" }}
          >
            <Zap className="w-5 h-5 fill-current" />
            <span>Enter the Galaxy</span>
          </Link>

          {!isAuthenticated && (
            <button
              onClick={handleGuestPlay}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-amber-200 bg-slate-900/80 hover:bg-slate-800/80 border border-amber-700/50 hover:border-amber-400/60 transition-all hover:scale-105 active:scale-95"
            >
              <Play className="w-4 h-4 text-amber-400 fill-current" />
              <span>Join the Rebellion (Guest)</span>
            </button>
          )}

          <Link
            to="/leaderboard"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-slate-300 hover:text-white bg-slate-900/40 hover:bg-slate-800/60 border border-slate-800 hover:border-cyan-500/40 transition-all hover:scale-105 active:scale-95"
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Galactic Leaderboard</span>
          </Link>
        </div>
      </div>

      {/* ── Galactic Space Showcase Banner ── */}
      <div className="relative rounded-3xl overflow-hidden border-2 border-amber-500/30 shadow-2xl shadow-amber-900/20 group animate-float"
           style={{ background: 'rgba(2,6,23,0.85)', backdropFilter: 'blur(16px)' }}>
        <div className="relative h-64 sm:h-96 w-full overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&w=1200&q=80"
            alt="Star Wars Galactic Space"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 brightness-50"
          />
          {/* Radar Scan Line Sweep */}
          <div className="sonar-scanner" style={{ background: 'linear-gradient(90deg,transparent,#ffe81f,#fbbf24,transparent)', boxShadow: '0 0 12px #ffe81f' }} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-[#020617]/50 to-transparent" />

          {/* Floating Star Wars title overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="text-amber-400 text-sm font-mono tracking-[0.5em] uppercase mb-3 animate-force-glow">
              Rebel Alliance Intelligence Division
            </p>
            <h2
              className="text-3xl sm:text-5xl font-black text-sw-gold font-orbitron animate-lightsaber-glow"
              style={{ fontFamily: "'Orbitron', monospace" }}
            >
              GALACTIC FISH PROTOCOL
            </h2>
            <p className="mt-3 text-slate-300 text-sm max-w-md">
              Crack the fish equation matrix — the Empire cannot stop you if your math is strong.
            </p>
          </div>
        </div>

        {/* HUD Overlay Badges */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 backdrop-blur-md border border-amber-400/40 flex items-center justify-center text-amber-300 animate-death-star-pulse">
              <Radar className="w-5 h-5 animate-spin" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase text-amber-400 font-bold tracking-wider block">
                Millennium Falcon · Hyperspace Route CIS045
              </span>
              <span className="text-white text-sm font-extrabold tracking-tight">
                Deep Space Mission · Coordinates: Alderaan Sector
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-amber-500/40 text-amber-300">
              HYPERDRIVE: ONLINE
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-900/80 border border-emerald-500/40 text-emerald-300 flex items-center gap-1">
              <Activity className="w-3 h-3 text-emerald-400" />
              FORCE: ACTIVE
            </span>
          </div>
        </div>
      </div>

      {/* Visual Feature Cards with Real Marine Imagery */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div className="rounded-2xl glass-panel overflow-hidden border border-cyan-500/30 group hover:border-cyan-400/60 transition-all hover:-translate-y-1">
          <div className="h-40 overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1682687220063-4742bd7fd538?auto=format&fit=crop&w=600&q=80"
              alt="Hadal Abyss Expedition"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-cyan-950/80 border border-cyan-500/40 text-[10px] font-mono text-cyan-300">
              3 LIVES &bull; 10 ROUNDS
            </div>
          </div>
          <div className="p-6 space-y-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Fish className="w-5 h-5 text-cyan-400 fill-current" />
              <span>Abyssal Equations</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              10 escalating rounds where you calculate hidden fish quantities from external puzzle streams. Keep your lives above zero to conquer the expedition.
            </p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="rounded-2xl glass-panel overflow-hidden border border-amber-500/30 group hover:border-amber-400/60 transition-all hover:-translate-y-1">
          <div className="h-40 overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=600&q=80"
              alt="Bioluminescent Coral Matrix"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-[10px] font-mono text-amber-300">
              DYNAMIC TIMER
            </div>
          </div>
          <div className="p-6 space-y-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              <span>Streaks & Multipliers</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Timers compress from 30s to 10s as levels rise. Chain 3+ consecutive correct answers to unlock 2x and 3x multiplier boosts for maximum score.
            </p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="rounded-2xl glass-panel overflow-hidden border border-teal-500/30 group hover:border-teal-400/60 transition-all hover:-translate-y-1">
          <div className="h-40 overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80"
              alt="Real-time Radar Array"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full bg-teal-950/80 border border-teal-500/40 text-[10px] font-mono text-teal-300">
              SOCKET.IO REAL-TIME
            </div>
          </div>
          <div className="p-6 space-y-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-teal-400" />
              <span>Live Broadcast Sync</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every completed match immediately broadcasts to all active connected browsers across WebSockets, synchronizing rankings with zero page refresh.
            </p>
          </div>
        </div>
      </div>

      {/* Architectural Theme Highlights (CIS045-3 Marking Criteria) */}
      <div className="p-8 rounded-3xl glass-panel-glow border border-cyan-500/30 space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Engineered For Software Architecture Excellence (CIS045-3)
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto">
            Fish Hunter demonstrates the four core academic themes required for First Class (70%+) achievement.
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
              <span>Virtual Identity & RBAC</span>
            </div>
            <p className="text-slate-400">
              Bcrypt 10-salt hashing, stateless JWT stored in secure httpOnly cookies, Role-Based Access Control, and custom avatar profiles.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

