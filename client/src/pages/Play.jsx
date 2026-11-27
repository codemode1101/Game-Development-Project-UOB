import React, { useEffect, useState, useCallback } from 'react';
import { useGame } from '../hooks/useGame';
import { useAuth } from '../hooks/useAuth';
import { PuzzleImage } from '../components/PuzzleImage';
import { NumberPad } from '../components/NumberPad';
import { Timer } from '../components/Timer';
import { ScoreBoard } from '../components/ScoreBoard';
import { LivesDisplay } from '../components/LivesDisplay';
import { StreakBadge } from '../components/StreakBadge';
import { GameOverModal } from '../components/GameOverModal';
import { CyberLoader } from '../components/CyberLoader';
import { Play as PlayIcon, AlertCircle, CheckCircle, XCircle, Clock, Loader2, Fish, Sparkles } from 'lucide-react';
import { audioManager } from '../utils/audio';

export const Play = () => {
  const { user } = useAuth();
  const {
    gameState,
    currentRound,
    loading,
    submitting,
    error,
    lastResult,
    eliminatedDigits,
    startNewGame,
    resumeGame,
    submitAnswer,
    requestHint,
    clearLastResult,
  } = useGame();

  const [feedback, setFeedback] = useState(null);

  // Resume existing active game or check state on mount
  useEffect(() => {
    resumeGame();
  }, [resumeGame]);

  // Handle feedback animation and audio when answer is returned
  useEffect(() => {
    if (lastResult) {
      if (lastResult.isCorrect) {
        audioManager.playCorrect();
        setFeedback({
          type: 'success',
          text: `CORRECT! +${lastResult.pointsAwarded} PTS`,
          streak: lastResult.streak,
        });
      } else {
        audioManager.playWrong();
        setFeedback({
          type: 'error',
          text: `INCORRECT! (Correct answer was ${lastResult.solution})`,
          livesLeft: lastResult.lives,
        });
      }

      const timer = setTimeout(() => {
        setFeedback(null);
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [lastResult]);

  // Timer expiration handler
  const handleTimerExpire = useCallback(() => {
    if (submitting || !gameState || !currentRound || currentRound.answered) return;
    audioManager.playWrong();
    // Submitting an invalid digit (-1) signals timeout on server
    submitAnswer(-1).catch((err) => {
      console.warn('Timer expiration submission error:', err.message);
    });
  }, [submitting, gameState, currentRound, submitAnswer]);

  const handleDigitSelect = async (digit) => {
    if (submitting || !currentRound || currentRound.answered) return;
    audioManager.playBubble();
    try {
      await submitAnswer(digit);
    } catch (err) {
      console.error('Answer submission error:', err);
    }
  };

  const handleHintClick = async () => {
    audioManager.playBubble();
    try {
      await requestHint();
    } catch (err) {
      console.warn('Hint request error:', err.message);
    }
  };

  // If loading session on mount, show the cyber radar loader
  if (loading && !gameState) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center px-4">
        <CyberLoader
          size="lg"
          message="INITIALIZING FISH HUNTER MATRIX"
          subtext="Establishing telemetry with Dr. Marc Conrad's Fish Game API"
        />
      </div>
    );
  }

  // If no game is active yet, present the "Start Game" launch screen
  if (!gameState || gameState.status === 'completed') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12 flex flex-col items-center justify-center min-h-[75vh] text-center space-y-6">
        <div className="w-20 h-20 rounded-3xl bg-cyan-500/20 border-2 border-cyan-500/40 text-cyan-400 flex items-center justify-center shadow-xl shadow-cyan-500/20">
          <Fish className="w-10 h-10 fill-current animate-pulse-fast ml-0.5" />
        </div>

        <div className="space-y-2">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            FISH HUNTER ARENA
          </h1>
          <p className="text-sm sm:text-base text-slate-400 max-w-md mx-auto">
            Ready to test your numerical deduction in the deep ocean? Count the target fish or solve
            the equation across 10 rounds to climb the leaderboard!
          </p>
        </div>

        {error && (
          <div className="flex items-center gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <button
          onClick={startNewGame}
          disabled={loading}
          className="flex items-center gap-3 px-8 py-4 rounded-xl font-bold text-lg text-white bg-gradient-to-r from-cyan-600 via-teal-500 to-sky-500 hover:from-cyan-500 hover:to-sky-400 shadow-xl shadow-cyan-600/30 transition-all hover:scale-105 disabled:opacity-50"
        >
          {loading ? (
            <Loader2 className="w-6 h-6 animate-spin" />
          ) : (
            <>
              <PlayIcon className="w-5 h-5 fill-current" />
              <span>START EXPEDITION</span>
            </>
          )}
        </button>

        {/* GameOverModal if previous run just ended */}
        <GameOverModal gameState={gameState} onPlayAgain={startNewGame} />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8 space-y-6">
      {/* Top Status Bar: Lives & Streaks */}
      <div className="flex items-center justify-between">
        <LivesDisplay lives={gameState.lives} maxLives={3} />
        <StreakBadge streak={gameState.streak} />
      </div>

      {/* Ocean Depth & Marine Radar Telemetry HUD */}
      <div className="glass-panel px-4 py-2.5 rounded-xl border border-cyan-500/25 flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span className="text-cyan-300 font-bold uppercase">
            {gameState.level === 1
              ? 'Zone: Epipelagic (0-200m)'
              : gameState.level === 2
              ? 'Zone: Mesopelagic (200-1,000m)'
              : 'Zone: Bathypelagic (1,000-4,000m)'}
          </span>
        </div>

        {/* Dynamic Sonar Waveform Spectrum */}
        <div className="flex items-center space-x-1">
          <span className="text-[10px] text-slate-500 uppercase mr-1">Sonar:</span>
          <div className="w-1 bg-cyan-400 rounded-full wave-bar" style={{ animationDelay: '0.1s' }} />
          <div className="w-1 bg-teal-300 rounded-full wave-bar" style={{ animationDelay: '0.3s' }} />
          <div className="w-1 bg-sky-400 rounded-full wave-bar" style={{ animationDelay: '0.5s' }} />
          <div className="w-1 bg-cyan-300 rounded-full wave-bar" style={{ animationDelay: '0.2s' }} />
          <div className="w-1 bg-emerald-400 rounded-full wave-bar" style={{ animationDelay: '0.4s' }} />
        </div>

        <div className="flex items-center space-x-2">
          <span className="text-slate-400">UOB API:</span>
          <span className="text-emerald-400 font-bold">ONLINE</span>
        </div>
      </div>

      {/* Main Scoreboard: Score, Round, Level */}
      <ScoreBoard
        score={gameState.score}
        currentRound={gameState.currentRoundNumber}
        maxRounds={gameState.maxRounds}
        level={gameState.level}
      />

      {/* Countdown Timer */}
      {currentRound && (
        <Timer
          key={`timer-${currentRound.roundNumber}`}
          expiresAt={currentRound.expiresAt}
          totalDuration={currentRound.timeAllowed}
          onExpire={handleTimerExpire}
        />
      )}

      {/* Interactive Play Arena */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left Column: Fish Puzzle Image */}
        <div className="space-y-3">
          {currentRound ? (
            <PuzzleImage
              imageUrl={currentRound.imageUrl}
              roundNumber={currentRound.roundNumber}
            />
          ) : (
            <div className="h-[280px] rounded-2xl glass-panel flex items-center justify-center">
              <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
            </div>
          )}

          {/* Feedback banner */}
          {feedback && (
            <div
              className={`flex items-center justify-center gap-2 p-3 rounded-xl border text-sm font-bold tracking-wide animate-bounce transition-all ${
                feedback.type === 'success'
                  ? 'bg-emerald-950/60 border-emerald-500/50 text-emerald-300 shadow-lg shadow-emerald-500/20'
                  : 'bg-rose-950/60 border-rose-500/50 text-rose-300 shadow-lg shadow-rose-500/20'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle className="w-5 h-5 text-emerald-400" />
              ) : (
                <XCircle className="w-5 h-5 text-rose-400" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}
        </div>

        {/* Right Column: Arcade Digit Keypad & Hint Button */}
        <div className="glass-panel p-4 sm:p-6 rounded-2xl space-y-4 flex flex-col items-center">
          <div className="w-full text-center space-y-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-300">
              Select Your Answer
            </h3>
            <p className="text-xs text-slate-400">
              Count the fish or determine the missing equation digit
            </p>
          </div>

          <NumberPad
            onSelectDigit={handleDigitSelect}
            disabled={submitting || loading || !currentRound}
            eliminatedDigits={eliminatedDigits}
            onRequestHint={handleHintClick}
            hintAvailable={!currentRound?.hintUsed}
            hintCost={50}
            score={gameState.score}
          />
        </div>
      </div>

      {/* Modal triggered when game ends */}
      <GameOverModal gameState={gameState} onPlayAgain={startNewGame} />
    </div>
  );
};
