import http from './http';

// Note: http.js response interceptor already unwraps `response.data`,
// so `http.get/post/patch/delete` resolves directly to the JSON payload.
export const adminApi = {
  getStats: async () => {
    return http.get('/admin/stats');
  },
  getUsers: async (page = 1, limit = 20) => {
    return http.get(`/admin/users?page=${page}&limit=${limit}`);
  },
  updateUserRole: async (userId, role) => {
    return http.patch(`/admin/users/${userId}/role`, { role });
  },
  clearCache: async () => {
    return http.post('/admin/cache/clear');
  },
  getActiveMusic: async () => {
    return http.get('/music/active');
  },
  listMusic: async () => {
    return http.get('/admin/music');
  },
  uploadMusic: async (title, dataUrl, activate = true) => {
    return http.post('/admin/music', { title, dataUrl, activate });
  },
  activateMusic: async (id) => {
    return http.patch(`/admin/music/${id}/activate`);
  },
  deleteMusic: async (id) => {
    return http.delete(`/admin/music/${id}`);
  },
};
