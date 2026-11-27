import React, { useEffect, useState } from 'react';
import { leaderboardApi } from '../api/leaderboardApi';
import { useAuth } from '../hooks/useAuth';
import { User, Award, Flame, Zap, History, Calendar, CheckCircle2, Loader2, Fish, Compass, Camera } from 'lucide-react';
import { AvatarUpload } from '../components/AvatarUpload';

export const Profile = () => {
  const { user } = useAuth();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        setLoading(true);
        const res = await leaderboardApi.getMyHistory();
        if (res.success && res.history) {
          setHistory(res.history);
        }
      } catch (err) {
        setError(err.message || 'Failed to fetch personal history');
      } finally {
        setLoading(false);
      }
    };

    fetchHistory();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      {/* Profile Header Card */}
      <div className="glass-panel-glow p-6 sm:p-8 rounded-2xl border border-cyan-500/30 flex flex-col sm:flex-row items-center sm:items-start gap-6">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-sky-400 p-0.5 shadow-xl shadow-cyan-600/30 shrink-0 overflow-hidden flex items-center justify-center">
          {user?.avatar ? (
            <img
              src={user.avatar}
              alt={user.username}
              className="w-full h-full object-cover rounded-[14px]"
            />
          ) : (
            <Fish className="w-10 h-10 text-white" />
          )}
        </div>

        <div className="space-y-2 text-center sm:text-left flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
              {user?.username}
            </h1>
            <span
              className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${
                user?.isGuest
                  ? 'bg-amber-500/10 text-amber-300 border-amber-500/30'
                  : 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30'
              }`}
            >
              {user?.isGuest ? 'Guest Session' : 'Registered Hunter'}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-slate-400">
            {user?.email}
          </p>

          <p className="text-xs text-slate-500 flex items-center justify-center sm:justify-start gap-1 font-mono">
            <Compass className="w-3.5 h-3.5 text-cyan-400" />
            Active diver in Fish Hunter Matrix
          </p>
        </div>
      </div>

      {/* Operative Avatar Customization & Presets */}
      <AvatarUpload />

      {/* Career Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-xl space-y-1">
          <span className="text-[11px] font-semibold uppercase text-slate-400 flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            Personal Best
          </span>
          <div className="text-2xl sm:text-3xl font-black text-amber-400 font-mono">
            {(user?.bestScore || 0).toLocaleString()}
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-1">
          <span className="text-[11px] font-semibold uppercase text-slate-400 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            Total Points
          </span>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">
            {(user?.totalScore || 0).toLocaleString()}
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-1">
          <span className="text-[11px] font-semibold uppercase text-slate-400 flex items-center gap-1.5">
            <History className="w-3.5 h-3.5 text-teal-400" />
            Games Played
          </span>
          <div className="text-2xl sm:text-3xl font-black text-white font-mono">
            {user?.gamesPlayed || 0}
          </div>
        </div>

        <div className="glass-panel p-4 rounded-xl space-y-1">
          <span className="text-[11px] font-semibold uppercase text-slate-400 flex items-center gap-1.5">
            <Flame className="w-3.5 h-3.5 text-orange-400" />
            Best Streak
          </span>
          <div className="text-2xl sm:text-3xl font-black text-orange-400 font-mono">
            {user?.highestStreak || 0}x
          </div>
        </div>
      </div>

      {/* Game History Table */}
      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-cyan-400" />
          <h2 className="text-xl font-bold text-white">Match History</h2>
        </div>

        <div className="glass-panel rounded-2xl overflow-hidden border border-slate-800">
          {loading ? (
            <div className="p-8 flex items-center justify-center space-y-2 text-slate-400">
              <Loader2 className="w-6 h-6 animate-spin text-cyan-500 mr-2" />
              <span>Loading past records...</span>
            </div>
          ) : history.length === 0 ? (
            <div className="p-8 text-center text-slate-400 text-sm">
              No match runs completed yet. Jump into the ocean arena!
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-900/80 text-[11px] uppercase tracking-wider text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="py-3 px-4 sm:px-6">Date</th>
                    <th className="py-3 px-4 text-right">Points</th>
                    <th className="py-3 px-4 text-center">Rounds</th>
                    <th className="py-3 px-4 text-center">Max Streak</th>
                    <th className="py-3 px-4 text-center">Accuracy</th>
                    <th className="py-3 px-4 text-center">Level</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-medium">
                  {history.map((game) => (
                    <tr key={game.id} className="hover:bg-slate-800/40">
                      <td className="py-3.5 px-4 sm:px-6 text-xs text-slate-400 font-mono">
                        {new Date(game.playedAt).toLocaleDateString()}
                      </td>
                      <td className="py-3.5 px-4 text-right font-mono font-bold text-cyan-400">
                        {game.points.toLocaleString()}
                      </td>
                      <td className="py-3.5 px-4 text-center text-xs text-slate-300">
                        {game.roundsCompleted}/10
                      </td>
                      <td className="py-3.5 px-4 text-center">
                        <span className="font-mono text-xs text-amber-400 font-bold">
                          {game.maxStreak || 0}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center text-xs font-mono text-slate-300">
                        {Math.round(game.accuracy)}%
                      </td>
                      <td className="py-3.5 px-4 text-center text-xs text-slate-400">
                        Lv.{game.level}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
