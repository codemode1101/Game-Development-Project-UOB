import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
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

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-[#010d1a] text-slate-100 relative">
      <PageTransitionLoader />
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

      {/* Global Footer */}
      <footer className="border-t border-sky-400/20 py-6 text-center text-xs text-sky-100/80 font-mono relative z-10 bg-[#001836]/60 backdrop-blur-md">
        <p>Fish Hunter &copy; 2026 &bull; Developed by <span className="text-nemo-coral font-bold">T.Venujan</span> &bull; University of Bedfordshire &bull; CIS045-3 Distributed Service Architectures</p>
      </footer>
    </div>
  );
}

export default App;
