import React from 'react';
import {
  ArrowLeft,
  Camera,
  Database,
  FileText,
  HardDrive,
  Music2,
  ShieldCheck,
  Trash2,
  UserCheck,
} from 'lucide-react';

interface PrivacyPolicyPageProps {
  onBack: () => void;
}

const SECTIONS = [
  {
    title: 'Local Storage Usage',
    body: 'Preferences such as your display name, optional profile photo, theme mode (Light, Dark, or System), clock format (12h or 24h), onboarding completion, and tutorial progress are saved locally in your browser using LocalStorage.',
    Icon: HardDrive,
  },
  {
    title: 'Music File Storage',
    body: 'Audio files you import into Music Player are stored locally inside your browser/device IndexedDB storage so they can play offline. Audio files are never uploaded to any remote server.',
    Icon: Music2,
  },
  {
    title: 'Notes Storage',
    body: 'All notes, titles, colours, pinned states, and favourites are stored locally on your device inside IndexedDB. Your notes remain private to your browser profile on this device.',
    Icon: FileText,
  },
  {
    title: 'Profile Information',
    body: 'Your profile name and profile picture are used solely to personalize your local dashboard and header inside ALL IN ONE APP.',
    Icon: UserCheck,
  },
  {
    title: 'No Account Required & No Cloud Upload',
    body: 'ALL IN ONE APP does not require sign-up, login, or an internet connection for its core features. Core features (Music Player, Notes, Flashlight, Clock, Indian States, Profile) operate locally without cloud synchronization.',
    Icon: Database,
  },
  {
    title: 'Device Permissions',
    body: 'Camera permission is requested only if you activate the Flashlight and your browser supports camera torch control; no photos or videos are captured or stored. File access occurs only when you explicitly choose audio or image files through the system file picker.',
    Icon: Camera,
  },
  {
    title: 'Data Deletion',
    body: 'You stay in full control of your local data. You can delete individual songs or notes anytime, clear selected items in Storage & Data, or erase all app data permanently from Reset App.',
    Icon: Trash2,
  },
];

export const PrivacyPolicyPage: React.FC<PrivacyPolicyPageProps> = ({ onBack }) => {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          How your local data is handled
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

      <section className="rounded-3xl bg-accent-100 dark:bg-accent-900 p-5 flex items-start gap-3.5">
        <ShieldCheck className="h-6 w-6 text-accent-700 dark:text-accent-300 shrink-0 mt-0.5" />
        <div>
          <h1 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            On-Device First Privacy
          </h1>
          <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]">
            Effective Date: November 20, 2026 · ALL IN ONE APP stores core user data locally in your browser/device application storage.
          </p>
        </div>
      </section>

      <div className="space-y-3.5">
        {SECTIONS.map(({ title, body, Icon }) => (
          <section
            key={title}
            className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06] flex items-start gap-3.5"
          >
            <div className="h-10 w-10 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-accent-600 dark:text-accent-300 flex items-center justify-center shrink-0">
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
                {title}
              </h2>
              <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]">
                {body}
              </p>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};
