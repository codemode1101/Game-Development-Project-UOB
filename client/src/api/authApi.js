import api from './http';

export const authApi = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  guestLogin: () => api.post('/auth/guest'),
  logout: () => api.post('/auth/logout'),
  getCurrentUser: () => api.get('/auth/me'),
  updateAvatar: (avatar) => api.patch('/users/me/avatar', { avatar }),
};
