import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlarmClock,
  ArrowUpRight,
  Calculator,
  Clock,
  FileText,
  FileType2,
  Flashlight,
  Images,
  Keyboard,
  MapPin,
  Mic,
  Music2,
  Palette,
  Play,
  QrCode,
  ShieldCheck,
  Sparkles,
  Trees,
  User,
} from 'lucide-react';
import { ArtworkThumb } from '../components/common/ArtworkThumb';
import { MyMusicIcon } from '../components/music/MyMusicIcon';
import { useAudioPlayer } from '../contexts/AudioPlayerContext';
import { AppRoute, ClockFormat, NoteRecord } from '../types/app';
import { formatDuration, formatRelativeTime } from '../utils/formatters';

interface HomePageProps {
  userName: string;
  clockFormat: ClockFormat;
  notes: NoteRecord[];
  onNavigate: (route: AppRoute) => void;
  onSelectNote: (noteId: string) => void;
}

const FEATURE_CARDS: {
  id: AppRoute;
  name: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
}[] = [
  {
    id: 'music',
    name: 'Music Player',
    description: 'Import & play audio offline',
    Icon: Music2,
    iconBg: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
  },
  {
    id: 'my-music',
    name: 'My Music',
    description: 'Bundled offline MP3 library & player',
    Icon: MyMusicIcon,
    iconBg: 'bg-gradient-to-br from-accent-200 to-accent-500 text-[#111311]',
  },
  {
    id: 'notes',
    name: 'Notes',
    description: 'Color notes & pinned ideas',
    Icon: FileText,
    iconBg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  },
  {
    id: 'flashlight',
    name: 'Flashlight',
    description: 'Torch & bright screen light',
    Icon: Flashlight,
    iconBg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  {
    id: 'clock',
    name: 'Live Clock',
    description: 'Digital & analog timepieces',
    Icon: Clock,
    iconBg: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
  },
  {
    id: 'time-tools',
    name: 'Time Tools',
    description: 'Stopwatch, timer, alarm & world clock',
    Icon: AlarmClock,
    iconBg: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300',
  },
  {
    id: 'states',
    name: 'States',
    description: '28 Indian states & capitals',
    Icon: MapPin,
    iconBg: 'bg-violet-50 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  },
  {
    id: 'timber-calculator',
    name: 'Timber Calculator',
    description: 'Mass-timber carbon footprint',
    Icon: Trees,
    iconBg: 'bg-teal-50 text-teal-700 dark:bg-teal-950/50 dark:text-teal-300',
  },
  {
    id: 'timber-gallery',
    name: 'Timber Gallery',
    description: 'Portland & Zurich passive timber builds',
    Icon: Images,
    iconBg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300',
  },
  {
    id: 'ilovepdf',
    name: 'I LOVE PDF',
    description: 'Image to PDF & Text to PDF',
    Icon: FileType2,
    iconBg: 'bg-rose-50 text-rose-700 dark:bg-rose-950/50 dark:text-rose-300',
  },
  {
    id: 'all-calculator',
    name: 'ALL Calculator',
    description: 'Scientific, EMI, GST, BMI & units',
    Icon: Calculator,
    iconBg: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/50 dark:text-indigo-300',
  },
  {
    id: 'qr-code',
    name: 'QR Code',
    description: 'Generate & scan QR codes offline',
    Icon: QrCode,
    iconBg: 'bg-cyan-50 text-cyan-700 dark:bg-cyan-950/50 dark:text-cyan-300',
  },
  {
    id: 'typing',
    name: 'Typing Test',
    description: '1-min speed & accuracy practice',
    Icon: Keyboard,
    iconBg: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
  },
  {
    id: 'fancy-text',
    name: 'Fancy Text',
    description: '40 offline Unicode & stylish fonts',
    Icon: Sparkles,
    iconBg: 'bg-fuchsia-50 text-fuchsia-700 dark:bg-fuchsia-950/50 dark:text-fuchsia-300',
  },
  {
    id: 'color-studio',
    name: 'Color Studio',
    description: 'Picker, palettes, gradients & shades',
    Icon: Palette,
    iconBg: 'bg-pink-50 text-pink-700 dark:bg-pink-950/50 dark:text-pink-300',
  },
  {
    id: 'voice-recorder',
    name: 'Voice Recorder Pro',
    description: 'Noise reduction & MP3, WAV, AAC, M4A',
    Icon: Mic,
    iconBg: 'bg-orange-50 text-[#FF3B1D] dark:bg-orange-950/50 dark:text-orange-400',
  },
  {
    id: 'profile',
    name: 'Profile',
    description: 'Preferences & offline data',
    Icon: User,
    iconBg: 'bg-[#EFECE6] text-[#111311] dark:bg-[#242923] dark:text-[#F4F6F3]',
  },
  {
    id: 'vault',
    name: 'Private Vault',
    description: 'Secure your private photos, videos and files.',
    Icon: ShieldCheck,
    iconBg: 'bg-gradient-to-br from-[#7C3AED] to-[#2563EB] text-white',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  userName,
  clockFormat,
  notes,
  onNavigate,
  onSelectNote,
}) => {
  const [now, setNow] = useState(() => new Date());
  const { songs, currentSong, isPlaying, playSong, togglePlayPause, setIsNowPlayingOpen } =
    useAudioPlayer();

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  const formattedDate = now.toLocaleDateString(undefined, {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  });

  const formattedTime = now.toLocaleTimeString(undefined, {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: clockFormat === '12h',
  });

  const recentSongs = [...songs]
    .sort((a, b) => (b.lastPlayedAt || b.addedAt) - (a.lastPlayedAt || a.addedAt))
    .slice(0, 3);

  const recentNotes = [...notes]
    .sort((a, b) => Number(b.isPinned) - Number(a.isPinned) || b.updatedAt - a.updatedAt)
    .slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Greeting & Live Date/Time Strip */}
      <section className="flex flex-wrap items-end justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs sm:text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
            {formattedDate}
          </p>
          <h1 className="mt-0.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] truncate">
            Hello, {userName}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('clock')}
          className="min-h-[40px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] shadow-sm text-sm font-bold font-mono-tabular text-[#111311] dark:text-[#F4F6F3] inline-flex items-center gap-2 hover:border-accent-400 transition shrink-0"
        >
          <Clock className="h-4 w-4 text-accent-600 dark:text-accent-300" />
          <span>{formattedTime}</span>
        </button>
      </section>

      {/* Hero Spotlight Banner */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-5 sm:p-7 text-[#111311] shadow-[0_12px_32px_var(--aio-accent-shadow)]"
      >
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-md">
            <p className="text-xs font-semibold text-[#111311]/75">
              Offline Utility Suite · {songs.length} {songs.length === 1 ? 'Song' : 'Songs'} · {notes.length} {notes.length === 1 ? 'Note' : 'Notes'}
            </p>
            <h2 className="mt-1.5 text-xl sm:text-2xl font-extrabold tracking-tight text-balance">
              {currentSong
                ? `Playing: ${currentSong.title}`
                : 'Your Everyday Tools, Ready Offline'}
            </h2>
            <p className="mt-1 text-sm text-[#111311]/80">
              {currentSong
                ? `${currentSong.artist} · Tap to expand player`
                : 'Listen to local music, capture notes, check live time, and explore 28 states.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (currentSong) {
                  setIsNowPlayingOpen(true);
                } else {
                  onNavigate('dashboard');
                }
              }}
              className="min-h-[46px] px-5 rounded-full bg-[#111311] text-white text-sm font-bold inline-flex items-center gap-2 shadow-md hover:opacity-90 active:scale-[0.98] transition whitespace-nowrap"
            >
              <span>{currentSong ? 'Open Player' : 'View Dashboard'}</span>
              <span className="h-6 w-6 rounded-full bg-white/15 flex items-center justify-center">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>
          </div>
        </div>
      </motion.section>

      {/* 6 Core Dashboard Feature Cards */}
      <section aria-labelledby="tools-heading">
        <div className="flex items-center justify-between mb-3.5">
          <h2 id="tools-heading" className="text-base sm:text-lg font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            All Features
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="text-xs font-bold text-accent-600 dark:text-accent-300 hover:underline whitespace-nowrap"
          >
            See Dashboard
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5">
          {FEATURE_CARDS.map((card, idx) => {
            const Icon = card.Icon;
            return (
              <motion.button
                key={card.id}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03, duration: 0.22 }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onNavigate(card.id)}
                className={`group rounded-3xl bg-white dark:bg-[#151815] p-4 sm:p-5 text-left shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] hover:border-accent-400/60 transition ${
                  card.id === 'vault' ? 'col-span-2 md:col-span-3' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div
                    className={`h-11 w-11 rounded-2xl flex items-center justify-center ${card.iconBg}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#9BA399] group-hover:text-[#111311] dark:group-hover:text-accent-300 transition" />
                </div>
                <h3 className="mt-3.5 text-sm sm:text-base font-bold text-[#111311] dark:text-[#F4F6F3]">
                  {card.name}
                </h3>
                <p className="mt-0.5 text-xs text-[#646A63] dark:text-[#9BA399] line-clamp-2">
                  {card.description}
                </p>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Recently Played Music & Recent Notes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Recently Played Music
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('music')}
              className="text-xs font-bold text-accent-600 dark:text-accent-300 hover:underline"
            >
              Open Music
            </button>
          </div>

          {recentSongs.length === 0 ? (
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center">
              <p className="text-sm font-semibold text-[#111311] dark:text-[#F4F6F3]">
                No offline songs imported yet
              </p>
              <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
                Import MP3, WAV, M4A, AAC, or OGG tracks from your device to play offline.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('music')}
                className="mt-3.5 min-h-[40px] px-4 rounded-xl bg-accent-300 text-[#111311] text-xs font-bold hover:bg-accent-400 transition"
              >
                Import Music
              </button>
            </div>
          ) : (
            <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
              {recentSongs.map((song) => {
                const isActive = currentSong?.id === song.id;
                return (
                  <button
                    key={song.id}
                    type="button"
                    onClick={() => {
                      if (isActive) {
                        togglePlayPause();
                      } else {
                        playSong(song.id);
                      }
                    }}
                    className="w-full py-2.5 first:pt-0 last:pb-0 flex items-center gap-3 text-left group"
                  >
                    <ArtworkThumb src={song.artworkDataUrl} title={song.title} sizeClass="h-11 w-11" />
                    <div className="min-w-0 flex-1">
                      <p
                        className={`text-sm font-bold truncate ${
                          isActive
                            ? 'text-accent-700 dark:text-accent-300'
                            : 'text-[#111311] dark:text-[#F4F6F3]'
                        }`}
                      >
                        {song.title}
                      </p>
                      <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                        {song.artist} · {formatDuration(song.duration)}
                      </p>
                    </div>
                    <span
                      className={`h-9 w-9 rounded-full flex items-center justify-center shrink-0 transition ${
                        isActive && isPlaying
                          ? 'bg-accent-300 text-[#111311]'
                          : 'bg-[#F4F5F2] dark:bg-[#1E221D] text-[#111311] dark:text-[#F4F6F3] group-hover:bg-accent-300 group-hover:text-[#111311]'
                      }`}
                    >
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </section>

        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
          <div className="flex items-center justify-between mb-3.5">
            <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              Recent Notes
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('notes')}
              className="text-xs font-bold text-accent-600 dark:text-accent-300 hover:underline"
            >
              All Notes
            </button>
          </div>

          {recentNotes.length === 0 ? (
            <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center">
              <p className="text-sm font-semibold text-[#111311] dark:text-[#F4F6F3]">
                No notes saved yet
              </p>
              <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399]">
                Create colourful offline notes, checklists, or pinned reminders anytime.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('notes')}
                className="mt-3.5 min-h-[40px] px-4 rounded-xl bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] text-xs font-bold transition"
              >
                Create Note
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {recentNotes.map((note) => (
                <button
                  key={note.id}
                  type="button"
                  onClick={() => onSelectNote(note.id)}
                  className="w-full rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] hover:bg-[#EAECE6] dark:hover:bg-[#262C24] p-3.5 text-left transition"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3] truncate">
                      {note.title || 'Untitled Note'}
                    </h3>
                    <span className="text-[11px] text-[#646A63] dark:text-[#9BA399] shrink-0">
                      {note.isPinned ? 'Pinned · ' : ''}
                      {formatRelativeTime(note.updatedAt)}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[#646A63] dark:text-[#9BA399] line-clamp-1">
                    {note.content || 'Empty note'}
                  </p>
                </button>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
