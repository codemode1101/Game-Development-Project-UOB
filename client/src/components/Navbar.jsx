import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../hooks/useAuth';
import { Fish, Trophy, User, LogOut, Play, Volume2, VolumeX, ShieldCheck, Music } from 'lucide-react';
import { audioManager } from '../utils/audio';
import { playMicroGlitch } from '../utils/glitchSound';

export const Navbar = () => {
  const { user, isAuthenticated, isGuest, logout } = useAuth();
  const location = useLocation();
  const [muted, setMuted] = useState(audioManager.isMuted());

  const isActive = (path) => location.pathname === path;

  const handleToggleSound = () => {
    const isNowMuted = audioManager.toggleMute();
    setMuted(isNowMuted);
    if (!isNowMuted) {
      audioManager.playBubble();
    }
  };

  return (
    <div className="sticky top-3 z-40 px-3 sm:px-6 pointer-events-none">
      <header className="max-w-7xl mx-auto rounded-[28px] ios-glass-pill pointer-events-auto transition-all">
        <div className="px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Brand / Logo */}
          <Link to="/" className="flex items-center space-x-3 group" onClick={playMicroGlitch}>
            <div className="w-10 h-10 rounded-[14px] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform animate-coral-pulse border border-white/30"
              style={{ background:'linear-gradient(135deg,#ff6b35,#ff8c42)', boxShadow:'inset 0 1px 0 rgba(255,255,255,0.45), 0 6px 20px rgba(255,107,53,0.35)' }}>
              <Fish className="w-6 h-6 text-white fill-current" />
            </div>
          <div>
            <span className="text-xl font-nemo tracking-wide text-white drop-shadow-[0_2px_8px_rgba(0,140,255,0.5)]">
              FISH <span className="text-nemo-coral">HUNTER</span>
            </span>
            <span className="hidden sm:inline-block ml-2 text-xs px-2 py-0.5 rounded-full font-nemo-sub"
              style={{ background:'rgba(56,189,248,0.18)', border:'1px solid rgba(56,189,248,0.4)', color:'#7dd3fc' }}>
              NEMO EDITION
            </span>
          </div>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center space-x-1 sm:space-x-3">
          {user?.role !== 'admin' && (
            <Link
              to="/play"
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/play')
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
              }`}
            >
              <Play className="w-4 h-4 fill-current text-cyan-400" />
              <span>Play</span>
            </Link>
          )}

          <Link
            to="/leaderboard"
            className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              isActive('/leaderboard')
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm shadow-amber-500/20'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>Leaderboard</span>
          </Link>

          {/* Admin Command Center Link (Only visible if role === 'admin') */}
          {user?.role === 'admin' && (
            <Link
              to="/admin"
              className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isActive('/admin')
                  ? 'bg-gradient-to-r from-cyan-600/30 to-blue-600/30 text-cyan-300 border border-cyan-400/50 shadow-md shadow-cyan-500/20'
                  : 'text-cyan-400 hover:text-cyan-200 hover:bg-cyan-950/40 border border-cyan-800/50'
              }`}
            >
              <ShieldCheck className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="font-semibold">Admin</span>
            </Link>
          )}

          {/* Looping Melody BGM & Audio Sound Toggle */}
          <motion.button
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleToggleSound}
            title={muted ? 'Unmute Melody BGM & SFX' : 'Mute Melody BGM & SFX'}
            className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono transition-colors ${
              muted
                ? 'text-slate-400 border-slate-700/60 bg-slate-900/40 hover:text-white'
                : 'text-cyan-300 border-cyan-400/40 bg-cyan-500/15 hover:bg-cyan-500/25 shadow-sm shadow-cyan-500/20'
            }`}
          >
            {muted ? (
              <>
                <VolumeX className="w-4 h-4 text-rose-400" />
                <span className="hidden md:inline">Muted</span>
              </>
            ) : (
              <>
                <Music className="w-3.5 h-3.5 text-cyan-300 animate-bounce" />
                <Volume2 className="w-4 h-4 text-cyan-300" />
                <span className="hidden md:inline">BGM</span>
              </>
            )}
          </motion.button>

          {isAuthenticated ? (
            <>
              <Link
                to="/profile"
                className={`flex items-center space-x-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive('/profile')
                    ? 'bg-teal-500/20 text-teal-300 border border-teal-500/40 shadow-sm shadow-teal-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-5 h-5 rounded-full object-cover border border-cyan-400"
                  />
                ) : (
                  <User className="w-4 h-4 text-teal-400" />
                )}
                <span className="max-w-[100px] truncate">{user?.username}</span>
                {user?.role === 'admin' ? (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-bold font-mono">
                    ADMIN
                  </span>
                ) : isGuest ? (
                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/30">
                    Guest
                  </span>
                ) : null}
              </Link>

              <button
                onClick={logout}
                title="Log out"
                className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="px-3 sm:px-4 py-2 text-sm font-medium text-slate-300 hover:text-white transition-colors"
              >
                Sign In
              </Link>
              <Link
                to="/register"
                className="px-3 sm:px-4 py-2 text-sm font-bold text-white rounded-lg shadow-md transition-all hover:scale-105"
                style={{ background:'linear-gradient(135deg,#ff6b35,#ff8c42)', boxShadow:'0 4px 16px rgba(255,107,53,0.3)' }}
              >
                Register
              </Link>
            </div>
          )}
        </nav>
        </div>
      </header>
    </div>
  );
};
