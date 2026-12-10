import React from 'react';
import { ArrowLeft, FileCheck2 } from 'lucide-react';

interface TermsPageProps {
  onBack: () => void;
}

const TERMS = [
  {
    title: '1. App Usage Rules',
    body: 'ALL IN ONE APP is provided as a personal offline-first utility and entertainment application. You agree to use the Music Player, Notes, Flashlight, Live Clock, and States directory lawfully and only with audio files or content you have the right to store and play on your device.',
  },
  {
    title: '2. User Responsibility',
    body: 'You are responsible for managing the files and notes you store inside the app. Because ALL IN ONE APP does not maintain remote cloud backups, you should keep separate copies of important audio files or critical notes outside the browser.',
  },
  {
    title: '3. Local Data Limitations',
    body: 'All notes, imported audio tracks, and preferences reside inside your browser/device LocalStorage and IndexedDB. Clearing browser site data, uninstalling the app, switching browsers, or operating system storage cleanup can permanently remove locally stored items.',
  },
  {
    title: '4. Device Compatibility',
    body: 'Hardware-dependent features—such as rear camera LED flashlight control and specific audio codecs (MP3, WAV, M4A, AAC, OGG)—depend on your device hardware, operating system, and browser capabilities.',
  },
  {
    title: '5. Feature Availability',
    body: 'When hardware torch control is unavailable or permission is declined, the Flashlight module provides an adjustable white Screen Light fallback. Offline caching requires at least one initial load in a browser supporting Service Workers.',
  },
  {
    title: '6. Disclaimer',
    body: 'ALL IN ONE APP is provided "as is" without warranties of uninterrupted operation or permanent browser storage retention. To the extent permitted by applicable law, the developers are not liable for accidental data loss caused by browser cache clearing or device failures.',
  },
];

export const TermsPage: React.FC<TermsPageProps> = ({ onBack }) => {
  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-[#646A63] dark:text-[#9BA399]">
          Usage guidelines and local storage terms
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

      <section className="rounded-3xl bg-white dark:bg-[#151815] p-5 shadow-sm border border-black/[0.04] dark:border-white/[0.06] flex items-center gap-3.5">
        <div className="h-11 w-11 rounded-2xl bg-accent-100 dark:bg-accent-900 text-accent-700 dark:text-accent-300 flex items-center justify-center shrink-0">
          <FileCheck2 className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
            Terms &amp; Conditions
          </h1>
          <p className="text-xs text-[#646A63] dark:text-[#9BA399]">
            ALL IN ONE APP · Version 1.0.0 · Last Updated November 20, 2026
          </p>
        </div>
      </section>

      <div className="rounded-3xl bg-white dark:bg-[#151815] divide-y divide-black/[0.05] dark:divide-white/[0.06] shadow-[0_6px_24px_rgba(0,0,0,0.04)] border border-black/[0.04] dark:border-white/[0.06]">
        {TERMS.map((item) => (
          <section key={item.title} className="p-5">
            <h2 className="text-sm sm:text-base font-extrabold text-[#111311] dark:text-[#F4F6F3]">
              {item.title}
            </h2>
            <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#4B514A] dark:text-[#B8BFB6]">
              {item.body}
            </p>
          </section>
        ))}
      </div>
    </div>
  );
};
