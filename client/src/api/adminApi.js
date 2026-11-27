import http from './http';

export const adminApi = {
  getStats: async () => {
    const res = await http.get('/admin/stats');
    return res.data;
  },
  getUsers: async (page = 1, limit = 20) => {
    const res = await http.get(`/admin/users?page=${page}&limit=${limit}`);
    return res.data;
  },
  updateUserRole: async (userId, role) => {
    const res = await http.patch(`/admin/users/${userId}/role`, { role });
    return res.data;
  },
  clearCache: async () => {
    const res = await http.post('/admin/cache/clear');
    return res.data;
  },
};
