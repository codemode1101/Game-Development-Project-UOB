import React, { useState, useEffect } from 'react';
import { adminApi } from '../api/adminApi';
import { useAuth } from '../hooks/useAuth';
import { audioManager } from '../utils/audio';
import {
  ShieldCheck,
  Server,
  Users,
  Gamepad2,
  Trophy,
  RefreshCw,
  Clock,
  Cpu,
  Trash2,
  CheckCircle,
  AlertCircle,
  Sparkles,
  Music,
  Upload,
  Play,
} from 'lucide-react';

export const AdminDashboard = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionMsg, setActionMsg] = useState(null);
  const [clearingCache, setClearingCache] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [tracks, setTracks] = useState([]);
  const [trackTitle, setTrackTitle] = useState('');
  const [selectedAudioFile, setSelectedAudioFile] = useState(null);
  const [uploadingMusic, setUploadingMusic] = useState(false);

  const loadData = async () => {
    try {
      setRefreshing(true);
      const [statsRes, usersRes, musicRes] = await Promise.all([
        adminApi.getStats(),
        adminApi.getUsers(1, 50),
        adminApi.listMusic(),
      ]);
      // Guard against undefined / network errors before reading .success
      if (statsRes?.success) setStats(statsRes.stats);
      if (usersRes?.success) setUsers(usersRes.users ?? []);
      if (musicRes?.success) setTracks(musicRes.tracks ?? []);
    } catch (err) {
      setActionMsg({ type: 'error', text: err?.response?.data?.message || err.message || 'Failed to fetch admin telemetry' });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleRoleToggle = async (targetUser) => {
    const newRole = targetUser.role === 'admin' ? 'user' : 'admin';
    try {
      const res = await adminApi.updateUserRole(targetUser._id, newRole);
      if (res?.success) {
        setUsers((prev) =>
          prev.map((u) => (u._id === targetUser._id ? { ...u, role: newRole } : u))
        );
        setActionMsg({
          type: 'success',
          text: `User ${targetUser.username} role updated to "${newRole.toUpperCase()}".`,
        });
        setTimeout(() => setActionMsg(null), 4000);
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: err?.response?.data?.message || err.message || 'Role change failed' });
    }
  };

  const handleClearCache = async () => {
    try {
      setClearingCache(true);
      const res = await adminApi.clearCache();
      if (res?.success) {
        setActionMsg({ type: 'success', text: 'Fish Game puzzle cache cleared successfully!' });
        setTimeout(() => setActionMsg(null), 4000);
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: err?.response?.data?.message || err.message || 'Failed to clear cache' });
    } finally {
      setClearingCache(false);
    }
  };

  const handleUploadMusic = async (e) => {
    e.preventDefault();
    if (!selectedAudioFile || !trackTitle.trim()) {
      setActionMsg({ type: 'error', text: 'Please select an audio file and enter a song title.' });
      return;
    }
    if (selectedAudioFile.size > 10 * 1024 * 1024) {
      setActionMsg({ type: 'error', text: 'Audio file must be 10MB or smaller.' });
      return;
    }
    try {
      setUploadingMusic(true);
      const dataUrl = await new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = () => reject(new Error('Failed to read audio file'));
        reader.readAsDataURL(selectedAudioFile);
      });
      const res = await adminApi.uploadMusic(trackTitle.trim(), dataUrl, true);
      if (res?.success) {
        audioManager.setCustomTrack(res.track);
        setTrackTitle('');
        setSelectedAudioFile(null);
        await loadData();
        setActionMsg({ type: 'success', text: res.message || 'Song uploaded and activated!' });
        setTimeout(() => setActionMsg(null), 4000);
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: err?.response?.data?.message || err.message || 'Failed to upload song' });
    } finally {
      setUploadingMusic(false);
    }
  };

  const handleActivateMusic = async (id) => {
    try {
      const res = await adminApi.activateMusic(id);
      if (res?.success) {
        audioManager.setCustomTrack(res.track || null);
        await loadData();
        setActionMsg({ type: 'success', text: res.message || 'Active BGM updated!' });
        setTimeout(() => setActionMsg(null), 4000);
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: err?.response?.data?.message || err.message || 'Failed to switch song' });
    }
  };

  const handleDeleteMusic = async (id) => {
    try {
      const res = await adminApi.deleteMusic(id);
      if (res?.success) {
        await loadData();
        setActionMsg({ type: 'success', text: res.message || 'Song deleted.' });
        setTimeout(() => setActionMsg(null), 4000);
      }
    } catch (err) {
      setActionMsg({ type: 'error', text: err?.response?.data?.message || err.message || 'Failed to delete song' });
    }
  };

  const formatUptime = (seconds) => {
    if (!seconds) return '0s';
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h}h ${m}m ${s}s`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-fadeIn">
      {/* Admin Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-cyan-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xl shadow-cyan-950/30">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-600 via-teal-500 to-sky-400 flex items-center justify-center text-white shadow-lg shadow-cyan-500/20">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Admin Command Center
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 text-xs font-mono font-bold tracking-wider">
                RBAC PRIVILEGED
              </span>
            </div>
            <p className="text-slate-400 text-sm mt-1">
              Active Admin: <span className="text-cyan-300 font-semibold">{user?.username}</span> &bull; Security Level: High Clearance &bull; CIS045-3 Architecture Monitor
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          <button
            onClick={loadData}
            disabled={refreshing}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 text-sm font-medium border border-slate-700 transition-all hover:scale-105 active:scale-95"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-cyan-400' : ''}`} />
            <span>Refresh</span>
          </button>
          <button
            onClick={handleClearCache}
            disabled={clearingCache}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-rose-600 to-red-500 hover:from-rose-500 hover:to-red-400 text-white text-sm font-semibold shadow-md shadow-rose-600/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            <Trash2 className="w-4 h-4" />
            <span>{clearingCache ? 'Flushing...' : 'Flush Cache'}</span>
          </button>
        </div>
      </div>

      {/* Action Notification Banner */}
      {actionMsg && (
        <div
          className={`p-4 rounded-xl border flex items-center space-x-3 transition-all animate-fadeIn ${
            actionMsg.type === 'success'
              ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
              : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
          }`}
        >
          {actionMsg.type === 'success' ? (
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 flex-shrink-0" />
          )}
          <span className="text-sm font-medium">{actionMsg.text}</span>
        </div>
      )}

      {/* Telemetry Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {/* Metric 1: Total Users */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono uppercase">Total Users</span>
            <Users className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">{stats?.totalUsers ?? '—'}</p>
          <p className="text-xs text-slate-500">{stats?.totalAdmins ?? 0} Admin(s)</p>
        </div>

        {/* Metric 2: Active Matches */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono uppercase">Active Matches</span>
            <Gamepad2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-emerald-400 font-mono">
            {stats?.activeGames ?? '—'}
          </p>
          <p className="text-xs text-slate-500">Live in memory</p>
        </div>

        {/* Metric 3: Total Games */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono uppercase">Completed</span>
            <Trophy className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-2xl font-bold text-amber-300 font-mono">
            {stats?.completedGames ?? '—'}
          </p>
          <p className="text-xs text-slate-500">{stats?.totalGames ?? 0} total sessions</p>
        </div>

        {/* Metric 4: Avg Score */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono uppercase">Avg Score</span>
            <Sparkles className="w-4 h-4 text-sky-400" />
          </div>
          <p className="text-2xl font-bold text-sky-300 font-mono">{stats?.avgScore ?? '0'}</p>
          <p className="text-xs text-slate-500">Peak: {stats?.maxScore ?? 0}</p>
        </div>

        {/* Metric 5: Server Uptime */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono uppercase">Server Uptime</span>
            <Clock className="w-4 h-4 text-violet-400" />
          </div>
          <p className="text-lg font-bold text-violet-300 font-mono">
            {formatUptime(stats?.serverUptimeSeconds)}
          </p>
          <p className="text-xs text-slate-500">Node {stats?.nodeVersion || 'v20+'}</p>
        </div>

        {/* Metric 6: Memory Usage */}
        <div className="glass-panel p-4 rounded-xl border border-slate-800 space-y-1">
          <div className="flex items-center justify-between text-slate-400">
            <span className="text-xs font-mono uppercase">Memory Heap</span>
            <Cpu className="w-4 h-4 text-fuchsia-400" />
          </div>
          <p className="text-2xl font-bold text-fuchsia-300 font-mono">
            {stats?.memoryUsageMb ? `${stats.memoryUsageMb} MB` : '—'}
          </p>
          <p className="text-xs text-slate-500">Node process heap</p>
        </div>
      </div>

      {/* Global BGM & Music Studio */}
      <div className="glass-panel ios-squircle p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/15 pb-4">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <Music className="w-5 h-5 text-nemo-coral" />
              <span>Global BGM &amp; Music Studio</span>
            </h2>
            <p className="text-xs text-sky-100/75 mt-1">
              Upload an MP3/WAV/OGG track and switch the looping background melody heard across the site.
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleActivateMusic('default')}
            className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all border ${
              !tracks.some((t) => t.isActive)
                ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'
                : 'bg-white/10 hover:bg-white/20 text-white border-white/20'
            }`}
          >
            {!tracks.some((t) => t.isActive) ? 'Active: Built-in Ocean Melody' : 'Use Built-in Ocean Melody'}
          </button>
        </div>

        {/* Upload Form */}
        <form onSubmit={handleUploadMusic} className="grid grid-cols-1 md:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-xs font-mono text-sky-200 mb-1">Song Title</label>
            <input
              type="text"
              value={trackTitle}
              onChange={(e) => setTrackTitle(e.target.value)}
              placeholder="e.g. Coral Reef Chill Mix"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-white/20 text-white text-sm focus:outline-none focus:border-cyan-400"
            />
          </div>
          <div>
            <label className="block text-xs font-mono text-sky-200 mb-1">Audio File (MP3 / WAV / OGG, max 10MB)</label>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => {
                const f = e.target.files?.[0] || null;
                setSelectedAudioFile(f);
                if (f && !trackTitle) {
                  setTrackTitle(f.name.replace(/\.[^/.]+$/, ''));
                }
              }}
              className="w-full text-xs text-sky-100 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-cyan-500/25 file:text-cyan-200 hover:file:bg-cyan-500/35 cursor-pointer"
            />
          </div>
          <button
            type="submit"
            disabled={uploadingMusic}
            className="flex items-center justify-center space-x-2 px-5 py-2.5 rounded-xl font-bold text-sm text-white transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50"
            style={{ background: 'linear-gradient(135deg, #ff6b35, #ff8c42)' }}
          >
            <Upload className="w-4 h-4" />
            <span>{uploadingMusic ? 'Uploading...' : 'Upload & Play Song'}</span>
          </button>
        </form>

        {/* Uploaded Songs List */}
        {tracks.length > 0 && (
          <div className="space-y-2 pt-2">
            {tracks.map((t) => (
              <div
                key={t._id}
                className="flex items-center justify-between px-4 py-3 rounded-2xl bg-slate-900/45 border border-white/15"
              >
                <div className="flex items-center space-x-3 min-w-0">
                  <Music className={`w-4 h-4 flex-shrink-0 ${t.isActive ? 'text-emerald-400 animate-bounce' : 'text-sky-300'}`} />
                  <span className="text-sm font-semibold text-white truncate">{t.title}</span>
                  {t.isActive && (
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                      PLAYING
                    </span>
                  )}
                </div>
                <div className="flex items-center space-x-2 flex-shrink-0">
                  {!t.isActive && (
                    <button
                      type="button"
                      onClick={() => handleActivateMusic(t._id)}
                      className="flex items-center space-x-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-cyan-500/20 hover:bg-cyan-500/35 text-cyan-200 border border-cyan-400/40 transition-all"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>Play</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleDeleteMusic(t._id)}
                    className="p-1.5 rounded-lg text-rose-300 hover:bg-rose-500/20 border border-transparent hover:border-rose-400/40 transition-all"
                    title="Delete track"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Directory & RBAC Management Table */}
      <div className="glass-panel rounded-2xl border border-slate-800 overflow-hidden shadow-lg">
        <div className="p-6 border-b border-slate-800/80 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center space-x-2">
              <Users className="w-5 h-5 text-cyan-400" />
              <span>User Security &amp; Role Management</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Audit registered operatives and modify RBAC permissions in real time.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-500">
            Showing {users.length} users
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/60 text-slate-400 font-mono text-xs uppercase border-b border-slate-800">
              <tr>
                <th className="px-6 py-3.5">Operative</th>
                <th className="px-6 py-3.5">Email</th>
                <th className="px-6 py-3.5">Role</th>
                <th className="px-6 py-3.5">Best Score</th>
                <th className="px-6 py-3.5">Games Played</th>
                <th className="px-6 py-3.5 text-right">RBAC Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {users.map((u) => {
                const isAdmin = u.role === 'admin';
                return (
                  <tr key={u._id} className="hover:bg-slate-800/40 transition-colors">
                    <td className="px-6 py-4 font-medium text-white flex items-center space-x-2">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 overflow-hidden flex items-center justify-center font-bold text-cyan-400 border border-slate-700">
                        {u.avatar ? (
                          <img src={u.avatar} alt={u.username} className="w-full h-full object-cover" />
                        ) : (
                          u.username[0]?.toUpperCase()
                        )}
                      </div>
                      <div>
                        <span>{u.username}</span>
                        {u.isGuest && (
                          <span className="ml-2 text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                            GUEST
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-400 font-mono text-xs">{u.email}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-mono font-bold ${
                          isAdmin
                            ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                            : 'bg-slate-800 text-slate-400 border border-slate-700'
                        }`}
                      >
                        {isAdmin ? 'ADMIN' : 'USER'}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-mono font-bold text-amber-300">
                      {u.bestScore || 0}
                    </td>
                    <td className="px-6 py-4 font-mono text-slate-300">{u.gamesPlayed || 0}</td>
                    <td className="px-6 py-4 text-right">
                      {u._id === user?.id ? (
                        <span className="text-xs text-slate-500 italic">Current Session</span>
                      ) : (
                        <button
                          onClick={() => handleRoleToggle(u)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-mono transition-all hover:scale-105 active:scale-95 ${
                            isAdmin
                              ? 'bg-rose-950/60 hover:bg-rose-900/80 text-rose-300 border border-rose-800'
                              : 'bg-cyan-950/60 hover:bg-cyan-900/80 text-cyan-300 border border-cyan-800'
                          }`}
                        >
                          {isAdmin ? 'Demote to User' : 'Promote to Admin'}
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
