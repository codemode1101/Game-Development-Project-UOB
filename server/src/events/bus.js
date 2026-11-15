const EventEmitter = require('events');

/**
 * EventBus acts as the centralized event orchestrator in the server,
 * enabling loose coupling and high cohesion between services, controllers,
 * and the WebSocket broadcast layer.
 * 
 * Events emitted:
 * - 'round:started'    -> payload: { gameId, roundNumber, timeAllowed }
 * - 'answer:checked'   -> payload: { gameId, userId, roundNumber, isCorrect, pointsAwarded, streak, lives }
 * - 'score:updated'    -> payload: { userId, username, points, level, accuracy }
 * - 'game:completed'   -> payload: { gameId, userId, username, score, maxStreak, status }
 * - 'leaderboard:sync' -> payload: { topScores }
 */
class GameEventBus extends EventEmitter {
  constructor() {
    super();
    // Allow higher listener count for multiple real-time subscribers
    this.setMaxListeners(50);
  }
}

const bus = new GameEventBus();

module.exports = bus;
