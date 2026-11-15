const Game = require('../models/Game');
const heartService = require('./heart.service');
const bus = require('../events/bus');

// Level durations in seconds
const LEVEL_CONFIG = {
  1: { duration: 30, bonusMultiplier: 10 },
  2: { duration: 20, bonusMultiplier: 15 },
  3: { duration: 10, bonusMultiplier: 25 },
};

class GameService {
  /**
   * Determine level based on round number (1-3: Lv1, 4-7: Lv2, 8-10: Lv3)
   */
  getLevelForRound(roundNumber) {
    if (roundNumber <= 3) return 1;
    if (roundNumber <= 7) return 2;
    return 3;
  }

  /**
   * Starts a new game session.
   */
  async createGame(userId, username) {
    // Abandon any existing active game for this user to maintain single active state
    await Game.updateMany(
      { userId, status: 'active' },
      { $set: { status: 'abandoned', completedAt: new Date() } }
    );

    const level = 1;
    const timeAllowed = LEVEL_CONFIG[level].duration;

    // Fetch initial puzzle from Heart API via adapter
    const puzzle = await heartService.fetchPuzzle();

    const startedAt = new Date();
    // 2.5s network latency buffer for fair timer expiration on server
    const expiresAt = new Date(startedAt.getTime() + (timeAllowed + 2.5) * 1000);

    const firstRound = {
      roundNumber: 1,
      imageUrl: puzzle.imageUrl,
      solution: puzzle.solution,
      carrots: puzzle.carrots,
      timeAllowed,
      startedAt,
      expiresAt,
      answered: false,
    };

    const game = await Game.create({
      userId,
      username,
      level,
      status: 'active',
      currentRoundNumber: 1,
      maxRounds: 10,
      score: 0,
      lives: 3,
      streak: 0,
      maxStreak: 0,
      correctAnswers: 0,
      rounds: [firstRound],
      startedAt,
    });

    bus.emit('round:started', {
      gameId: game._id,
      roundNumber: 1,
      timeAllowed,
      userId,
    });

    return game.toClientJSON();
  }

  /**
   * Retrieves current active game state and sanitized round.
   */
  async getActiveGame(userId) {
    const game = await Game.findOne({ userId, status: 'active' });
    if (!game) return null;

    // Check if the current round has expired without answer
    const currentRound = game.rounds.find((r) => r.roundNumber === game.currentRoundNumber);
    if (currentRound && !currentRound.answered) {
      const now = new Date();
      if (now > currentRound.expiresAt) {
        // Automatically process timeout
        return await this.processRoundTimeout(game, currentRound);
      }
    }

    return game.toClientJSON();
  }

  /**
   * Handles timeout when timer elapses
   */
  async processRoundTimeout(game, currentRound) {
    currentRound.answered = true;
    currentRound.isCorrect = false;
    currentRound.timeTaken = currentRound.timeAllowed;
    currentRound.pointsAwarded = 0;

    game.lives = Math.max(0, game.lives - 1);
    game.streak = 0;

    bus.emit('answer:checked', {
      gameId: game._id,
      userId: game.userId,
      roundNumber: currentRound.roundNumber,
      isCorrect: false,
      pointsAwarded: 0,
      streak: 0,
      lives: game.lives,
      timeout: true,
    });

    return await this.advanceOrCompleteGame(game, currentRound);
  }

