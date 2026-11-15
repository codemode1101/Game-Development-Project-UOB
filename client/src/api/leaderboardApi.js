import api from './http';

export const leaderboardApi = {
  getTopLeaderboard: (limit = 10) => api.get(`/leaderboard?limit=${limit}`),
  getMyHistory: () => api.get('/users/me/history'),
  getMyProfile: () => api.get('/users/me/profile'),
};
