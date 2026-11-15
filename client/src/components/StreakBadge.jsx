import React from 'react';
import { Flame } from 'lucide-react';

export const StreakBadge = ({ streak = 0 }) => {
  const getMultiplier = () => {
    if (streak >= 6) return '3x MULTIPLIER';
    if (streak >= 3) return '2x MULTIPLIER';
    return null;
  };

  const multiplier = getMultiplier();

  return (
    <div
      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border transition-all duration-300 ${
        streak >= 3
          ? 'bg-amber-950/40 border-amber-500/50 shadow-sm shadow-amber-500/20 text-amber-300'
          : 'bg-slate-900/60 border-slate-800 text-slate-400'
      }`}
    >
      <Flame
        className={`w-4 h-4 transition-transform ${
          streak >= 3
            ? 'text-amber-400 fill-amber-400 animate-bounce'
            : 'text-slate-500'
        }`}
      />
      <div className="flex flex-col">
        <span className="text-xs font-bold leading-tight font-mono">
          {streak} {streak === 1 ? 'Streak' : 'Streaks'}
        </span>
        {multiplier && (
          <span className="text-[9px] font-extrabold text-amber-400 uppercase tracking-widest leading-none">
            {multiplier}
          </span>
        )}
      </div>
    </div>
  );
};
