import React, { useEffect } from 'react';
import { HelpCircle, Sparkles } from 'lucide-react';
import { audioManager } from '../utils/audio';

export const NumberPad = ({
  onSelectDigit,
  disabled,
  eliminatedDigits = [],
  onRequestHint,
  hintAvailable,
  hintCost = 50,
  score = 0,
}) => {
  // Listen for keyboard number presses (0-9)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (disabled) return;
      const key = e.key;
      if (/^[0-9]$/.test(key)) {
        const digit = parseInt(key, 10);
        if (!eliminatedDigits.includes(digit)) {
          onSelectDigit(digit);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [disabled, eliminatedDigits, onSelectDigit]);

  const digitsRow1 = [1, 2, 3];
  const digitsRow2 = [4, 5, 6];
  const digitsRow3 = [7, 8, 9];

  const handleDigitClick = (digit) => {
    audioManager.playBubble();
    onSelectDigit(digit);
  };

  const renderDigitButton = (digit) => {
    const isEliminated = eliminatedDigits.includes(digit);

    return (
      <button
        key={digit}
        type="button"
        disabled={disabled || isEliminated}
        onClick={() => handleDigitClick(digit)}
        className={`relative group h-14 sm:h-16 text-xl sm:text-2xl font-bold rounded-xl cyber-button transition-all duration-150 flex items-center justify-center select-none active:scale-95 ${
          isEliminated
            ? 'bg-slate-900/40 text-slate-600 border border-slate-800 line-through cursor-not-allowed opacity-40'
            : disabled
            ? 'bg-slate-800/50 text-slate-400 border border-slate-700/50 cursor-not-allowed opacity-60'
            : 'bg-gradient-to-b from-slate-800 via-slate-850 to-slate-900 text-white hover:text-cyan-300 border border-slate-700 hover:border-cyan-400 shadow-md hover:shadow-cyan-500/30 hover:-translate-y-0.5'
        }`}
      >
        <span>{digit}</span>
        {isEliminated && (
          <span className="absolute inset-0 flex items-center justify-center text-xs text-rose-500 font-mono font-normal">
            ✕
          </span>
        )}
      </button>
    );
  };

  const canAffordHint = score >= hintCost;

  return (
    <div className="w-full flex flex-col items-center space-y-4">
      {/* 3x3 Grid for 1-9 */}
      <div className="w-full max-w-xs grid grid-cols-3 gap-2 sm:gap-3">
        {digitsRow1.map(renderDigitButton)}
        {digitsRow2.map(renderDigitButton)}
        {digitsRow3.map(renderDigitButton)}

        {/* Hint Power-Up Button */}
        <button
          type="button"
          disabled={disabled || !hintAvailable || !canAffordHint}
          onClick={onRequestHint}
          title={
            !canAffordHint
              ? `Requires ${hintCost} points (you have ${score})`
              : `Eliminates 3 incorrect digits (-${hintCost} pts)`
          }
          className={`h-14 sm:h-16 rounded-xl flex flex-col items-center justify-center text-xs font-semibold transition-all select-none border ${
            !hintAvailable
              ? 'bg-slate-900/30 text-slate-600 border-slate-800/40 opacity-40 cursor-not-allowed'
              : canAffordHint && !disabled
              ? 'bg-amber-950/40 text-amber-300 border-amber-500/40 hover:bg-amber-900/50 hover:border-amber-400 shadow-sm shadow-amber-500/20'
              : 'bg-slate-800/30 text-slate-500 border-slate-800 cursor-not-allowed'
          }`}
        >
          <Sparkles className="w-4 h-4 text-amber-400 mb-0.5" />
          <span>HINT</span>
          <span className="text-[10px] text-amber-400/80">-{hintCost}p</span>
        </button>

        {/* Centered 0 Digit */}
        {renderDigitButton(0)}

        {/* Spacer / Keyboard Info */}
        <div className="h-14 sm:h-16 rounded-xl flex flex-col items-center justify-center text-[10px] text-slate-500 font-mono border border-slate-800/40 bg-slate-900/30">
          <span>KEYPAD</span>
          <span className="text-cyan-400 font-semibold">[0-9]</span>
        </div>
      </div>
    </div>
  );
};
