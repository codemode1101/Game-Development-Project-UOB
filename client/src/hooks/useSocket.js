import { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';

export const useSocket = (userId) => {
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [liveLeaderboard, setLiveLeaderboard] = useState(null);
  const [activityFeed, setActivityFeed] = useState([]);

  useEffect(() => {
    const socketServerUrl = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

    const socket = io(socketServerUrl, {
      withCredentials: true,
      transports: ['websocket', 'polling'],
      reconnectionAttempts: 5,
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setIsConnected(true);
      socket.emit('join:leaderboard');
      if (userId) {
        socket.emit('join:user', userId);
      }
    });

    socket.on('disconnect', () => {
      setIsConnected(false);
    });

    // Listen for real-time leaderboard broadcast updates
    socket.on('leaderboard:update', (updatedScores) => {
      setLiveLeaderboard(updatedScores);
    });

    // Listen for real-time live activity notifications
    socket.on('activity:feed', (activity) => {
      setActivityFeed((prev) => [activity, ...prev].slice(0, 10));
    });

    return () => {
      socket.disconnect();
    };
  }, [userId]);

  return {
    socket: socketRef.current,
    isConnected,
    liveLeaderboard,
    activityFeed,
  };
};
