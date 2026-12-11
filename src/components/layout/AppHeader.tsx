import React, { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  ArrowLeft,
  Flashlight,
  Settings,
  Wifi,
  WifiOff,
  X,
} from 'lucide-react';
import { FlashlightMode } from '../../hooks/useFlashlight';
import { useRegisterBackHandler } from '../../contexts/BackNavigationContext';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';
import { AppRoute } from '../../types/app';
import { PWAInstallButton } from '../common/PWAInstallButton';

interface AppHeaderProps {
  activeRoute: AppRoute;
  userName: string;
  avatarDataUrl: string;
  flashlightMode: FlashlightMode;
  onToggleFlashlight: () => Promise<FlashlightMode>;
  onNavigate: (route: AppRoute) => void;
}

const ROUTE_TITLES: Record<AppRoute, string> = {
  home: 'ALL IN ONE APP',
  dashboard: 'Dashboard',
  notes: 'Notes',
  music: 'Music Player',
  'my-music': 'My Music',
  flashlight: 'Flashlight',
  clock: 'Live Clock',
  'time-tools': 'Time Tools',
  'time-stopwatch': 'Stopwatch',
  'time-timer': 'Timer',
  'time-alarm': 'Alarm Clock',
  'time-world-clock': 'World Clock',
  states: 'Indian States',
  'timber-calculator': 'Timber Calculator',
  'timber-gallery': 'Timber Gallery',
  'all-calculator': 'ALL Calculator',
  'qr-code': 'QR Code',
  typing: 'Typing Test',
  'fancy-text': 'Fancy Text',
  'color-studio': 'Color Studio',
  'voice-recorder': 'Voice Recorder Pro',
  ilovepdf: 'I LOVE PDF',
  vault: 'Private Vault',
  profile: 'Profile',
  settings: 'Settings',
  'edit-profile': 'Edit Profile',
  about: 'About App',
  version: 'App Version',
  faq: 'FAQ',
  guide: 'How to Use',
  privacy: 'Privacy Policy',
  terms: 'Terms & Conditions',
  storage: 'Storage & Data',
  'download-app': 'Download App',
  share: 'Share App',
  rate: 'Rate App',
  'reset-app': 'Reset App',
};

const TIME_TOOLS_SUB_ROUTES = new Set<AppRoute>([
  'time-stopwatch',
  'time-timer',
  'time-alarm',
  'time-world-clock',
]);

const PROFILE_SUB_ROUTES = new Set<AppRoute>([
  'edit-profile',
  'about',
  'version',
  'faq',
  'guide',
  'privacy',
  'terms',
  'storage',
  'download-app',
  'share',
  'rate',
  'reset-app',
]);

const SUB_ROUTES = new Set<AppRoute>([
  'my-music',
  'flashlight',
  'clock',
  'time-tools',
  ...TIME_TOOLS_SUB_ROUTES,
  'states',
  'timber-calculator',
  'timber-gallery',
  'all-calculator',
  'qr-code',
  'typing',
  'fancy-text',
  'color-studio',
  'voice-recorder',
  'ilovepdf',
  'vault',
  'settings',
  ...PROFILE_SUB_ROUTES,
]);

