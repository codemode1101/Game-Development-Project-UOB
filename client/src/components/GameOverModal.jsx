import React from 'react';
import { Link } from 'react-router-dom';
import { Trophy, RefreshCw, BarChart2, Flame, HeartCrack, Award } from 'lucide-react';

export const GameOverModal = ({ gameState, onPlayAgain }) => {
  if (!gameState || gameState.status !== 'completed') return null;

  const isVictory = gameState.lives > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-md p-6 sm:p-8 rounded-2xl glass-panel-glow border-2 border-rose-500/50 text-center space-y-6 shadow-2xl">
        {/* Header Icon */}
        <div className="flex justify-center">
          <div
            className={`w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg ${
              isVictory
                ? 'bg-amber-500/20 border border-amber-500/40 text-amber-400 shadow-amber-500/20'
                : 'bg-rose-500/20 border border-rose-500/40 text-rose-400 shadow-rose-500/20'
            }`}
          >
            {isVictory ? (
              <Trophy className="w-10 h-10 animate-bounce" />
            ) : (
              <HeartCrack className="w-10 h-10 animate-pulse" />
            )}
          </div>
        </div>

        {/* Title */}
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            {isVictory ? 'MISSION ACCOMPLISHED!' : 'GAME OVER'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-400">
            {isVictory
              ? 'Incredible! You conquered all 10 rounds of the Heart Matrix.'
              : 'You ran out of lives. Better luck next run!'}
          </p>
        </div>

        {/* Final Score Card */}
        <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div>
            <span className="text-xs uppercase font-semibold text-slate-400 tracking-wider">
              Final Score
            </span>
            <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight text-glow mt-1">
              {gameState.score.toLocaleString()}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-3 border-t border-slate-800 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px] uppercase">Rounds</span>
              <span className="font-bold text-slate-200">
                {gameState.currentRoundNumber}/10
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase">Max Streak</span>
              <span className="font-bold text-amber-400 flex items-center justify-center gap-0.5">
                <Flame className="w-3 h-3 fill-current" />
                {gameState.maxStreak || 0}
              </span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px] uppercase">Level</span>
              <span className="font-bold text-rose-400">Lv.{gameState.level}</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={onPlayAgain}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-500 hover:to-rose-400 shadow-lg shadow-rose-600/30 transition-all hover:scale-105"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Play Again</span>
          </button>

          <Link
            to="/leaderboard"
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold text-slate-200 bg-slate-800/80 hover:bg-slate-700/80 border border-slate-700 transition-all"
          >
            <BarChart2 className="w-4 h-4 text-amber-400" />
            <span>Leaderboard</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