  /**
   * Evaluates user's answer submission.
   */
  async checkAnswer(gameId, userId, digit) {
    const game = await Game.findOne({ _id: gameId, userId, status: 'active' });
    if (!game) {
      throw new Error('Active game not found');
    }

    const currentRound = game.rounds.find((r) => r.roundNumber === game.currentRoundNumber);
    if (!currentRound) {
      throw new Error('Current round not found');
    }

    if (currentRound.answered) {
      throw new Error('This round has already been answered');
    }

    const submittedAt = new Date();
    const timeTaken = Math.max(0.5, ((submittedAt - currentRound.startedAt) / 1000));
    const isExpired = submittedAt > currentRound.expiresAt;

    const parsedDigit = parseInt(digit, 10);
    const isSolutionMatch = parsedDigit === currentRound.solution;
    const isCorrect = !isExpired && isSolutionMatch;

    let pointsAwarded = 0;

    if (isCorrect) {
      game.streak += 1;
      if (game.streak > game.maxStreak) {
        game.maxStreak = game.streak;
      }
      game.correctAnswers += 1;

      // Score calculation:
      // Base: 100
      // Time bonus: remaining seconds * level bonus
      const remainingSeconds = Math.max(0, currentRound.timeAllowed - timeTaken);
      const levelMultiplier = LEVEL_CONFIG[game.level].bonusMultiplier;
      const timeBonus = Math.round(remainingSeconds * levelMultiplier);

      // Streak multiplier: 2x at streak >= 3, 3x at streak >= 6
      let streakMultiplier = 1;
      if (game.streak >= 6) {
        streakMultiplier = 3;
      } else if (game.streak >= 3) {
        streakMultiplier = 2;
      }

      pointsAwarded = (100 + timeBonus) * streakMultiplier;
      game.score += pointsAwarded;
    } else {
      game.lives = Math.max(0, game.lives - 1);
      game.streak = 0;
    }

    currentRound.answered = true;
    currentRound.userAnswer = parsedDigit;
    currentRound.isCorrect = isCorrect;
    currentRound.timeTaken = parseFloat(timeTaken.toFixed(1));
    currentRound.pointsAwarded = pointsAwarded;

    bus.emit('answer:checked', {
      gameId: game._id,
      userId: game.userId,
      roundNumber: currentRound.roundNumber,
      isCorrect,
      pointsAwarded,
      streak: game.streak,
      lives: game.lives,
    });

    const revealedSolution = currentRound.solution;
    const clientState = await this.advanceOrCompleteGame(game, currentRound);

    return {
      isCorrect,
      solution: revealedSolution,
      pointsAwarded,
      timeTaken: currentRound.timeTaken,
      streak: game.streak,
      lives: game.lives,
      score: game.score,
      status: game.status,
      game: clientState,
    };
  }

  /**
   * Helper to progress to next round or finish game if out of lives / final round
   */
  async advanceOrCompleteGame(game, currentRound) {
    const isGameOver = game.lives <= 0 || game.currentRoundNumber >= game.maxRounds;

    if (isGameOver) {
      game.status = 'completed';
      game.completedAt = new Date();
      await game.save();

      const accuracy = game.rounds.length > 0 
        ? (game.correctAnswers / game.rounds.length) * 100 
        : 0;

      bus.emit('game:completed', {
        gameId: game._id,
        userId: game.userId,
        username: game.username,
        score: game.score,
        level: game.level,
        accuracy,
        roundsCompleted: game.rounds.filter(r => r.answered).length,
        maxStreak: game.maxStreak,
        status: game.status,
      });

      return game.toClientJSON();
    }

    // Advance to next round
    game.currentRoundNumber += 1;
    game.level = this.getLevelForRound(game.currentRoundNumber);
    const nextTimeAllowed = LEVEL_CONFIG[game.level].duration;

    // Fetch next puzzle from Heart API
    const puzzle = await heartService.fetchPuzzle();
    const nextStartedAt = new Date();
    const nextExpiresAt = new Date(nextStartedAt.getTime() + (nextTimeAllowed + 2.5) * 1000);

    game.rounds.push({
      roundNumber: game.currentRoundNumber,
      imageUrl: puzzle.imageUrl,
      solution: puzzle.solution,
      carrots: puzzle.carrots,
      timeAllowed: nextTimeAllowed,
      startedAt: nextStartedAt,
      expiresAt: nextExpiresAt,
      answered: false,
    });

    await game.save();

    bus.emit('round:started', {
      gameId: game._id,
      roundNumber: game.currentRoundNumber,
      timeAllowed: nextTimeAllowed,
      userId: game.userId,
    });

    return game.toClientJSON();
  }

  /**
   * Hint Power-Up:
   * Costs 50 points. Eliminates 3 incorrect digit choices from 0-9.
   */
  async requestHint(gameId, userId) {
    const game = await Game.findOne({ _id: gameId, userId, status: 'active' });
    if (!game) throw new Error('Active game not found');

    const currentRound = game.rounds.find((r) => r.roundNumber === game.currentRoundNumber);
    if (!currentRound || currentRound.answered) {
      throw new Error('Current round not eligible for hint');
    }

    if (currentRound.hintUsed) {
      return {
        alreadyUsed: true,
        eliminatedDigits: currentRound.eliminatedDigits,
        score: game.score,
      };
    }

    const HINT_COST = 50;
    if (game.score < HINT_COST) {
      throw new Error(`Hint requires ${HINT_COST} points (you have ${game.score})`);
    }

    game.score -= HINT_COST;
    currentRound.hintUsed = true;

    // Pick 3 incorrect digits to eliminate
    const wrongDigits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => d !== currentRound.solution);
    // Shuffle and pick 3
    const shuffled = wrongDigits.sort(() => 0.5 - Math.random());
    const eliminated = shuffled.slice(0, 3);
    currentRound.eliminatedDigits = eliminated;

    await game.save();

    return {
      hintUsed: true,
      eliminatedDigits: eliminated,
      deductedPoints: HINT_COST,
      currentScore: game.score,
    };
  }
}

module.exports = new GameService();
