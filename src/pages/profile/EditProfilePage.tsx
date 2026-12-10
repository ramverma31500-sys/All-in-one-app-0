import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Camera, Check, Moon, Sun, Trash2, User } from 'lucide-react';
import { SystemThemeColorTray } from '../../components/settings/SystemThemeColorTray';
import { ThemeAccentId, ThemeMode, ThemeSoftness } from '../../types/app';

interface EditProfilePageProps {
  userName: string;
  avatarDataUrl: string;
  themeMode: ThemeMode;
  themeAccent: ThemeAccentId;
  themeSoftness: ThemeSoftness;
  onUpdateName: (name: string) => Promise<void> | void;
  onUpdateAvatar: (dataUrl: string) => void;
  onChangeThemeMode: (mode: ThemeMode) => void;
  onChangeThemeAccent: (accent: ThemeAccentId) => void;
  onChangeThemeSoftness: (softness: ThemeSoftness) => void;
  onBack: () => void;
}

export const EditProfilePage: React.FC<EditProfilePageProps> = ({
  userName,
  avatarDataUrl,
  themeMode,
  themeAccent,
  themeSoftness,
  onUpdateName,
  onUpdateAvatar,
  onChangeThemeMode,
  onChangeThemeAccent,
  onChangeThemeSoftness,
  onBack,
}) => {
  const [colorTrayOpen, setColorTrayOpen] = useState(themeMode === 'system');
  const [nameInput, setNameInput] = useState(userName);
  const [nameError, setNameError] = useState('');
  const [savedBanner, setSavedBanner] = useState(false);
  const avatarInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setNameInput(userName);
  }, [userName]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = nameInput.trim();
    if (!trimmed) {
      setNameError('Please enter your name.');
      return;
    }
    if (trimmed.length < 2) {
      setNameError('Name must be at least 2 characters.');
      return;
    }
    setNameError('');
    await onUpdateName(trimmed);
    setSavedBanner(true);
    window.setTimeout(() => setSavedBanner(false), 2600);
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const size = 256;
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = (img.height - minSide) / 2;
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        onUpdateAvatar(canvas.toDataURL('image/jpeg', 0.85));
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const initials =
    userName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('') || 'U';

  return (
    <div className="space-y-5">
      <input
        ref={avatarInputRef}
        type="file"
        accept="image/*"
        onChange={handleAvatarUpload}
        className="hidden"
      />

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Update your display name, photo, and appearance
        </p>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] text-xs font-bold text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-1.5 shadow-sm shrink-0"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Profile</span>
        </button>
      </div>

      {/* Avatar Section */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="relative w-fit">
            <div className="h-24 w-24 rounded-full overflow-hidden bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-2xl font-extrabold flex items-center justify-center shadow-md">
              {avatarDataUrl ? (
                <img
                  src={avatarDataUrl}
                  alt={userName}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                initials
              )}
            </div>
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              aria-label="Upload new profile photo"
              className="absolute -bottom-1 -right-1 h-9 w-9 rounded-full bg-accent-300 text-[#111311] border-2 border-white dark:border-[#151815] flex items-center justify-center shadow-sm active:scale-95 transition"
            >
              <Camera className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-2.5">
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Profile Picture
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Stored locally on your device in LocalStorage.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => avatarInputRef.current?.click()}
                className="min-h-[40px] px-4 rounded-xl bg-accent-300 text-[#111311] text-xs font-bold inline-flex items-center gap-1.5 hover:bg-accent-400 transition"
              >
                <Camera className="h-3.5 w-3.5" />
                <span>Choose Photo</span>
              </button>
              {avatarDataUrl && (
                <button
                  type="button"
                  onClick={() => onUpdateAvatar('')}
                  className="min-h-[40px] px-4 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 text-xs font-bold inline-flex items-center gap-1.5"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Edit Display Name */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
          <User className="h-4 w-4 text-accent-600 dark:text-accent-300" />
          <span>Display Name</span>
        </div>

        <form onSubmit={handleSave} className="mt-4 space-y-3">
          <input
            type="text"
            value={nameInput}
            onChange={(e) => {
              setNameInput(e.target.value);
              if (nameError) setNameError('');
            }}
            placeholder="Enter your name"
            maxLength={40}
            className="w-full min-h-[48px] rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] px-4 text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] focus:outline-none focus:ring-2 focus:ring-accent-400"
          />

          {nameError && (
            <p className="text-xs font-semibold text-red-600 dark:text-red-400" role="alert">
              {nameError}
            </p>
          )}

          {savedBanner && (
            <p className="rounded-xl bg-accent-100 dark:bg-accent-900 px-3.5 py-2.5 text-xs font-bold text-accent-700 dark:text-accent-300 flex items-center gap-1.5">
              <Check className="h-4 w-4" />
              <span>Your name has been saved locally.</span>
            </p>
          )}

          <motion.button
            type="submit"
            whileTap={{ scale: 0.98 }}
            className="w-full sm:w-auto min-h-[46px] px-6 rounded-2xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-sm inline-flex items-center justify-center gap-2 shadow-sm"
          >
            <Check className="h-4 w-4" />
            <span>Save Changes</span>
          </motion.button>
        </form>
      </section>

      {/* Theme Quick Preference */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3] flex items-center gap-2">
          <Sun className="h-4 w-4 text-accent-600 dark:text-accent-300" />
          <span>Theme Preference</span>
        </h2>
        <div className="mt-3.5 grid grid-cols-3 gap-2.5">
          {(['light', 'dark', 'system'] as ThemeMode[]).map((mode) => {
            const active = themeMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => {
                  if (mode === 'system') {
                    setColorTrayOpen((prev) => (themeMode === 'system' ? !prev : true));
                  } else {
                    setColorTrayOpen(false);
                  }
                  onChangeThemeMode(mode);
                }}
                className={`min-h-[42px] rounded-2xl text-xs sm:text-sm font-bold capitalize inline-flex items-center justify-center gap-1.5 transition cursor-pointer ${
                  active
                    ? 'bg-accent-300 text-[#111311]'
                    : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                }`}
              >
                {mode === 'dark' && <Moon className="h-3.5 w-3.5" />}
                <span>{mode}</span>
              </button>
            );
          })}
        </div>

        <SystemThemeColorTray
          open={colorTrayOpen || themeMode === 'system'}
          themeAccent={themeAccent}
          themeSoftness={themeSoftness}
          onChangeThemeAccent={onChangeThemeAccent}
          onChangeThemeSoftness={onChangeThemeSoftness}
        />
      </section>
    </div>
  );
};