export const AppHeader: React.FC<AppHeaderProps> = ({
  activeRoute,
  userName,
  avatarDataUrl,
  flashlightMode,
  onToggleFlashlight,
  onNavigate,
}) => {
  const [flashPanelOpen, setFlashPanelOpen] = useState(false);
  useRegisterBackHandler(flashPanelOpen, () => setFlashPanelOpen(false));
  const [isScrolled, setIsScrolled] = useState(() =>
    typeof window !== 'undefined' ? window.scrollY > 12 : false
  );
  const isOnline = useOnlineStatus();
  const panelContainerRef = useRef<HTMLDivElement | null>(null);
  const [isScrollable, setIsScrollable] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const smoothScrollY = useSpring(scrollY, {
    stiffness: 340,
    damping: 36,
    mass: 0.5,
  });
  const headerHeight = useTransform(smoothScrollY, [0, 80], [68, 50]);
  const headerPaddingY = useTransform(smoothScrollY, [0, 80], [10, 4]);
  const contentScale = useTransform(smoothScrollY, [0, 80], [1, 0.96]);
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 32,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const next = latest > 12;
    if (next !== isScrolled) {
      setIsScrolled(next);
    }
  });

  const isFlashOn = flashlightMode !== 'off';
  const showBack = SUB_ROUTES.has(activeRoute);

  const initials =
    userName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('') || 'U';

  // Close compact flashlight panel and re-evaluate scroll state cleanly for the new page
  useEffect(() => {
    setFlashPanelOpen(false);
    setIsScrolled(false);
    setIsScrollable(false);
  }, [activeRoute]);

  useEffect(() => {
    let rafId = 0;
    const checkScrollable = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const doc = document.documentElement;
        const next = doc.scrollHeight - window.innerHeight > 24;
        setIsScrollable((prev) => (prev === next ? prev : next));
      });
    };
    const t1 = window.setTimeout(checkScrollable, 80);
    const t2 = window.setTimeout(checkScrollable, 320);
    const observer = new ResizeObserver(checkScrollable);
    observer.observe(document.body);
    window.addEventListener('resize', checkScrollable);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      observer.disconnect();
      window.removeEventListener('resize', checkScrollable);
    };
  }, [activeRoute]);

  useEffect(() => {
    if (!flashPanelOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (
        panelContainerRef.current &&
        !panelContainerRef.current.contains(e.target as Node)
      ) {
        setFlashPanelOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [flashPanelOpen]);

  return (
    <motion.header
      initial={false}
      animate={{
        boxShadow: isScrolled
          ? '0 8px 28px rgba(0, 0, 0, 0.08)'
          : '0 0px 0px rgba(0, 0, 0, 0)',
      }}
      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 z-30 w-full pt-safe backdrop-blur-md transition-colors duration-200 border-b ${
        isScrolled
          ? 'bg-[#F4F5F2]/85 dark:bg-[#0C0E0C]/85 border-black/[0.08] dark:border-white/[0.1]'
          : 'bg-[#F4F5F2]/92 dark:bg-[#0C0E0C]/92 border-black/[0.04] dark:border-white/[0.06]'
      }`}
    >
      <motion.div
        style={{
          height: headerHeight,
          paddingTop: headerPaddingY,
          paddingBottom: headerPaddingY,
        }}
        className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3"
      >
        {/* Left Zone: Brand or Back + Page Title */}
        <motion.div
          style={{ scale: contentScale }}
          className="origin-left flex items-center gap-2.5 min-w-0"
        >
          {showBack ? (
            <button
              type="button"
              onClick={() =>
                onNavigate(
                  PROFILE_SUB_ROUTES.has(activeRoute)
                    ? 'profile'
                    : TIME_TOOLS_SUB_ROUTES.has(activeRoute)
                      ? 'time-tools'
                      : 'home'
                )
              }
              aria-label={
                PROFILE_SUB_ROUTES.has(activeRoute)
                  ? 'Back to Profile'
                  : TIME_TOOLS_SUB_ROUTES.has(activeRoute)
                    ? 'Back to Time Tools'
                    : 'Back to Home'
              }
              className="h-10 w-10 rounded-full bg-white/90 dark:bg-[#151815]/90 border border-black/[0.06] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] flex items-center justify-center shadow-sm hover:bg-[#EAECE6] dark:hover:bg-[#1E221D] active:scale-95 transition shrink-0"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label="ALL IN ONE APP Home"
              className="h-9 w-9 rounded-xl bg-[#111311] dark:bg-accent-300 flex items-center justify-center shadow-sm shrink-0 active:scale-95 transition"
            >
              <span className="h-3.5 w-3.5 rounded-sm bg-accent-300 dark:bg-[#111311]" />
            </button>
          )}

          <span className="text-base sm:text-lg font-extrabold tracking-tight text-[#111311] dark:text-[#F4F6F3] truncate whitespace-nowrap">
            {ROUTE_TITLES[activeRoute]}
          </span>
        </motion.div>

        {/* Right Zone: Connectivity + Flashlight + Settings + Profile */}
        <motion.div
          ref={panelContainerRef}
          style={{ scale: contentScale }}
          className="origin-right relative flex items-center gap-1.5 sm:gap-2 shrink-0"
        >
          <div
            className={`${
              isOnline ? 'hidden sm:inline-flex' : 'inline-flex'
            } items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold ${
              isOnline
                ? 'text-[#646A63] dark:text-[#9BA399]'
                : 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-500/20'
            }`}
            title={isOnline ? 'Connected to network' : 'Working offline from device cache'}
          >
            {isOnline ? (
              <Wifi className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300" />
            ) : (
              <WifiOff className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
            )}
            <span className={isOnline ? 'hidden md:inline' : 'inline'}>
              {isOnline ? 'Online' : 'Offline'}
            </span>
          </div>

          <PWAInstallButton variant="header" />

          <button
            type="button"
            onClick={() => setFlashPanelOpen((v) => !v)}
            aria-label="Toggle quick flashlight panel"
            aria-expanded={flashPanelOpen}
            className={`h-10 w-10 rounded-full flex items-center justify-center shadow-sm border transition active:scale-95 ${
              isFlashOn
                ? 'bg-accent-300 border-accent-400 text-[#111311]'
                : 'bg-white/90 dark:bg-[#151815]/90 border-black/[0.06] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#1E221D]'
            }`}
          >
            <Flashlight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('settings')}
            aria-label="Open Settings"
            className={`h-10 w-10 rounded-full flex items-center justify-center shadow-sm border transition active:scale-95 ${
              activeRoute === 'settings'
                ? 'bg-accent-300 border-accent-400 text-[#111311]'
                : 'bg-white/90 dark:bg-[#151815]/90 border-black/[0.06] dark:border-white/[0.08] text-[#111311] dark:text-[#F4F6F3] hover:bg-[#EAECE6] dark:hover:bg-[#1E221D]'
            }`}
          >
            <Settings className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => onNavigate('profile')}
            aria-label="Open Profile"
            className={`h-10 w-10 rounded-full overflow-hidden bg-[#111311] dark:bg-accent-300 text-white dark:text-[#111311] font-bold text-xs flex items-center justify-center shadow-sm border-2 transition active:scale-95 ${
              activeRoute === 'profile'
                ? 'border-accent-400 ring-2 ring-accent-300/40'
                : 'border-white dark:border-[#151815]'
            }`}
          >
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
          </button>

          {/* Compact Flashlight Control Panel */}
          <AnimatePresence>
            {flashPanelOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.94, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -6 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="absolute right-0 top-12 z-50 w-72 rounded-3xl bg-white/95 dark:bg-[#151815]/95 backdrop-blur-md p-4 shadow-2xl border border-black/10 dark:border-white/10"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`h-3 w-3 rounded-full transition-colors ${
                        isFlashOn ? 'bg-accent-400' : 'bg-zinc-400 dark:bg-zinc-600'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-sm font-bold text-[#111311] dark:text-[#F4F6F3]">
                      Flashlight Control
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFlashPanelOpen(false)}
                    aria-label="Close flashlight panel"
                    className="h-8 w-8 rounded-full flex items-center justify-center text-[#646A63] hover:bg-black/5 dark:hover:bg-white/10"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-1.5 text-xs text-[#646A63] dark:text-[#9BA399]">
                  {flashlightMode === 'hardware'
                    ? 'Status: Hardware torch is ON'
                    : flashlightMode === 'screen'
                      ? 'Status: Screen Light is ON (fallback)'
                      : 'Status: Flashlight is OFF'}
                </p>

                <div className="mt-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onToggleFlashlight}
                    className={`flex-1 min-h-[42px] rounded-2xl text-sm font-bold transition active:scale-[0.98] ${
                      isFlashOn
                        ? 'bg-accent-400 text-[#111311]'
                        : 'bg-[#111311] dark:bg-[#222721] text-white'
                    }`}
                  >
                    {isFlashOn ? 'Turn OFF' : 'Turn ON'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashPanelOpen(false);
                      onNavigate('flashlight');
                    }}
                    className="min-h-[42px] px-3.5 rounded-2xl bg-[#F4F5F2] dark:bg-[#1E221D] text-xs font-semibold text-[#111311] dark:text-[#F4F6F3] hover:opacity-85 transition"
                  >
                    Full Page
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>

      {/* Slim Lime-Green Scroll Depth Progress Bar (Computer size only) */}
      <div
        aria-hidden="true"
        className={`hidden lg:block h-[2.5px] w-full bg-black/[0.04] dark:bg-white/[0.06] overflow-hidden transition-opacity duration-200 ${
          isScrollable ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-accent-400 via-accent-300 to-accent-600"
          style={{ scaleX: smoothProgress }}
        />
      </div>
    </motion.header>
  );
};
