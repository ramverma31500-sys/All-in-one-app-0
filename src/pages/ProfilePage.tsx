import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  BookOpen,
  ChevronRight,
  Download,
  Edit3,
  FileCheck2,
  FileText,
  HardDrive,
  Heart,
  HelpCircle,
  Info,
  Music2,
  RotateCcw,
  Settings,
  Share2,
  ShieldCheck,
  Smartphone,
  Star,
} from 'lucide-react';
import { PWAInstallButton } from '../components/common/PWAInstallButton';
import { SystemThemeColorTray } from '../components/settings/SystemThemeColorTray';
import { useAudioPlayer } from '../contexts/AudioPlayerContext';
import { FAQ_CATEGORIES } from '../data/faqData';
import {
  AppRoute,
  NoteRecord,
  ThemeAccentId,
  ThemeMode,
  ThemeSoftness,
} from '../types/app';

interface ProfilePageProps {
  userName: string;
  avatarDataUrl: string;
  themeMode: ThemeMode;
  themeAccent: ThemeAccentId;
  themeSoftness: ThemeSoftness;
  guideCompleted: boolean;
  notes: NoteRecord[];
  onChangeThemeMode: (mode: ThemeMode) => void;
  onChangeThemeAccent: (accent: ThemeAccentId) => void;
  onChangeThemeSoftness: (softness: ThemeSoftness) => void;
  onNavigate: (route: AppRoute) => void;
}

interface MenuItem {
  id: string;
  route: AppRoute;
  label: string;
  subtitle: string;
  Icon: React.ComponentType<{ className?: string }>;
  iconStyle: string;
  badgeText?: string;
  destructive?: boolean;
}

const TOTAL_FAQ_COUNT = FAQ_CATEGORIES.reduce((sum, cat) => sum + cat.items.length, 0);

