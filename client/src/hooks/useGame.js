import { useState, useCallback } from 'react';
import { gameApi } from '../api/gameApi';
import confetti from 'canvas-confetti';

export const useGame = () => {
  const [gameState, setGameState] = useState(null);
  const [currentRound, setCurrentRound] = useState(null);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [lastResult, setLastResult] = useState(null);
  const [eliminatedDigits, setEliminatedDigits] = useState([]);

  const startNewGame = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      setLastResult(null);
      setEliminatedDigits([]);

      const data = await gameApi.startGame();
      if (data.success && data.game) {
        setGameState(data.game);
        setCurrentRound(data.game.currentRound);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  const resumeGame = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await gameApi.getCurrentRound();
      if (data.success && data.game) {
        setGameState(data.game);
        setCurrentRound(data.game.currentRound);
        if (data.game.currentRound?.eliminatedDigits) {
          setEliminatedDigits(data.game.currentRound.eliminatedDigits);
        }
      }
    } catch (err) {
      // No active game to resume is normal, do not show as hard error
      setGameState(null);
      setCurrentRound(null);
    } finally {
      setLoading(false);
    }
  }, []);

  const submitAnswer = useCallback(
    async (digit) => {
      if (submitting || !gameState || !currentRound) return;

      try {
        setSubmitting(true);
        setError(null);

        const result = await gameApi.submitAnswer(digit, gameState.id);

        setLastResult(result);

        if (result.isCorrect) {
          // Trigger celebratory confetti for good streak or big points
          if (result.streak >= 3 || result.pointsAwarded >= 300) {
            confetti({
              particleCount: 70,
              spread: 60,
              origin: { y: 0.7 },
              colors: ['#f43f5e', '#fbbf24', '#ffffff'],
            });
          }
        }

        // Update with fresh game state returned by server
        if (result.game) {
          setGameState(result.game);
          setCurrentRound(result.game.currentRound);
          setEliminatedDigits(result.game.currentRound?.eliminatedDigits || []);
        }

        return result;
      } catch (err) {
        setError(err.message);
        throw err;
      } finally {
        setSubmitting(false);
      }
    },
    [submitting, gameState, currentRound]
  );

  const requestHint = useCallback(async () => {
    if (!gameState || !currentRound || submitting) return;

    try {
      const result = await gameApi.useHint(gameState.id);
      if (result.success && result.eliminatedDigits) {
        setEliminatedDigits(result.eliminatedDigits);
        // Deduct points locally in state
        setGameState((prev) => ({
          ...prev,
          score: result.currentScore,
          currentRound: {
            ...prev.currentRound,
            hintUsed: true,
            eliminatedDigits: result.eliminatedDigits,
          },
        }));
      }
      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  }, [gameState, currentRound, submitting]);

  return {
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
    clearError: () => setError(null),
    clearLastResult: () => setLastResult(null),
  };
};
