import React, { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { adminApi } from './api/adminApi';
import { audioManager } from './utils/audio';
import { Navbar } from './components/Navbar';
import { ProtectedRoute } from './components/ProtectedRoute';
import { AdminRoute } from './components/AdminRoute';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { Play } from './pages/Play';
import { Leaderboard } from './pages/Leaderboard';
import { Profile } from './pages/Profile';
import { AdminDashboard } from './pages/AdminDashboard';
import { GalacticBackground } from './components/GalacticBackground';
import { NemoBackground } from './components/NemoBackground';
import { PageTransitionLoader } from './components/PageTransitionLoader';
import { CursorEffect } from './components/CursorEffect';

function App() {
  useEffect(() => {
    adminApi
      .getActiveMusic()
      .then((res) => {
        if (res?.success && res.track) {
          audioManager.setCustomTrack(res.track);
        }
      })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#010d1a] text-slate-100 relative">
      <PageTransitionLoader />
      <CursorEffect />
      <NemoBackground />
      {/* Keep GalacticBackground import but use Nemo */}
      <Navbar />
      <main className="flex-1 relative z-10">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/play"
            element={
              <ProtectedRoute disallowAdmin>
                <Play />
              </ProtectedRoute>
            }
          />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      {/* Global iOS Glass Pill Footer */}
      <footer className="relative z-10 px-4 pb-5 pt-2">
        <div className="max-w-4xl mx-auto rounded-full ios-glass-pill px-6 py-3 text-center text-xs text-sky-100/90 font-mono">
          <p>Fish Hunter &copy; 2026 &bull; Developed by <span className="text-nemo-coral font-bold">T.Venujan</span> &bull; University of Bedfordshire &bull; CIS045-3</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