export const ProfilePage: React.FC<ProfilePageProps> = ({
  userName,
  avatarDataUrl,
  themeMode,
  themeAccent,
  themeSoftness,
  guideCompleted,
  notes,
  onChangeThemeMode,
  onChangeThemeAccent,
  onChangeThemeSoftness,
  onNavigate,
}) => {
  const [colorTrayOpen, setColorTrayOpen] = useState(themeMode === 'system');
  const { songs } = useAudioPlayer();
  const favouriteSongsCount = songs.filter((s) => s.isFavorite).length;

  const initials =
    userName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase())
      .join('') || 'U';

  const accountItems: MenuItem[] = [
    {
      id: 'edit-profile',
      route: 'edit-profile',
      label: 'Edit Profile',
      subtitle: 'Update name & profile picture',
      Icon: Edit3,
      iconStyle: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
    },
    {
      id: 'settings',
      route: 'settings',
      label: 'App Settings',
      subtitle: 'Theme mode, clock format & cache',
      Icon: Settings,
      iconStyle: 'bg-[#F4F5F2] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]',
    },
    {
      id: 'storage',
      route: 'storage',
      label: 'Storage & Data',
      subtitle: 'Manage notes, music & browser cache',
      Icon: HardDrive,
      iconStyle: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
    },
    {
      id: 'download-app',
      route: 'download-app',
      label: 'Download App',
      subtitle: 'Download Android APK (ALL IN ONE.apk)',
      Icon: Download,
      iconStyle: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
      badgeText: 'APK',
    },
  ];

  const helpItems: MenuItem[] = [
    {
      id: 'faq',
      route: 'faq',
      label: 'Frequently Asked Questions (FAQ)',
      subtitle: 'Searchable answers for every tool',
      Icon: HelpCircle,
      iconStyle: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
      badgeText: `${TOTAL_FAQ_COUNT} Q&As`,
    },
    {
      id: 'guide',
      route: 'guide',
      label: 'How to Use ALL IN ONE APP',
      subtitle: '9-step interactive app guide',
      Icon: BookOpen,
      iconStyle: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
      badgeText: guideCompleted ? 'Completed' : undefined,
    },
    {
      id: 'about',
      route: 'about',
      label: 'About App',
      subtitle: 'Everything You Need, In One Place.',
      Icon: Info,
      iconStyle: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
    },
    {
      id: 'version',
      route: 'version',
      label: 'App Version',
      subtitle: 'Current Version 1.0.0 · Build info',
      Icon: Smartphone,
      iconStyle: 'bg-[#F4F5F2] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]',
    },
  ];

  const legalAndCommunityItems: MenuItem[] = [
    {
      id: 'privacy',
      route: 'privacy',
      label: 'Privacy Policy',
      subtitle: 'On-device storage & permissions',
      Icon: ShieldCheck,
      iconStyle: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
    },
    {
      id: 'terms',
      route: 'terms',
      label: 'Terms & Conditions',
      subtitle: 'Usage rules & local data terms',
      Icon: FileCheck2,
      iconStyle: 'bg-[#F4F5F2] text-[#111311] dark:bg-[#222721] dark:text-[#F4F6F3]',
    },
    {
      id: 'share',
      route: 'share',
      label: 'Share App',
      subtitle: 'Share link with friends',
      Icon: Share2,
      iconStyle: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
    },
    {
      id: 'rate',
      route: 'rate',
      label: 'Rate App',
      subtitle: 'Save rating & personal feedback',
      Icon: Star,
      iconStyle: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
    },
    {
      id: 'reset-app',
      route: 'reset-app',
      label: 'Reset App',
      subtitle: 'Reset settings, onboarding or data',
      Icon: RotateCcw,
      iconStyle: 'bg-red-50 text-red-600 dark:bg-red-950/50 dark:text-red-400',
      destructive: true,
    },
  ];

  const renderGroup = (title: string, items: MenuItem[], groupOffset = 0) => (
    <section className="space-y-2.5">
      <h2 className="px-1 text-xs font-bold text-[#646A63] dark:text-[#9BA399]">
        {title}
      </h2>
      <div className="rounded-3xl bg-white dark:bg-[#151815] divide-y divide-black/[0.05] dark:divide-white/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] overflow-hidden">
        {items.map((item, idx) => {
          const Icon = item.Icon;
          const isFaqHighlight = item.id === 'faq';
          return (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.2,
                delay: Math.min((groupOffset + idx) * 0.03, 0.25),
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => onNavigate(item.route)}
              className={`w-full min-h-[60px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left transition-colors group ${
                isFaqHighlight
                  ? 'bg-accent-50 dark:bg-accent-950 hover:bg-accent-50 dark:hover:bg-accent-950'
                  : 'hover:bg-black/[0.02] dark:hover:bg-white/[0.02]'
              }`}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className={`h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-150 group-hover:scale-105 ${item.iconStyle}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p
                    className={`text-sm font-bold truncate ${
                      item.destructive
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-[#111311] dark:text-[#F4F6F3]'
                    }`}
                  >
                    {item.label}
                  </p>
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {item.badgeText && (
                  <span className="text-[11px] font-bold font-mono-tabular text-accent-600 dark:text-accent-300">
                    {item.badgeText}
                  </span>
                )}
                <ChevronRight className="h-4 w-4 text-[#9BA399] transition-transform duration-150 group-hover:translate-x-1 group-hover:text-[#111311] dark:group-hover:text-[#F4F6F3]" />
              </div>
            </motion.button>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="space-y-6">
      {/* Premium Profile Hero Card */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_8px_30px_rgba(0,0,0,0.05)] border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div className="flex items-center gap-4 min-w-0">
            <div className="h-20 w-20 rounded-full overflow-hidden bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-2xl font-extrabold flex items-center justify-center shadow-md shrink-0">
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

            <div className="min-w-0">
              <p className="text-xs font-bold text-accent-600 dark:text-accent-300">
                Personal Offline Workspace
              </p>
              <h1 className="mt-0.5 text-xl sm:text-2xl font-extrabold text-[#111311] dark:text-[#F4F6F3] truncate">
                {userName}
              </h1>
              <p className="mt-0.5 text-xs sm:text-sm text-[#646A63] dark:text-[#9BA399]">
                Welcome back, {userName}! Everything stays private on your device.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('edit-profile')}
              className="min-h-[42px] px-4 rounded-2xl bg-accent-300 hover:bg-accent-400 text-[#111311] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 shadow-sm transition whitespace-nowrap"
            >
              <Edit3 className="h-4 w-4" />
              <span>Edit Profile</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className="min-h-[42px] px-4 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] text-xs sm:text-sm font-bold inline-flex items-center gap-1.5 transition whitespace-nowrap"
            >
              <Settings className="h-4 w-4" />
              <span>Settings</span>
            </button>
          </div>
        </div>

        {/* Summary Stats Strip */}
        <div className="mt-5 pt-5 border-t border-black/[0.06] dark:border-white/[0.08] grid grid-cols-3 gap-3">
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-2.5">
            <FileText className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
            <div className="min-w-0">
              <p className="text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                {notes.length}
              </p>
              <p className="text-[11px] text-[#646A63] dark:text-[#9BA399] truncate">Notes</p>
            </div>
          </div>
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-2.5">
            <Music2 className="h-4 w-4 text-accent-600 dark:text-accent-300 shrink-0" />
            <div className="min-w-0">
              <p className="text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                {songs.length}
              </p>
              <p className="text-[11px] text-[#646A63] dark:text-[#9BA399] truncate">Songs</p>
            </div>
          </div>
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-2.5">
            <Heart className="h-4 w-4 text-rose-500 shrink-0" />
            <div className="min-w-0">
              <p className="text-base sm:text-lg font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                {favouriteSongsCount}
              </p>
              <p className="text-[11px] text-[#646A63] dark:text-[#9BA399] truncate">Favourites</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Theme Switch */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Appearance Mode
            </h2>
            <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
              Switch between Light, Dark, and System — tap System for custom soft theme colors
            </p>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:w-64">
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
                  className={`min-h-[38px] rounded-xl text-xs font-bold capitalize transition cursor-pointer ${
                    active
                      ? 'bg-accent-300 text-[#111311]'
                      : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#646A63] dark:text-[#9BA399]'
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </div>

        <SystemThemeColorTray
          open={colorTrayOpen || themeMode === 'system'}
          themeAccent={themeAccent}
          themeSoftness={themeSoftness}
          onChangeThemeAccent={onChangeThemeAccent}
          onChangeThemeSoftness={onChangeThemeSoftness}
        />
      </section>

      {/* Offline App Install Prompt (when supported and not already installed) */}
      <PWAInstallButton variant="card" />

      {/* 12 Menu Options Grouped Cleanly */}
      {renderGroup('Profile & Preferences', accountItems, 0)}
      {renderGroup('Help, Guide & App Info', helpItems, 3)}
      {renderGroup('Legal, Community & Reset', legalAndCommunityItems, 7)}

      {/* Non-interactive Developer Credit Option Row */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] overflow-hidden">
        <button
          type="button"
          onClick={() => {}}
          className="w-full min-h-[60px] px-4 sm:px-5 py-3.5 flex items-center justify-between gap-3 text-left select-none cursor-default"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <div className="h-10 w-10 rounded-2xl flex items-center justify-center shrink-0 bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-400">
              <Heart className="h-5 w-5 fill-current" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-extrabold tracking-wide text-[#111311] dark:text-[#F4F6F3] truncate">
                MADE BY ❤️ DIPANSHU
              </p>
            </div>
          </div>
        </button>
      </section>
    </div>
  );
};
