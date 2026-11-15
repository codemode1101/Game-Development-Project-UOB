import React from 'react';
import { Timer as TimerIcon, AlertTriangle } from 'lucide-react';
import { useTimer } from '../hooks/useTimer';

export const Timer = ({ expiresAt, totalDuration, onExpire }) => {
  const { timeLeft, percentage, isUrgent } = useTimer(
    expiresAt,
    totalDuration,
    onExpire
  );

  // Determine color theme based on urgency
  const getThemeClass = () => {
    if (isUrgent) {
      return {
        bar: 'bg-gradient-to-r from-red-600 to-rose-500 animate-pulse',
        text: 'text-rose-400 font-bold animate-pulse',
        glow: 'shadow-[0_0_15px_rgba(244,63,94,0.4)]',
      };
    }
    if (percentage <= 50) {
      return {
        bar: 'bg-gradient-to-r from-amber-500 to-yellow-400',
        text: 'text-amber-400 font-semibold',
        glow: 'shadow-[0_0_10px_rgba(245,158,11,0.2)]',
      };
    }
    return {
      bar: 'bg-gradient-to-r from-emerald-500 to-teal-400',
      text: 'text-emerald-400 font-medium',
      glow: '',
    };
  };

  const theme = getThemeClass();

  return (
    <div className="w-full space-y-1.5">
      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-1.5 text-slate-400 font-medium">
          {isUrgent ? (
            <AlertTriangle className="w-3.5 h-3.5 text-rose-500 animate-bounce" />
          ) : (
            <TimerIcon className="w-3.5 h-3.5 text-slate-400" />
          )}
          <span>ROUND TIME</span>
        </div>
        <div className={`font-mono text-sm tracking-wider ${theme.text}`}>
          {timeLeft}s
        </div>
      </div>

      {/* Progress Bar Container */}
      <div className={`w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-800 ${theme.glow}`}>
        <div
          className={`h-full rounded-full transition-all duration-100 ease-linear ${theme.bar}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
