import React from 'react';
import { Award, Zap } from 'lucide-react';

export const ScoreBoard = ({ score = 0, currentRound = 1, maxRounds = 10, level = 1 }) => {
  return (
    <div className="grid grid-cols-3 gap-2 sm:gap-4 w-full">
      {/* Score */}
      <div className="glass-panel p-2.5 sm:p-3 rounded-xl flex flex-col items-center justify-center text-center">
        <span className="text-[10px] sm:text-xs font-semibold uppercase text-slate-400 tracking-wider flex items-center gap-1">
          <Award className="w-3 h-3 text-cyan-400" />
          Score
        </span>
        <span className="text-lg sm:text-2xl font-black text-white font-mono tracking-tight mt-0.5">
          {score.toLocaleString()}
        </span>
      </div>

      {/* Round */}
      <div className="glass-panel p-2.5 sm:p-3 rounded-xl flex flex-col items-center justify-center text-center">
        <span className="text-[10px] sm:text-xs font-semibold uppercase text-slate-400 tracking-wider">
          Round
        </span>
        <span className="text-lg sm:text-2xl font-black text-cyan-400 font-mono tracking-tight mt-0.5">
          {currentRound}<span className="text-xs text-slate-500 font-normal">/{maxRounds}</span>
        </span>
      </div>

      {/* Level */}
      <div className="glass-panel p-2.5 sm:p-3 rounded-xl flex flex-col items-center justify-center text-center">
        <span className="text-[10px] sm:text-xs font-semibold uppercase text-slate-400 tracking-wider flex items-center gap-1">
          <Zap className="w-3 h-3 text-amber-400" />
          Level
        </span>
        <span className="text-lg sm:text-2xl font-black text-amber-400 font-mono tracking-tight mt-0.5">
          {level}
        </span>
      </div>
    </div>
  );
};
