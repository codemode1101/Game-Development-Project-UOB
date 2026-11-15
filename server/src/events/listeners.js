const bus = require('./bus');
const scoreService = require('../services/score.service');
const { broadcastLeaderboard, broadcastLiveActivity, sendToUser } = require('../sockets');

const registerEventListeners = () => {
  // Listener for round start
  bus.on('round:started', ({ gameId, roundNumber, timeAllowed, userId }) => {
    console.log(`[Event: round:started] Game: ${gameId}, Round: ${roundNumber}, Timer: ${timeAllowed}s`);
    sendToUser(userId, 'round:started', { gameId, roundNumber, timeAllowed });
  });

  // Listener for answer checked
  bus.on('answer:checked', ({ gameId, userId, roundNumber, isCorrect, pointsAwarded, streak, lives }) => {
    console.log(`[Event: answer:checked] Game: ${gameId}, R${roundNumber} - Correct: ${isCorrect}, +${pointsAwarded} pts, Streak: ${streak}, Lives: ${lives}`);
    
    // Notify user-specific socket
    sendToUser(userId, 'answer:result', {
      roundNumber,
      isCorrect,
      pointsAwarded,
      streak,
      lives,
    });

    // If impressive streak achieved, broadcast to public live activity feed
    if (streak >= 3 && isCorrect) {
      broadcastLiveActivity({
        type: 'streak',
        message: `🔥 Player achieved a ${streak}x Answer Streak!`,
        timestamp: new Date(),
      });
    }
  });

  // Listener for game completion
  bus.on('game:completed', async ({ gameId, userId, username, score, level, accuracy, roundsCompleted, maxStreak, status }) => {
    console.log(`[Event: game:completed] Game: ${gameId}, Player: ${username}, Score: ${score}, Status: ${status}`);

    try {
      // 1. Record score in pantry (model) via chef (service)
      await scoreService.recordScore({
        userId,
        username,
        points: score,
        level,
        accuracy,
        roundsCompleted,
        maxStreak,
        gameId,
      });

      // 2. Fetch fresh top 10 leaderboard
      const updatedLeaderboard = await scoreService.getLeaderboard(10);

      // 3. Push real-time leaderboard update via WebSockets to all connected clients
      broadcastLeaderboard(updatedLeaderboard);

      // 4. Broadcast live completion achievement
      broadcastLiveActivity({
        type: 'game_over',
        message: `🏆 ${username} finished run with ${score} points!`,
        score,
        username,
        timestamp: new Date(),
      });
    } catch (err) {
      console.error('[Event: game:completed Error]', err.message);
    }
  });

  console.log('[Events] Game event bus listeners registered successfully');
};

module.exports = { registerEventListeners };
