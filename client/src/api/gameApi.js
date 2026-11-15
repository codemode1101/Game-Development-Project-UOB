import api from './http';

export const gameApi = {
  startGame: () => api.post('/game/start'),
  getCurrentRound: () => api.get('/game/round'),
  submitAnswer: (digit, gameId) => api.post('/game/answer', { digit, gameId }),
  useHint: (gameId) => api.post('/game/hint', { gameId }),
};
