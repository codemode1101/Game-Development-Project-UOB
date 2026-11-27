import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Fish, Shield, Cpu, Waves, Sparkles, Compass } from 'lucide-react';
import { playGlitchSequence } from '../utils/glitchSound';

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

    // Fire the glitch sound immediately when loader appears
    playGlitchSequence();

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

  // Nemo ocean dive boot sequence messages
  const getStatusText = () => {
    if (progress < 20) return 'DIVING INTO THE GREAT BARRIER REEF...';
    if (progress < 45) return 'SYNCHRONIZING WITH FISH GAME API...';
    if (progress < 70) return 'FOLLOWING THE BUBBLES TO P. SHERMAN...';
    if (progress < 90) return 'JUST KEEP SWIMMING, JUST KEEP SWIMMING...';
    return 'NEMO FOUND. DIVE IN!';
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center transition-opacity duration-500 select-none ${
        progress >= 100 ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{ background: 'linear-gradient(180deg, #008ee6 0%, #004e92 48%, #001f44 100%)' }}
    >
      {/* Nemo ocean background grid & ambient */}
      <div className="absolute inset-0" style={{ background:'radial-gradient(circle at center, rgba(0,212,232,0.07) 0%, rgba(255,107,53,0.04) 40%, transparent 70%)' }} />
      <div className="absolute inset-0" style={{ background:'linear-gradient(to right, rgba(0,180,204,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,180,204,0.04) 1px, transparent 1px)', backgroundSize:'3rem 3rem' }} />
      {/* Coral warm glow & cyan bioluminescent */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full" style={{ background:'rgba(0,180,204,0.07)', filter:'blur(100px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full" style={{ background:'rgba(255,107,53,0.05)', filter:'blur(100px)' }} />

      {/* Main Sonar Gyroscope & Floating Core */}
      <div className="relative w-36 h-36 sm:w-44 sm:h-44 flex items-center justify-center mb-8">
        {/* Sonar Ping Waves */}
        <div className="absolute inset-0 rounded-full bg-cyan-500/20 animate-ping opacity-60" />

        {/* Counter-Clockwise Outer Dashed Radar Ring */}
        <div className="absolute inset-0 rounded-full border-2 border-dashed animate-[spin_8s_linear_infinite_reverse]"
          style={{ borderColor:'rgba(255,107,53,0.4)', boxShadow:'0 0 25px rgba(255,107,53,0.2)' }} />

        {/* Clockwise Middle Nemo Coral Ring */}
        <div className="absolute w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-t-transparent border-b-transparent animate-[spin_2.5s_linear_infinite]"
          style={{ borderColor:'#ff6b35', boxShadow:'0 0 20px rgba(255,107,53,0.5)' }} />

        {/* Inner Cyan Bio-luminescent Ring */}
        <div className="absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full border border-l-transparent animate-[spin_4s_linear_infinite]"
          style={{ borderColor:'rgba(0,212,232,0.5)' }} />

        {/* Center Holographic Core — Finding Nemo Clownfish style */}
        <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center border border-white/20 animate-coral-pulse"
          style={{ background:'linear-gradient(135deg, #ff6b35, #ff8c42)', boxShadow:'0 0 30px rgba(255,107,53,0.5)' }}>
          <Fish className="w-8 h-8 sm:w-10 sm:h-10 text-white fill-current animate-pulse" />
          <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-slate-900 animate-ping"
            style={{ background:'#00d4e8' }} />
        </div>

        {/* Orbiting Bubble Particles */}
        <div className="absolute inset-0 animate-[spin_5s_linear_infinite]">
          <div className="w-2.5 h-2.5 rounded-full absolute top-1 left-1/2 -translate-x-1/2" style={{ background:'#ff6b35', boxShadow:'0 0 10px #ff6b35' }} />
        </div>
        <div className="absolute inset-0 animate-[spin_7s_linear_infinite_reverse]">
          <div className="w-2 h-2 rounded-full absolute bottom-1 left-1/2 -translate-x-1/2" style={{ background:'#00d4e8', boxShadow:'0 0 8px #00d4e8' }} />
        </div>
      </div>

      {/* Numerical Percentage Display */}
      <div className="text-center space-y-3 z-10 max-w-sm px-4">
        <p className="text-xs font-nemo tracking-[0.25em] uppercase text-white/90">
          FINDING FISH HUNTER
        </p>
        <div className="flex items-baseline justify-center space-x-1">
          <span className="text-4xl sm:text-5xl font-nemo tracking-tight text-white drop-shadow-[0_4px_14px_rgba(0,30,70,0.7)]">
            {progress < 10 ? `0${progress}` : progress}
          </span>
          <span className="text-lg font-nemo" style={{ color:'#ffd500' }}>%</span>
        </div>

        {/* Ocean Dive Progress Track */}
        <div className="w-64 sm:w-72 h-2 rounded-full overflow-hidden p-[1px] mx-auto relative"
          style={{ background:'rgba(1,20,45,0.9)', border:'1px solid rgba(255,107,53,0.4)', boxShadow:'0 0 15px rgba(255,107,53,0.2)' }}>
          <div
            className="h-full rounded-full transition-all duration-75"
            style={{ width:`${progress}%`, background:'linear-gradient(90deg,#ff6b35,#ff8c42,#f4c842)', boxShadow:'0 0 10px #ff6b35' }}
          />
        </div>

        {/* Ocean Dive Telemetry */}
        <div className="h-6 flex items-center justify-center">
          <p className="text-xs font-mono tracking-widest uppercase flex items-center gap-2" style={{ color:'#00d4e8' }}>
            <Cpu className="w-3.5 h-3.5 animate-spin" style={{ color:'#00d4e8' }} />
            <span>{getStatusText()}</span>
          </p>
        </div>

        {/* Academic Sub-label */}
        <p className="text-[11px] font-mono text-sky-200/70 pt-3 border-t border-sky-400/20">
          DEVELOPED BY T.VENUJAN &bull; UOB CIS045-3 &bull; THE GREAT BARRIER FISH PROTOCOL
        </p>
      </div>
    </div>
  );
};
