import React, { useEffect, useState } from 'react';
import { leaderboardApi } from '../api/leaderboardApi';
import { useSocket } from '../hooks/useSocket';
import { useAuth } from '../hooks/useAuth';
import { Trophy, Flame, Zap, Radio, RefreshCw, Medal, Calendar, Award, Loader2, Waves, Fish, Crown } from 'lucide-react';

export const Leaderboard = () => {
  const { user } = useAuth();
  const { isConnected, liveLeaderboard, activityFeed } = useSocket(user?.id);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch initial leaderboard
  const fetchScores = async () => {
    try {
      setLoading(true);
      setError(null);
      const res = await leaderboardApi.getTopLeaderboard(10);
      if (res.success && res.leaderboard) {
        setLeaderboard(res.leaderboard);
      }
    } catch (err) {
      setError(err.message || 'Failed to fetch leaderboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchScores();
  }, []);

  // Update when real-time socket event arrives
  useEffect(() => {
    if (liveLeaderboard && Array.isArray(liveLeaderboard)) {
      setLeaderboard(liveLeaderboard);
    }
  }, [liveLeaderboard]);

  const getRankBadge = (rank) => {
    switch (rank) {
      case 1:
        return (
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-yellow-300 border border-yellow-200 text-slate-950 flex items-center justify-center font-bold text-sm shadow-md shadow-amber-500/40 animate-pulse">
            <Crown className="w-4 h-4 fill-current text-slate-950" />
          </div>
        );
      case 2:
        return (
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-slate-300 to-slate-100 border border-white text-slate-950 flex items-center justify-center font-bold text-sm shadow-md shadow-slate-300/30">
            <Medal className="w-4 h-4 text-slate-950 fill-current" />
          </div>
        );
      case 3:
        return (
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-700 to-amber-500 border border-amber-400 text-amber-100 flex items-center justify-center font-bold text-sm shadow-md shadow-amber-700/30">
            <Award className="w-4 h-4 text-amber-100 fill-current" />
          </div>
        );
      default:
        return (
          <div className="w-8 h-8 rounded-full bg-slate-900 border border-slate-800 text-slate-400 flex items-center justify-center font-mono text-xs font-semibold">
            #{rank}
          </div>
        );
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-semibold mb-2">
            <Trophy className="w-3.5 h-3.5 text-amber-400" />
            Oceanic Hall of Fame
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-white">
            Global Deep Sea Leaderboard
          </h1>
          <p className="text-xs sm:text-sm text-slate-400">
            Real-time rankings powered by Socket.io event-driven broadcasts
          </p>
        </div>

        {/* Live WebSocket Status Pill */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 text-xs">
            <Radio
              className={`w-3.5 h-3.5 ${
                isConnected ? 'text-emerald-400 animate-pulse' : 'text-slate-500'
              }`}
            />
            <span className={isConnected ? 'text-emerald-400 font-semibold' : 'text-slate-500'}>
              {isConnected ? 'LIVE WEBSOCKET SYNC' : 'OFFLINE SYNC'}
            </span>
          </div>

          <button
            onClick={fetchScores}
            title="Refresh Leaderboard"
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-all"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Real-time Activity Feed / Ticker */}
      {activityFeed.length > 0 && (
        <div className="glass-panel p-3 rounded-xl border border-cyan-500/20 text-xs flex items-center gap-3 overflow-hidden">
          <span className="shrink-0 font-bold uppercase tracking-wider text-cyan-400 flex items-center gap-1 font-mono">
            <Zap className="w-3 h-3" /> Ocean Feed:
          </span>
          <div className="truncate text-slate-300 font-medium">
            {activityFeed[0].message}
          </div>
        </div>
      )}

      {/* Main Leaderboard Table */}
      <div className="glass-panel-glow rounded-2xl overflow-hidden border border-slate-800">
        {loading ? (
          <div className="p-12 flex flex-col items-center justify-center space-y-3 text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
            <p className="text-sm font-mono">FETCHING LIVE SCORES...</p>
          </div>
        ) : error ? (
          <div className="p-8 text-center text-rose-400 space-y-2">
            <p className="font-semibold">{error}</p>
            <button
              onClick={fetchScores}
              className="text-xs text-cyan-300 underline"
            >
              Retry
            </button>
          </div>
        ) : leaderboard.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <Medal className="w-12 h-12 stroke-1 mx-auto text-slate-600" />
            <p className="text-base font-semibold text-slate-300">
              No expeditions recorded yet!
            </p>
            <p className="text-xs text-slate-500">
              Be the first diver to conquer the Fish Game Matrix.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-900/80 text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                <tr>
                  <th className="py-3.5 px-4 sm:px-6">Rank</th>
                  <th className="py-3.5 px-4">Operative</th>
                  <th className="py-3.5 px-4 text-right">Score</th>
                  <th className="py-3.5 px-4 text-center">Max Streak</th>
                  <th className="py-3.5 px-4 text-center">Accuracy</th>
                  <th className="py-3.5 px-4 text-right hidden sm:table-cell">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 font-medium">
                {leaderboard.map((entry) => {
                  const isCurrentUser = user && entry.userId === user.id;
                  return (
                    <tr
                      key={`${entry.userId}-${entry.rank}`}
                      className={`transition-colors ${
                        isCurrentUser
                          ? 'bg-cyan-950/30 hover:bg-cyan-950/40 font-semibold'
                          : 'hover:bg-slate-800/40'
                      }`}
                    >
                      <td className="py-4 px-4 sm:px-6">
                        <div className="flex items-center gap-2">
                          {getRankBadge(entry.rank)}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-lg bg-slate-800 overflow-hidden flex items-center justify-center border border-slate-700 shrink-0">
                            {entry.avatar ? (
                              <img src={entry.avatar} alt={entry.username} className="w-full h-full object-cover" />
                            ) : (
                              <span className="text-xs font-bold text-cyan-400">{entry.username?.[0]?.toUpperCase()}</span>
                            )}
                          </div>
                          <span className="text-white font-bold tracking-tight">
                            {entry.username}
                          </span>
                          {isCurrentUser && (
                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                              YOU
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="font-mono text-base font-black text-cyan-400">
                          {entry.points?.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-950/30 text-amber-300 font-mono text-xs">
                          <Flame className="w-3 h-3 fill-current text-amber-400" />
                          <span>{entry.maxStreak || 0}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-center font-mono text-xs text-slate-300">
                        {entry.accuracy}%
                      </td>
                      <td className="py-4 px-4 text-right text-xs text-slate-400 font-mono hidden sm:table-cell">
                        {entry.playedAt
                          ? new Date(entry.playedAt).toLocaleDateString()
                          : 'Recent'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
