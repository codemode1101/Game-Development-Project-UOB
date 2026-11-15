const gameService = require('../services/game.service');

// POST /api/game/start
const startGame = async (req, res, next) => {
  try {
    const game = await gameService.createGame(req.user.id, req.user.username);
    res.status(201).json({
      success: true,
      message: 'New game started',
      game,
    });
  } catch (err) {
    next(err);
  }
};

// GET /api/game/round
const getCurrentRound = async (req, res, next) => {
  try {
    const gameState = await gameService.getActiveGame(req.user.id);
    if (!gameState) {
      return res.status(404).json({
        success: false,
        message: 'No active game in progress. Start a new game first.',
      });
    }

    res.json({
      success: true,
      game: gameState,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/game/answer
const answerRound = async (req, res, next) => {
  try {
    const { digit, gameId } = req.body;

    if (digit === undefined || digit === null) {
      return res.status(400).json({
        success: false,
        message: 'Digit answer is required (0-9)',
      });
    }

    const parsed = parseInt(digit, 10);
    if (isNaN(parsed) || parsed < 0 || parsed > 9) {
      return res.status(400).json({
        success: false,
        message: 'Invalid digit. Must be a single number between 0 and 9',
      });
    }

    // If gameId is not provided in body, fetch active game
    let activeGameId = gameId;
    if (!activeGameId) {
      const active = await gameService.getActiveGame(req.user.id);
      if (!active) {
        return res.status(404).json({
          success: false,
          message: 'No active game found to answer',
        });
      }
      activeGameId = active.id;
    }

    const result = await gameService.checkAnswer(activeGameId, req.user.id, parsed);

    res.json({
      success: true,
      ...result,
    });
  } catch (err) {
    next(err);
  }
};

// POST /api/game/hint
const useHint = async (req, res, next) => {
  try {
    const { gameId } = req.body;
    let activeGameId = gameId;

    if (!activeGameId) {
      const active = await gameService.getActiveGame(req.user.id);
      if (!active) {
        return res.status(404).json({
          success: false,
          message: 'No active game found',
        });
      }
      activeGameId = active.id;
    }

    const hintResult = await gameService.requestHint(activeGameId, req.user.id);
    res.json({
      success: true,
      ...hintResult,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  startGame,
  getCurrentRound,
  answerRound,
  useHint,
};
