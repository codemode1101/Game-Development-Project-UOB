import React, { useState, useRef } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Camera, Upload, Check, Trash2, Sparkles, Loader2, User, Fish, Shield } from 'lucide-react';
import { audioManager } from '../utils/audio';

// High-tech Deep Sea Operative Preset Avatars (SVG Data URIs)
const CYBER_PRESET_AVATARS = [
  {
    id: 'diver',
    name: 'Deep Diver',
    accent: '#06b6d4',
    url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%23082f49' stroke='%2306b6d4' stroke-width='4'/><circle cx='50' cy='46' r='24' fill='%230e7490'/><circle cx='50' cy='46' r='18' fill='%2322d3ee'/><rect x='36' y='68' width='28' height='16' rx='4' fill='%230369a1'/><circle cx='50' cy='46' r='12' fill='%23082f49' opacity='0.7'/></svg>",
  },
  {
    id: 'commander',
    name: 'Sub Commander',
    accent: '#f59e0b',
    url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%23451a03' stroke='%23f59e0b' stroke-width='4'/><polygon points='50,18 78,35 68,75 50,85 32,75 22,35' fill='%23b45309'/><circle cx='50' cy='48' r='16' fill='%23fef3c7'/><polygon points='50,38 54,46 62,46 56,52 58,60 50,55 42,60 44,52 38,46 46,46' fill='%23d97706'/></svg>",
  },
  {
    id: 'angler',
    name: 'Cyber Angler',
    accent: '#10b981',
    url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%23064e3b' stroke='%2310b981' stroke-width='4'/><path d='M25,55 C25,35 40,25 65,30 C75,32 82,45 80,60 C78,72 65,78 45,75 Z' fill='%23047857'/><circle cx='68' cy='42' r='6' fill='%236ee7b7'/><circle cx='68' cy='42' r='3' fill='%23064e3b'/><circle cx='78' cy='22' r='5' fill='%23a7f3d0'/><path d='M65,30 Q75,15 78,22' stroke='%2334d399' stroke-width='3' fill='none'/></svg>",
  },
  {
    id: 'sentinel',
    name: 'Sonar Sentinel',
    accent: '#8b5cf6',
    url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%232e1065' stroke='%238b5cf6' stroke-width='4'/><circle cx='50' cy='50' r='30' fill='none' stroke='%23a78bfa' stroke-width='3' stroke-dasharray='4 4'/><circle cx='50' cy='50' r='18' fill='%236d28d9'/><circle cx='50' cy='50' r='8' fill='%23c4b5fd'/><line x1='50' y1='20' x2='50' y2='80' stroke='%23c4b5fd' stroke-width='2'/><line x1='20' y1='50' x2='80' y2='50' stroke='%23c4b5fd' stroke-width='2'/></svg>",
  },
  {
    id: 'hunter',
    name: 'Abyssal Hunter',
    accent: '#f43f5e',
    url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%234c0519' stroke='%23f43f5e' stroke-width='4'/><polygon points='50,22 80,65 50,55 20,65' fill='%23be123c'/><circle cx='50' cy='48' r='10' fill='%23fda4af'/><circle cx='50' cy='48' r='5' fill='%23881337'/></svg>",
  },
  {
    id: 'manta',
    name: 'Quantum Manta',
    accent: '#38bdf8',
    url: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><circle cx='50' cy='50' r='48' fill='%23082f49' stroke='%2338bdf8' stroke-width='4'/><path d='M50,20 C60,40 90,45 85,60 C75,65 60,60 55,75 L50,85 L45,75 C40,60 25,65 15,60 C10,45 40,40 50,20 Z' fill='%230284c7'/><circle cx='42' cy='45' r='4' fill='%23bae6fd'/><circle cx='58' cy='45' r='4' fill='%23bae6fd'/></svg>",
  },
];

