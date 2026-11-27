import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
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
  Waves,
  Compass,
  Radar,
  Activity,
  Anchor,
} from 'lucide-react';

export const Home = () => {
  const { user, isAuthenticated, loginAsGuest } = useAuth();
  const isAdmin = user?.role === 'admin';
  const navigate = useNavigate();

  const handleGuestPlay = async () => {
    try {
      await loginAsGuest();
      navigate('/play');
    } catch (err) {
      console.error('Guest login failed:', err);
    }
  };

  const triggerReefSplash = () => {
    confetti({
      particleCount: 45,
      spread: 70,
      origin: { y: 0.45 },
      colors: ['#ff5a1f', '#00b4ff', '#ffd500', '#ffffff', '#38bdf8'],
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
      className="max-w-6xl mx-auto px-4 py-8 sm:py-16 space-y-16"
    >

      {/* ── Finding Nemo Hero ── */}
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="text-center space-y-6 max-w-3xl mx-auto"
      >

        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider border"
          style={{ background:'rgba(255,107,53,0.1)', borderColor:'rgba(255,107,53,0.35)', color:'#ff8c42' }}>
          <Fish className="w-3.5 h-3.5" style={{ color:'#ff6b35' }} />
          <span>Developed by T.Venujan &bull; University of Bedfordshire &bull; CIS045-3</span>
        </div>

        {/* Title — Finding Nemo Poster Style */}
        <div className="space-y-2 animate-nemo-title">
          <p className="text-sm font-nemo-sub tracking-[0.38em] uppercase text-sky-100/90 drop-shadow">
            Finding Nemo Edition &bull; Just Keep Swimming
          </p>
          <motion.div
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={triggerReefSplash}
            className="inline-block cursor-pointer"
            title="Click for a Reef Splash!"
          >
            <span className="block text-xl sm:text-2xl font-nemo text-white tracking-[0.22em] uppercase -mb-2 opacity-95">
              FINDING
            </span>
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-nemo text-white tracking-tight leading-none select-none flex items-center justify-center gap-3">
              <span>FISH</span>
              <span className="text-nemo-coral">HUNTER</span>
            </h1>
            {/* Iconic Finding Nemo curved white ocean swoosh */}
            <svg viewBox="0 0 420 26" className="w-full max-w-md mx-auto mt-1 drop-shadow-[0_4px_12px_rgba(0,40,90,0.5)]">
              <path
                d="M8,6 Q210,28 412,6 Q210,18 8,6 Z"
                fill="#ffffff"
              />
            </svg>
          </motion.div>
          <p className="text-xs font-mono tracking-widest text-sky-200/80 uppercase pt-1">
            Episode CIS045-3 &nbsp;&bull;&nbsp; The Great Barrier Reef Protocol
          </p>
        </div>

        <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
          Dive into the deep and solve real-time fish equation puzzles before the tide turns.
          Powered by Express, React, WebSockets, and Dr. Marc Conrad's external Fish Game API.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          {isAdmin ? (
            <Link
              to="/admin"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-lg text-white cyber-button hover:scale-105 active:scale-95 transition-all animate-coral-pulse"
              style={{
                background:'linear-gradient(135deg, #008ee6 0%, #00b4cc 100%)',
                boxShadow:'0 8px 32px rgba(0,180,204,0.35)',
              }}
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Admin Command Center</span>
            </Link>
          ) : (
            <Link
              to="/play"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-bold text-lg text-white cyber-button hover:scale-105 active:scale-95 transition-all animate-coral-pulse"
              style={{
                background:'linear-gradient(135deg, #ff6b35 0%, #ff8c42 100%)',
                boxShadow:'0 8px 32px rgba(255,107,53,0.35)',
              }}
            >
              <Fish className="w-5 h-5 fill-current" />
              <span>Dive In Now</span>
            </Link>
          )}

          {!isAuthenticated && (
            <button
              onClick={handleGuestPlay}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold transition-all hover:scale-105 active:scale-95 border"
              style={{
                background:'rgba(1,20,45,0.8)', borderColor:'rgba(255,107,53,0.4)',
                color:'#ffb088',
              }}
            >
              <Play className="w-4 h-4 fill-current" style={{ color:'#ff8c42' }} />
              <span>Guest Swim (No Login)</span>
            </button>
          )}

          <Link
            to="/leaderboard"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold text-slate-300 hover:text-white border border-slate-800 hover:border-cyan-500/40 bg-slate-900/40 hover:bg-slate-800/60 transition-all hover:scale-105 active:scale-95"
          >
            <Trophy className="w-4 h-4" style={{ color:'#f4c842' }} />
            <span>Reef Leaderboard</span>
          </Link>
        </div>
      </motion.div>

      {/* ── Hero Ocean Banner with Finding Nemo Poster & Coral Imagery ── */}
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        whileHover={{ y: -4 }}
        className="relative rounded-3xl overflow-hidden border-2 shadow-2xl group animate-float"
        style={{ borderColor:'rgba(255,107,53,0.45)', boxShadow:'0 20px 60px rgba(0,20,55,0.65)', background:'rgba(0,28,61,0.85)' }}>
        <div className="relative h-72 sm:h-96 w-full overflow-hidden">
          <img
            src="/images/nemo-poster.jpg"
            alt="Finding Nemo Coral Reef"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            style={{ filter:'brightness(0.65) saturate(1.15)' }}
          />
          {/* Cyan sonar scan */}
          <div className="sonar-scanner" />
          <div className="absolute inset-0" style={{ background:'linear-gradient(to top, rgba(0,28,61,0.95) 0%, rgba(0,45,95,0.28) 55%, transparent 100%)' }} />

          {/* Title overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
            <p className="text-sm font-nemo-sub tracking-[0.4em] uppercase mb-2 text-sky-200 animate-bio-glow">
              Coral Sea Research Division
            </p>
            <h2 className="text-3xl sm:text-5xl font-nemo text-white drop-shadow-[0_6px_18px_rgba(0,25,60,0.8)]">
              THE GREAT BARRIER FISH
            </h2>
            <p className="mt-3 text-sky-100 text-sm max-w-md font-medium drop-shadow">
              Crack the fish equation matrix — Nemo &amp; Dory are counting on you.
            </p>
          </div>
        </div>

        {/* HUD Badges */}
        <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl backdrop-blur-md flex items-center justify-center animate-coral-pulse"
              style={{ background:'rgba(255,107,53,0.2)', border:'1px solid rgba(255,107,53,0.4)', color:'#ff8c42' }}>
              <Compass className="w-5 h-5 animate-spin" />
            </div>
            <div>
              <span className="text-xs font-mono uppercase font-bold tracking-wider block" style={{ color:'#ff8c42' }}>
                Research Vessel Nemo-045
              </span>
              <span className="text-white text-sm font-extrabold tracking-tight">
                Great Barrier Reef Sector &bull; Depth: 42m
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-lg" style={{ background:'rgba(1,13,26,0.8)', border:'1px solid rgba(0,212,232,0.4)', color:'#00d4e8' }}>
              SONAR: ACTIVE
            </span>
            <span className="px-2.5 py-1 rounded-lg flex items-center gap-1" style={{ background:'rgba(1,13,26,0.8)', border:'1px solid rgba(52,211,153,0.4)', color:'#6ee7b7' }}>
              <Activity className="w-3 h-3" />
              API: ONLINE
            </span>
          </div>
        </div>
      </motion.div>

      {/* ── 3 Feature Cards with Ocean Imagery ── */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >

        {/* Card 1 — Clownfish (Game Rounds) */}
        <div className="rounded-2xl glass-panel overflow-hidden group hover:-translate-y-1 transition-all"
          style={{ border:'1px solid rgba(255,107,53,0.3)' }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor='rgba(255,107,53,0.6)'}
          onMouseLeave={(e) => e.currentTarget.style.borderColor='rgba(255,107,53,0.3)'}>
          <div className="h-44 overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=600&q=80"
              alt="Clownfish in Anemone"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              style={{ filter:'brightness(0.6) saturate(1.4)' }}
            />
            <div className="absolute inset-0" style={{ background:'linear-gradient(to top, #010d1a, rgba(1,13,26,0.3), transparent)' }} />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-mono"
              style={{ background:'rgba(255,107,53,0.2)', border:'1px solid rgba(255,107,53,0.5)', color:'#ff8c42' }}>
              3 LIVES &bull; 10 ROUNDS
            </div>
          </div>
          <div className="p-5 space-y-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Fish className="w-5 h-5 fill-current" style={{ color:'#ff6b35' }} />
              <span>Clownfish Equations</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              10 escalating rounds: calculate hidden fish quantities from puzzle streams. Survive all 10 to escape the shark!
            </p>
          </div>
        </div>

        {/* Card 2 — Blue Tang (Streaks) */}
        <div className="rounded-2xl glass-panel overflow-hidden group hover:-translate-y-1 transition-all"
          style={{ border:'1px solid rgba(0,180,204,0.3)' }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor='rgba(0,212,232,0.6)'}
          onMouseLeave={(e) => e.currentTarget.style.borderColor='rgba(0,180,204,0.3)'}>
          <div className="h-44 overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1559827291-72ee739d0d9a?auto=format&fit=crop&w=600&q=80"
              alt="Blue Tang Fish — Dory"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              style={{ filter:'brightness(0.55) saturate(1.5)' }}
            />
            <div className="absolute inset-0" style={{ background:'linear-gradient(to top, #010d1a, rgba(1,13,26,0.3), transparent)' }} />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-mono"
              style={{ background:'rgba(0,180,204,0.2)', border:'1px solid rgba(0,212,232,0.5)', color:'#00d4e8' }}>
              DYNAMIC TIMER
            </div>
          </div>
          <div className="p-5 space-y-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5" style={{ color:'#00d4e8' }} />
              <span>Streaks &amp; Multipliers</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Timers shrink from 30s → 10s as levels rise. Chain 3+ correct answers to unlock 2× and 3× score multipliers.
            </p>
          </div>
        </div>

        {/* Card 3 — Coral Reef (Leaderboard) */}
        <div className="rounded-2xl glass-panel overflow-hidden group hover:-translate-y-1 transition-all"
          style={{ border:'1px solid rgba(244,200,66,0.3)' }}
          onMouseEnter={(e) => e.currentTarget.style.borderColor='rgba(244,200,66,0.6)'}
          onMouseLeave={(e) => e.currentTarget.style.borderColor='rgba(244,200,66,0.3)'}>
          <div className="h-44 overflow-hidden relative">
            <img
              src="https://images.unsplash.com/photo-1682687220063-4742bd7fd538?auto=format&fit=crop&w=600&q=80"
              alt="Coral Reef Ecosystem"
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              style={{ filter:'brightness(0.55) saturate(1.3)' }}
            />
            <div className="absolute inset-0" style={{ background:'linear-gradient(to top, #010d1a, rgba(1,13,26,0.3), transparent)' }} />
            <div className="absolute top-3 left-3 px-2 py-0.5 rounded-full text-[10px] font-mono"
              style={{ background:'rgba(244,200,66,0.15)', border:'1px solid rgba(244,200,66,0.5)', color:'#f4c842' }}>
              SOCKET.IO REAL-TIME
            </div>
          </div>
          <div className="p-5 space-y-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5" style={{ color:'#f4c842' }} />
              <span>Live Reef Rankings</span>
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every match broadcasts live to all browsers via WebSockets — rankings sync instantly across the whole reef.
            </p>
          </div>
        </div>
      </motion.div>

      {/* ── Architecture Panel (CIS045-3) ── */}
      <div className="p-8 rounded-3xl glass-panel-glow space-y-6" style={{ borderColor:'rgba(0,212,232,0.3)' }}>
        <div className="text-center space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Engineered For Software Architecture Excellence (CIS045-3)
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl mx-auto">
            Fish Hunter demonstrates the four core academic themes required for First Class (70%+) achievement.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl space-y-2" style={{ background:'rgba(1,20,45,0.6)', border:'1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex items-center gap-2 font-bold" style={{ color:'#00d4e8' }}>
              <Cpu className="w-4 h-4" />
              <span>Low Coupling &amp; Cohesion</span>
            </div>
            <p className="text-slate-400">MVC: routes, controllers (waiters), services (chefs), models (pantry). Adapter pattern isolates external API changes.</p>
          </div>
          <div className="p-4 rounded-xl space-y-2" style={{ background:'rgba(1,20,45,0.6)', border:'1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex items-center gap-2 font-bold" style={{ color:'#ff8c42' }}>
              <Zap className="w-4 h-4" />
              <span>Event-Driven Flow</span>
            </div>
            <p className="text-slate-400">Node.js EventEmitter bus decouples domain events from Socket.io WebSocket broadcasts.</p>
          </div>
          <div className="p-4 rounded-xl space-y-2" style={{ background:'rgba(1,20,45,0.6)', border:'1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex items-center gap-2 font-bold" style={{ color:'#6ee7b7' }}>
              <Server className="w-4 h-4" />
              <span>Interoperability</span>
            </div>
            <p className="text-slate-400">Node server consumes Dr. Marc Conrad's PHP Fish API with anti-cheat hiding, 6s timeouts, and offline fallback cache.</p>
          </div>
          <div className="p-4 rounded-xl space-y-2" style={{ background:'rgba(1,20,45,0.6)', border:'1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex items-center gap-2 font-bold" style={{ color:'#c084fc' }}>
              <Lock className="w-4 h-4" />
              <span>Virtual Identity &amp; RBAC</span>
            </div>
            <p className="text-slate-400">Bcrypt 10-salt hashing, stateless JWT in httpOnly cookies, Role-Based Access Control, custom avatar profiles.</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
