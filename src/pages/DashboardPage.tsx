import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  AlarmClock,
  Calculator,
  Clock,
  FileText,
  FileType2,
  Flashlight,
  HardDrive,
  Heart,
  Images,
  Keyboard,
  MapPin,
  Mic,
  Music2,
  Palette,
  QrCode,
  Settings,
  ShieldCheck,
  Sparkles,
  Trees,
  User,
} from 'lucide-react';
import { MyMusicIcon } from '../components/music/MyMusicIcon';
import { useAudioPlayer } from '../contexts/AudioPlayerContext';
import { dbService } from '../services/db';
import { ActivityItem, AppRoute, NoteRecord } from '../types/app';
import { formatBytes, formatRelativeTime } from '../utils/formatters';

interface DashboardPageProps {
  notes: NoteRecord[];
  onNavigate: (route: AppRoute) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ notes, onNavigate }) => {
  const { songs } = useAudioPlayer();
  const [activities, setActivities] = useState<ActivityItem[]>([]);
  const [storageInfo, setStorageInfo] = useState<{ usedBytes: number; quotaBytes: number }>({
    usedBytes: 0,
    quotaBytes: 0,
  });

  useEffect(() => {
    let mounted = true;
    Promise.all([dbService.getActivities(), dbService.getStorageStats()]).then(
      ([acts, stats]) => {
        if (!mounted) return;
        setActivities(acts);
        setStorageInfo({ usedBytes: stats.usedBytes, quotaBytes: stats.quotaBytes });
      }
    );
    return () => {
      mounted = false;
    };
  }, [songs.length, notes.length]);

  const favouriteSongsCount = songs.filter((s) => s.isFavorite).length;

  const stats = [
    {
      label: 'Imported Songs',
      value: songs.length,
      Icon: Music2,
      bg: 'bg-accent-100 text-accent-700 dark:bg-accent-900 dark:text-accent-300',
    },
    {
      label: 'Saved Notes',
      value: notes.length,
      Icon: FileText,
      bg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
    },
    {
      label: 'Favourite Songs',
      value: favouriteSongsCount,
      Icon: Heart,
      bg: 'bg-rose-50 text-rose-600 dark:bg-rose-950/50 dark:text-rose-300',
    },
    {
      label: 'Storage Used',
      value: formatBytes(storageInfo.usedBytes),
      Icon: HardDrive,
      bg: 'bg-sky-50 text-sky-700 dark:bg-sky-950/50 dark:text-sky-300',
    },
  ];

  const quickTools: { id: AppRoute; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'music', label: 'Music Player', Icon: Music2 },
    { id: 'my-music', label: 'My Music', Icon: MyMusicIcon },
    { id: 'notes', label: 'Notes', Icon: FileText },
    { id: 'flashlight', label: 'Flashlight', Icon: Flashlight },
    { id: 'clock', label: 'Live Clock', Icon: Clock },
    { id: 'time-tools', label: 'Time Tools', Icon: AlarmClock },
    { id: 'states', label: 'States', Icon: MapPin },
    { id: 'timber-calculator', label: 'Timber Calculator', Icon: Trees },
    { id: 'timber-gallery', label: 'Timber Gallery', Icon: Images },
    { id: 'ilovepdf', label: 'I LOVE PDF', Icon: FileType2 },
    { id: 'all-calculator', label: 'ALL Calculator', Icon: Calculator },
    { id: 'qr-code', label: 'QR Code', Icon: QrCode },
    { id: 'typing', label: 'Typing Test', Icon: Keyboard },
    { id: 'fancy-text', label: 'Fancy Text', Icon: Sparkles },
    { id: 'color-studio', label: 'Color Studio', Icon: Palette },
    { id: 'voice-recorder', label: 'Voice Recorder Pro', Icon: Mic },
    { id: 'vault', label: 'Private Vault', Icon: ShieldCheck },
    { id: 'profile', label: 'Profile', Icon: User },
    { id: 'settings', label: 'Settings', Icon: Settings },
  ];

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Offline activity summary, device storage usage, and quick launch
        </p>
      </div>

      {/* Stat Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {stats.map((item, idx) => {
          const Icon = item.Icon;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.04, duration: 0.22 }}
              className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]"
            >
              <div className={`h-10 w-10 rounded-2xl flex items-center justify-center ${item.bg}`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="mt-4 text-2xl font-extrabold font-mono-tabular text-[#111311] dark:text-[#F4F6F3]">
                {item.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-[#646A63] dark:text-[#9BA399]">
                {item.label}
              </p>
            </motion.div>
          );
        })}
      </section>

      {/* Storage Meter if browser reports quota */}
      {storageInfo.quotaBytes > 0 && (
        <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
          <div className="flex items-center justify-between text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
            <span>Offline IndexedDB Storage</span>
            <span className="font-mono-tabular text-xs text-[#646A63] dark:text-[#9BA399]">
              {formatBytes(storageInfo.usedBytes)} / {formatBytes(storageInfo.quotaBytes)}
            </span>
          </div>
          <div className="mt-3 h-2.5 w-full rounded-full bg-[#EFECE6] dark:bg-[#1E221D] overflow-hidden">
            <div
              className="h-full rounded-full bg-accent-400"
              style={{
                width: `${Math.min(100, Math.max(2, (storageInfo.usedBytes / storageInfo.quotaBytes) * 100))}%`,
              }}
            />
          </div>
        </section>
      )}

      {/* Quick Access Strip */}
      <section>
        <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] mb-3">
          Quick Access
        </h2>
        <div className="flex flex-wrap gap-2.5">
          {quickTools.map((tool) => {
            const Icon = tool.Icon;
            return (
              <motion.button
                key={tool.id}
                type="button"
                whileTap={{ scale: 0.96 }}
                onClick={() => onNavigate(tool.id)}
                className="min-h-[44px] px-4 rounded-2xl bg-white dark:bg-[#151815] border border-black/[0.05] dark:border-white/[0.08] shadow-sm flex items-center gap-2 text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] hover:border-accent-400 transition"
              >
                <Icon className="h-4 w-4 text-accent-600 dark:text-accent-300" />
                <span>{tool.label}</span>
              </motion.button>
            );
          })}
        </div>
      </section>

      {/* Recent Activities */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <div className="flex items-center gap-2 mb-4">
          <Activity className="h-5 w-5 text-accent-600 dark:text-accent-300" />
          <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            Recent Activities
          </h2>
        </div>

        {activities.length === 0 ? (
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-5 text-center text-sm text-[#646A63] dark:text-[#9BA399]">
            Your recent offline actions (music playback, notes created, flashlight usage) will appear here.
          </div>
        ) : (
          <div className="divide-y divide-black/[0.05] dark:divide-white/[0.06]">
            {activities.map((item) => (
              <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#111311] dark:text-[#F4F6F3] truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">
                    {item.detail}
                  </p>
                </div>
                <span className="text-xs font-medium text-[#646A63] dark:text-[#9BA399] shrink-0">
                  {formatRelativeTime(item.timestamp)}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
