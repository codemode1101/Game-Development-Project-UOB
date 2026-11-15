import React, { useState } from 'react';
import { Eye, Image as ImageIcon, Loader2 } from 'lucide-react';

export const PuzzleImage = ({ imageUrl, roundNumber }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <div className="relative w-full rounded-2xl overflow-hidden glass-panel-glow border-2 border-rose-500/30 p-2 sm:p-4 bg-slate-900/80">
      {/* Top Banner */}
      <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-xs text-slate-400">
        <span className="flex items-center gap-1.5 font-medium text-rose-300">
          <ImageIcon className="w-3.5 h-3.5" />
          Puzzle Matrix #{roundNumber}
        </span>
        <span className="font-mono text-slate-400">Find the missing digit value</span>
      </div>

      {/* Main Image Container */}
      <div className="relative min-h-[220px] sm:min-h-[280px] max-h-[380px] flex items-center justify-center bg-black/40 rounded-xl overflow-hidden">
        {!loaded && !error && (
          <div className="absolute inset-0 flex flex-col items-center justify-center space-y-3 bg-slate-900/90 text-rose-400">
            <Loader2 className="w-8 h-8 animate-spin" />
            <p className="text-sm font-mono tracking-wider animate-pulse">
              DECRYPTING HEART MATRIX...
            </p>
          </div>
        )}

        {error ? (
          <div className="flex flex-col items-center justify-center p-6 text-center text-rose-400 space-y-2">
            <ImageIcon className="w-12 h-12 stroke-1 opacity-70" />
            <p className="text-sm font-semibold">Image Stream Blocked</p>
            <p className="text-xs text-slate-400 max-w-xs">
              Unable to stream puzzle matrix from external source.
            </p>
          </div>
        ) : (
          <img
            src={imageUrl}
            alt={`Heart Hunter puzzle round ${roundNumber}`}
            onLoad={() => setLoaded(true)}
            onError={() => {
              setError(true);
              setLoaded(true);
            }}
            className={`w-full h-auto max-h-[360px] object-contain rounded-lg transition-all duration-300 ${
              loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          />
        )}
      </div>
    </div>
  );
};
