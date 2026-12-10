import React from 'react';
import {
  AlarmClock,
  ArrowLeft,
  Calculator,
  Clock,
  FileText,
  FileType2,
  Flashlight,
  Keyboard,
  LayoutGrid,
  Lock,
  MapPin,
  Music2,
  QrCode,
  ShieldCheck,
  Sparkles,
  Trees,
  User,
  WifiOff,
} from 'lucide-react';
import { DeveloperCredit } from '../../components/common/DeveloperCredit';
import { getInstalledAppVersion } from '../../services/appUpdate';

interface AboutAppPageProps {
  onBack: () => void;
}

const INCLUDED_FEATURES = [
  { label: 'Music Player & My Music', detail: 'MP3, WAV, M4A, OGG, FLAC & WebM offline', Icon: Music2 },
  { label: 'Notes', detail: 'Colourful auto-saved notes & pins', Icon: FileText },
  { label: 'Private Vault', detail: 'PIN/biometric AES-256 encrypted files', Icon: Lock },
  { label: 'Flashlight', detail: 'Torch control & Screen Light fallback', Icon: Flashlight },
  { label: 'Live Clock & Time Tools', detail: 'Clock, alarm, timer, stopwatch & world', Icon: AlarmClock },
  { label: 'ALL Calc & QR Code', detail: 'Calculator, converters, QR maker/scanner', Icon: Calculator },
  { label: 'I LOVE PDF', detail: 'Offline Image & Text to PDF builder', Icon: FileType2 },
  { label: 'Typing & Fancy Text', detail: 'Speed WPM test & 40 unicode styles', Icon: Keyboard },
  { label: 'Indian States', detail: 'All 28 states & capitals offline', Icon: MapPin },
  { label: 'Timber Calc & Gallery', detail: 'A1-A4 carbon math & studio renders', Icon: Trees },
  { label: 'Dashboard', detail: 'Storage stats & recent activity', Icon: LayoutGrid },
  { label: 'Profile & Settings', detail: 'Personalization, permissions & FAQ', Icon: User },
  { label: 'Live Clock Fullscreen', detail: 'Digital & analog dial display', Icon: Clock },
  { label: 'QR Code Studio', detail: 'Offline PNG/SVG export & camera scan', Icon: QrCode },
  { label: 'Fancy Font Styles', detail: 'One-tap stylish text generator', Icon: Sparkles },
];

export const AboutAppPage: React.FC<AboutAppPageProps> = ({ onBack }) => {
  const { versionName } = getInstalledAppVersion();

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Product overview and offline architecture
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

      {/* Hero App Identity Card */}
      <section className="rounded-3xl bg-gradient-to-br from-accent-200 via-accent-400 to-accent-600 p-6 sm:p-8 text-[#111311] shadow-[0_12px_32px_var(--aio-accent-shadow)]">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5">
          <div className="h-20 w-20 rounded-3xl bg-[#111311] flex items-center justify-center shadow-xl shrink-0">
            <svg viewBox="0 0 64 64" className="h-12 w-12" aria-hidden="true">
              <rect x="8" y="8" width="21" height="21" rx="6" fill="var(--aio-accent-300)" />
              <rect x="35" y="8" width="21" height="21" rx="10.5" fill="#FFFFFF" />
              <rect x="8" y="35" width="21" height="21" rx="10.5" fill="#FFFFFF" fillOpacity="0.28" />
              <rect x="35" y="35" width="21" height="21" rx="6" fill="var(--aio-accent-300)" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-bold text-[#111311]/75">
              Productivity &amp; Entertainment · Version {versionName}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight">
              ALL IN ONE APP
            </h1>
            <p className="mt-1 text-sm sm:text-base font-bold text-[#111311]/85">
              Everything You Need, In One Place.
            </p>
          </div>
        </div>
      </section>

      {/* About Description */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-3">
        <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
          About ALL IN ONE APP
        </h2>
        <p className="text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]">
          ALL IN ONE APP is an all-in-one offline application designed to bring useful everyday tools into one simple experience.
        </p>
        <p className="text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]">
          Enjoy music playback, notes, encrypted vault, flashlight, live clock, time tools, calculators, QR code studio, PDF builder, typing test, fancy text, Indian states, timber build explorer, and profile settings in one offline application.
        </p>
      </section>

      {/* Core Feature Highlights */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        <h2 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3] mb-4">
          Included Modules
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {INCLUDED_FEATURES.map(({ label, detail, Icon }) => (
            <div
              key={label}
              className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-3.5 flex items-center gap-3"
            >
              <div className="h-10 w-10 rounded-xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
                <Icon className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">{label}</p>
                <p className="text-xs text-[#646A63] dark:text-[#9BA399] truncate">{detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Offline Status & Release / Developer Metadata */}
      <section className="rounded-3xl bg-white dark:bg-[#151815] p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] space-y-4">
        <div className="rounded-2xl bg-accent-100 dark:bg-accent-900 p-4 flex items-start gap-3">
          <WifiOff className="h-5 w-5 text-accent-700 dark:text-accent-300 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
              Offline-First Application Status: Active
            </p>
            <p className="mt-0.5 text-xs text-[#4B514A] dark:text-[#B8BFB6]">
              Core tools, imported songs, notes, preferences, and the Indian states directory work locally via IndexedDB, LocalStorage, and Service Worker caching.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-1">
            <p className="font-semibold text-[#646A63] dark:text-[#9BA399]">Developer Information</p>
            <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
              ALL IN ONE APP Engineering
            </p>
            <p className="text-[#646A63] dark:text-[#9BA399]">
              Local-first Progressive Web App built with React, TypeScript &amp; Tailwind CSS.
            </p>
          </div>
          <div className="rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] p-4 space-y-1">
            <p className="font-semibold text-[#646A63] dark:text-[#9BA399]">Release Information</p>
            <p className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
              Version {versionName} · Stable
            </p>
            <p className="text-[#646A63] dark:text-[#9BA399] flex items-center gap-1.5">
              <ShieldCheck className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
              <span>Zero external login or cloud tracking</span>
            </p>
          </div>
        </div>
      </section>

      <DeveloperCredit />
    </div>
  );
};
