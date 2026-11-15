import React from 'react';
import { Heart } from 'lucide-react';

export const LivesDisplay = ({ lives = 3, maxLives = 3 }) => {
  return (
    <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-900/60 border border-rose-950/40">
      <span className="text-xs font-semibold text-slate-400 mr-1 uppercase tracking-wider">
        Lives:
      </span>
      {Array.from({ length: maxLives }).map((_, index) => {
        const isAlive = index < lives;
        return (
          <div key={index} className="relative">
            <Heart
              className={`w-5 h-5 transition-all duration-300 ${
                isAlive
                  ? 'text-rose-500 fill-rose-500 drop-shadow-[0_0_8px_rgba(244,63,94,0.7)] scale-100'
                  : 'text-slate-700 fill-slate-800 scale-90 opacity-40'
              }`}
            />
          </div>
        );
      })}
    </div>
  );
};
