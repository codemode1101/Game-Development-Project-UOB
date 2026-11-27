import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { authApi } from '../api/authApi';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState(null);

  // Check if current user is logged in via cookie on initial app mount
  const checkAuth = useCallback(async () => {
    try {
      setLoading(true);
      const res = await authApi.getCurrentUser();
      if (res.success && res.user) {
        setUser(res.user);
      } else {
        setUser(null);
      }
    } catch (err) {
      // Not logged in or expired cookie
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    checkAuth();
  }, [checkAuth]);

  const login = async (credentials) => {
    setAuthError(null);
    try {
      const res = await authApi.login(credentials);
      setUser(res.user);
      return res;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  const register = async (userData) => {
    setAuthError(null);
    try {
      const res = await authApi.register(userData);
      setUser(res.user);
      return res;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  const loginAsGuest = async () => {
    setAuthError(null);
    try {
      const res = await authApi.guestLogin();
      setUser(res.user);
      return res;
    } catch (err) {
      setAuthError(err.message);
      throw err;
    }
  };

  const logout = async () => {
    try {
      await authApi.logout();
    } catch (err) {
      console.warn('Logout server request failed:', err.message);
    } finally {
      setUser(null);
    }
  };

  const refreshUser = async () => {
    try {
      const res = await authApi.getCurrentUser();
      if (res.success && res.user) {
        setUser(res.user);
      }
    } catch (err) {
      console.warn('Refresh user error:', err.message);
    }
  };

  const updateAvatar = async (avatarData) => {
    try {
      const res = await authApi.updateAvatar(avatarData);
      if (res?.success && res?.user) {
        setUser(res.user);
      }
      return res;
    } catch (err) {
      console.error('Update avatar error:', err.message);
      throw err;
    }
  };

  const value = {
    user,
    loading,
    authError,
    isAuthenticated: !!user,
    isGuest: !!user?.isGuest,
    login,
    register,
    loginAsGuest,
    logout,
    refreshUser,
    updateAvatar,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
