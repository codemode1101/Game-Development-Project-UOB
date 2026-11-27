import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Fish, Shield, Cpu, Waves, Sparkles, Compass } from 'lucide-react';

/**
 * PageTransitionLoader:
 * Full-screen cyber-aquatic splash screen that activates upon page load,
 * browser reload, or route navigation. Displays animated percentage loading (0% -> 100%),
 * sonar sweeps, and real-time sub-aquatic telemetry initialization.
 */
export const PageTransitionLoader = () => {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const location = useLocation();

  useEffect(() => {
    // Start splash screen on mount or page reload
    setLoading(true);
    setProgress(0);

    const startTime = Date.now();
    const duration = 1200; // 1.2 seconds smooth load sequence

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const rawProgress = Math.min(100, Math.floor((elapsed / duration) * 100));
      setProgress(rawProgress);

      if (rawProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setLoading(false);
        }, 300); // Brief hold at 100% before smooth fade-out
      }
    }, 25);

    return () => clearInterval(interval);
  }, [location.pathname]); // Re-triggers whenever user changes or reloads route

  if (!loading && progress >= 100) {
    return null;
  }

  // Dynamic telemetry status line based on progress
  const getStatusText = () => {
    if (progress < 25) return 'CALIBRATING DEEP-SEA TELEMETRY...';
    if (progress < 55) return 'SYNCHRONIZING WITH UOB FISH GAME API...';
    if (progress < 85) return 'ESTABLISHING SECURE HTTPONLY SESSION...';
    return 'SUB-AQUATIC SYSTEMS READY. DIVING IN...';
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020713] transition-opacity duration-500 select-none ${
        progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Background Cyber Marine Grid & Ambient Light Pools */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#06b6d415_0%,transparent_70%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#06b6d408_1px,transparent_1px),linear-gradient(to_bottom,#06b6d408_1px,transparent_1px)] bg-[size:3rem_3rem]" />

      {/* Main Sonar Gyroscope & Floating Core */}
      <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-8">
        {/* Sonar Ping Waves */}
        <div className="absolute inset-0 rounded-full bg-cyan-500/20 animate-ping opacity-60" />

        {/* Counter-Clockwise Outer Dashed Radar Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-cyan-400/40 animate-[spin_8s_linear_infinite_reverse] shadow-[0_0_25px_rgba(6,182,212,0.3)]" />

        {/* Clockwise Middle Luminous Cyan Ring */}
        <div className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-cyan-400 border-t-transparent border-b-transparent animate-[spin_2.5s_linear_infinite] shadow-[0_0_20px_rgba(34,211,238,0.5)]" />

        {/* Inner Counter Ring */}
        <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-teal-400/50 border-l-transparent animate-[spin_4s_linear_infinite]" />

        {/* Center Holographic Core with Fish Emblem */}
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-sky-400 flex items-center justify-center shadow-xl shadow-cyan-500/50 border border-white/20">
          <Fish className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-current animate-pulse" />
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-900 animate-ping" />
        </div>

        {/* Orbiting Electronic Satellite Particles */}
        <div className="absolute inset-0 animate-[spin_5s_linear_infinite]">
          <div className="w-2.5 h-2.5 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee] absolute top-1 left-1/2 -translate-x-1/2" />
        </div>
        <div className="absolute inset-0 animate-[spin_7s_linear_infinite_reverse]">
          <div className="w-2 h-2 rounded-full bg-teal-300 shadow-[0_0_8px_#2dd4bf] absolute bottom-1 left-1/2 -translate-x-1/2" />
        </div>
      </div>

      {/* Numerical Percentage Display */}
      <div className="text-center space-y-3 z-10 max-w-sm px-4">
        <div className="flex items-baseline justify-center space-x-1">
          <span className="text-4xl sm:text-5xl font-black font-mono tracking-tight bg-gradient-to-r from-white via-cyan-200 to-cyan-400 bg-clip-text text-transparent text-glow">
            {progress < 10 ? `0${progress}` : progress}
          </span>
          <span className="text-lg font-bold text-cyan-400 font-mono">%</span>
        </div>

        {/* Glowing Progress Track */}
        <div className="w-64 sm:w-72 h-2 bg-slate-900/90 rounded-full overflow-hidden border border-cyan-500/40 p-[1px] shadow-[0_0_15px_rgba(6,182,212,0.3)] mx-auto relative">
          <div
            className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-sky-300 rounded-full transition-all duration-75 shadow-[0_0_10px_#22d3ee]"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Real-time Sub-aquatic Telemetry Subtext */}
        <div className="h-6 flex items-center justify-center">
          <p className="text-xs font-mono tracking-widest text-cyan-300 uppercase flex items-center gap-2">
            <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>{getStatusText()}</span>
          </p>
        </div>

        {/* Academic Coursework Sub-label */}
        <p className="text-[11px] font-mono text-slate-500 pt-3 border-t border-slate-800/80">
          UOB &bull; CIS045-3 DISTRIBUTED ARCHITECTURES
        </p>
      </div>
    </div>
  );
};
