import React, { useState, useEffect } from 'react';
import { Fish, Shield, Cpu, Waves } from 'lucide-react';

/**
 * CyberLoader:
 * High-tech Cyber-Aquatic Radar Loading Component
 * Features dual spinning orbital rings, sonar depth pings, dynamic sub-aquatic telemetry
 * status messages, and glowing energy bars.
 */
export const CyberLoader = ({
  fullScreen = false,
  message = 'INITIALIZING DEEP-SEA TELEMETRY...',
  subtext = 'Connecting to external UOB Fish Game API matrix',
  size = 'md', // 'sm' | 'md' | 'lg'
}) => {
  const [telemetryIndex, setTelemetryIndex] = useState(0);

  const telemetryLines = [
    'SYNCHRONIZING WITH UOB FISH API...',
    'CALCULATING SUB-AQUATIC COORDINATES...',
    'STREAMING ENCRYPTED PUZZLE MATRIX...',
    'VERIFYING ANTI-CHEAT TELEMETRY...',
    'CALIBRATING DEPTH SONAR SENSORS...',
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTelemetryIndex((prev) => (prev + 1) % telemetryLines.length);
    }, 1800);
    return () => clearInterval(timer);
  }, []);

  const sizeDimensions = {
    sm: { container: 'w-20 h-20', ringOuter: 'w-20 h-20', ringInner: 'w-14 h-14', icon: 'w-6 h-6' },
    md: { container: 'w-32 h-32', ringOuter: 'w-32 h-32', ringInner: 'w-24 h-24', icon: 'w-10 h-10' },
    lg: { container: 'w-44 h-44', ringOuter: 'w-44 h-44', ringInner: 'w-32 h-32', icon: 'w-14 h-14' },
  }[size] || { container: 'w-32 h-32', ringOuter: 'w-32 h-32', ringInner: 'w-24 h-24', icon: 'w-10 h-10' };

  const content = (
    <div className="flex flex-col items-center justify-center p-6 text-center select-none animate-fadeIn">
      {/* Central Cyber Sonar Gyroscope */}
      <div className={`relative ${sizeDimensions.container} flex items-center justify-center mb-6`}>
        {/* Sonar Radar Wave Pulse */}
        <div className="absolute inset-0 rounded-full bg-cyan-500/15 animate-ping opacity-60" />

        {/* Outer Counter-Clockwise Dashed Ring */}
        <div
          className={`absolute ${sizeDimensions.ringOuter} rounded-full border-2 border-dashed border-cyan-400/40 animate-[spin_10s_linear_infinite_reverse] shadow-[0_0_20px_rgba(34,211,238,0.25)]`}
        />

        {/* Inner Clockwise Glowing Cyan Ring with Scanner Beacons */}
        <div
          className={`absolute ${sizeDimensions.ringInner} rounded-full border-2 border-cyan-400 border-t-transparent border-b-transparent animate-[spin_3s_linear_infinite] shadow-[0_0_15px_rgba(6,182,212,0.4)]`}
        />

        {/* Central Luminous Core with Icon */}
        <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-sky-400 flex items-center justify-center shadow-lg shadow-cyan-500/50 group">
          <Fish className={`${sizeDimensions.icon} text-white fill-current animate-pulse`} />
          <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-emerald-400 border border-slate-900 animate-ping" />
        </div>

        {/* Orbiting Satellite Dots */}
        <div className="absolute inset-0 animate-[spin_6s_linear_infinite]">
          <div className="w-2 h-2 rounded-full bg-cyan-300 shadow-[0_0_8px_#22d3ee] absolute top-1 left-1/2 -translate-x-1/2" />
        </div>
        <div className="absolute inset-0 animate-[spin_8s_linear_infinite_reverse]">
          <div className="w-2.5 h-2.5 rounded-full bg-teal-300 shadow-[0_0_10px_#2dd4bf] absolute bottom-1 left-1/2 -translate-x-1/2" />
        </div>
      </div>

      {/* Cyber Typography & Dynamic Telemetry Line */}
      <div className="space-y-2 max-w-sm">
        <h3 className="text-base sm:text-lg font-extrabold tracking-wider bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent font-mono">
          {message}
        </h3>

        {/* Rotating Telemetry Subtext */}
        <div className="h-6 flex items-center justify-center">
          <p className="text-xs text-cyan-400/90 font-mono tracking-widest uppercase transition-opacity duration-300 flex items-center gap-1.5">
            <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-spin" />
            <span>{telemetryLines[telemetryIndex]}</span>
          </p>
        </div>

        {subtext && <p className="text-xs text-slate-400 font-sans">{subtext}</p>}

        {/* Neon Progress Bar */}
        <div className="w-48 sm:w-56 h-1.5 mx-auto bg-slate-800/80 rounded-full overflow-hidden border border-cyan-500/30 p-[1px] mt-3">
          <div className="h-full bg-gradient-to-r from-cyan-500 via-teal-400 to-sky-300 rounded-full animate-[pulse_1.5s_ease-in-out_infinite] shadow-[0_0_8px_#06b6d4]" />
        </div>
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#030814]/90 backdrop-blur-xl">
        {content}
      </div>
    );
  }

  return content;
};