export const AvatarUpload = () => {
  const { user, updateAvatar } = useAuth();
  const [currentAvatar, setCurrentAvatar] = useState(user?.avatar || '');
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  // Compress and convert uploaded image file to base64 Data URL
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please select a valid image file (PNG, JPG, WebP).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setErrorMsg('Selected file exceeds 5MB limit.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        // Resize down to max 300x300 for crisp, fast avatars
        const canvas = document.createElement('canvas');
        const maxSize = 300;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > maxSize) {
            height = Math.round((height * maxSize) / width);
            width = maxSize;
          }
        } else {
          if (height > maxSize) {
            width = Math.round((width * maxSize) / height);
            height = maxSize;
          }
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
        setCurrentAvatar(compressedDataUrl);
        audioManager.playBubble();
        handleSave(compressedDataUrl);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  };

  const handleSelectPreset = (presetUrl) => {
    setCurrentAvatar(presetUrl);
    audioManager.playBubble();
    handleSave(presetUrl);
  };

  const handleSave = async (avatarToSave) => {
    try {
      setSaving(true);
      setErrorMsg('');
      await updateAvatar(avatarToSave);
      setSuccessMsg('Operative avatar updated successfully!');
      setTimeout(() => setSuccessMsg(''), 3500);
    } catch (err) {
      setErrorMsg(err.message || 'Failed to update avatar.');
    } finally {
      setSaving(false);
    }
  };

  const handleRemove = async () => {
    audioManager.playBubble();
    setCurrentAvatar('');
    handleSave('');
  };

  return (
    <div className="glass-panel p-6 rounded-2xl border border-cyan-500/30 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-bold text-white flex items-center space-x-2">
            <Camera className="w-5 h-5 text-cyan-400" />
            <span>Operative Avatar &amp; Insignia</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Upload your personal tactical photo or select a sub-aquatic cyber preset
          </p>
        </div>
        {saving && (
          <div className="flex items-center space-x-2 text-cyan-400 text-xs font-mono">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>SAVING...</span>
          </div>
        )}
      </div>

      {successMsg && (
        <div className="p-3 rounded-xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 text-xs font-semibold flex items-center space-x-2 animate-fadeIn">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {errorMsg && (
        <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-300 text-xs font-semibold flex items-center space-x-2 animate-fadeIn">
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Main Avatar Preview & Upload Actions */}
      <div className="flex flex-col sm:flex-row items-center gap-6">
        {/* Avatar Display Frame */}
        <div className="relative group shrink-0">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-1 bg-gradient-to-tr from-cyan-500 via-teal-400 to-sky-400 shadow-xl shadow-cyan-500/30 overflow-hidden flex items-center justify-center">
            {currentAvatar ? (
              <img
                src={currentAvatar}
                alt="Operative avatar"
                className="w-full h-full object-cover rounded-xl bg-slate-900"
              />
            ) : (
              <div className="w-full h-full rounded-xl bg-slate-900 flex flex-col items-center justify-center text-cyan-400">
                <Fish className="w-10 h-10 animate-pulse" />
                <span className="text-[10px] font-mono mt-1 text-slate-400">NO AVATAR</span>
              </div>
            )}
          </div>

          {/* Quick Upload Hover Overlay */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            title="Upload photo"
            className="absolute inset-0 rounded-2xl bg-cyan-950/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center text-cyan-300 transition-opacity"
          >
            <Upload className="w-6 h-6 mb-1" />
            <span className="text-[10px] font-mono font-bold uppercase">Change</span>
          </button>
        </div>

        {/* Upload Buttons & Instructions */}
        <div className="space-y-3 text-center sm:text-left flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
            <input
              type="file"
              ref={fileInputRef}
              accept="image/*"
              className="hidden"
              onChange={handleFileChange}
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={saving}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 via-teal-500 to-sky-500 hover:from-cyan-500 hover:to-sky-400 text-white text-xs font-bold font-mono shadow-md shadow-cyan-600/30 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
            >
              <Upload className="w-4 h-4" />
              <span>UPLOAD PHOTO</span>
            </button>

            {currentAvatar && (
              <button
                type="button"
                onClick={handleRemove}
                disabled={saving}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800/80 hover:bg-rose-950/50 text-slate-400 hover:text-rose-300 border border-slate-700 hover:border-rose-700/50 text-xs font-mono transition-all active:scale-95"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <p className="text-xs text-slate-400">
            Accepts PNG, JPG, or WebP. Automatically optimized for fast real-time synchronization.
          </p>
        </div>
      </div>

      {/* Cyber Preset Avatars Selection */}
      <div className="space-y-3 pt-4 border-t border-slate-800/80">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono uppercase text-slate-400 tracking-wider flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>Cyber-Aquatic Presets</span>
          </span>
          <span className="text-[11px] text-slate-500">Click to equip instantly</span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {CYBER_PRESET_AVATARS.map((preset) => {
            const isEquipped = currentAvatar === preset.url;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleSelectPreset(preset.url)}
                disabled={saving}
                className={`flex flex-col items-center p-2.5 rounded-xl border transition-all hover:scale-105 active:scale-95 ${
                  isEquipped
                    ? 'bg-cyan-950/70 border-cyan-400 shadow-lg shadow-cyan-500/30 ring-2 ring-cyan-400/50'
                    : 'bg-slate-900/60 border-slate-800 hover:border-cyan-500/50 hover:bg-slate-800/50'
                }`}
              >
                <img
                  src={preset.url}
                  alt={preset.name}
                  className="w-12 h-12 rounded-xl object-contain mb-1.5"
                />
                <span className="text-[11px] font-semibold text-slate-300 truncate w-full text-center">
                  {preset.name}
                </span>
                {isEquipped && (
                  <span className="text-[9px] font-mono text-cyan-400 font-bold uppercase mt-0.5">
                    Equipped
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
