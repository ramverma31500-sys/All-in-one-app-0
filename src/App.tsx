/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { AppUpdateModal } from './components/common/AppUpdateModal';
import { ScreenLightOverlay } from './components/common/ScreenLightOverlay';
import { NotificationEntryPrompt } from './components/common/NotificationEntryPrompt';
import { SplashScreen } from './components/common/SplashScreen';
import { AppHeader } from './components/layout/AppHeader';
import { BottomNav } from './components/layout/BottomNav';
import { QuickActionsSheet, QuickActionType } from './components/layout/QuickActionsSheet';
import { MiniPlayer } from './components/music/MiniPlayer';
import { MyMusicMiniPlayer } from './components/music/MyMusicMiniPlayer';
import { MyMusicNowPlayingModal } from './components/music/MyMusicNowPlayingModal';
import { NowPlayingModal } from './components/music/NowPlayingModal';
import { NameSetupScreen } from './components/onboarding/NameSetupScreen';
import { OnboardingFlow } from './components/onboarding/OnboardingFlow';
import { PermissionsSetupScreen } from './components/onboarding/PermissionsSetupScreen';
import { AudioPlayerProvider, useAudioPlayer } from './contexts/AudioPlayerContext';
import {
  BackNavigationProvider,
  useBackNavigation,
  useRegisterBackHandler,
} from './contexts/BackNavigationContext';
import { clearMyMusicLocalState, MyMusicProvider, useMyMusic } from './contexts/MyMusicContext';
import { TimeToolsProvider, useTimeTools } from './contexts/TimeToolsContext';
import { TimeAlertOverlay } from './components/time/TimeAlertOverlay';
import { useFlashlight } from './hooks/useFlashlight';
import { useOnlineStatus } from './hooks/useOnlineStatus';
import { useTheme } from './hooks/useTheme';
import { AllCalculatorPage } from './pages/AllCalculatorPage';
import { ColorStudioPage } from './pages/ColorStudioPage';
import { DashboardPage } from './pages/DashboardPage';
import { FancyTextPage } from './pages/FancyTextPage';
import { FlashlightPage } from './pages/FlashlightPage';
import { HomePage } from './pages/HomePage';
import { ILovePdfPage } from './pages/ILovePdfPage';
import { LiveClockPage } from './pages/LiveClockPage';
import { MusicPlayerPage } from './pages/MusicPlayerPage';
import { MyMusicPage } from './pages/MyMusicPage';
import { NotesPage } from './pages/NotesPage';
import { ProfilePage } from './pages/ProfilePage';
import { QrCodePage } from './pages/QrCodePage';
import { AboutAppPage } from './pages/profile/AboutAppPage';
import { AppVersionPage } from './pages/profile/AppVersionPage';
import { DownloadAppPage } from './pages/profile/DownloadAppPage';
import { EditProfilePage } from './pages/profile/EditProfilePage';
import { FaqPage } from './pages/profile/FaqPage';
import { HowToUsePage } from './pages/profile/HowToUsePage';
import { PrivacyPolicyPage } from './pages/profile/PrivacyPolicyPage';
import { RateAppPage } from './pages/profile/RateAppPage';
import { ResetAppPage } from './pages/profile/ResetAppPage';
import { ShareAppPage } from './pages/profile/ShareAppPage';
import { StorageDataPage } from './pages/profile/StorageDataPage';
import { TermsPage } from './pages/profile/TermsPage';
import { SettingsPage } from './pages/SettingsPage';
import { StatesPage } from './pages/StatesPage';
import { TimeToolsPage } from './pages/TimeToolsPage';
import { clearTypingHistory, TypingPage } from './pages/TypingPage';
import { AlarmClockPage } from './pages/time/AlarmClockPage';
import { StopwatchPage } from './pages/time/StopwatchPage';
import { TimerPage } from './pages/time/TimerPage';
import { WorldClockPage } from './pages/time/WorldClockPage';
import { VaultPage } from './pages/VaultPage';
import { VoiceRecorderPage } from './pages/VoiceRecorderPage';
import {
  AppUpdateCheckResult,
  checkForOnlineAppUpdate,
  getInstalledAppVersion,
} from './services/appUpdate';
import { dbService } from './services/db';
import { vaultDbService } from './services/vaultDb';
import { voiceRecorderDbService } from './services/voiceRecorderDb';
import {
  clearVaultPermissions,
  hasSeenEntryNotifPrompt,
  markEntryNotifPromptSeen,
} from './services/permissions';
import { preferencesService } from './services/preferences';
import {
  AppRoute,
  ClockFormat,
  NoteRecord,
  ThemeAccentId,
  ThemeMode,
  ThemeSoftness,
  UserPreferences,
} from './types/app';
import {
  getLocalNotificationPermission,
  requestLocalNotificationPermission,
} from './utils/timeAudio';

const SHORTCUT_ROUTES = new Set<AppRoute>([
  'home',
  'dashboard',
  'notes',
  'music',
  'my-music',
  'flashlight',
  'clock',
  'time-tools',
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
  'profile',
  'settings',
]);

const TimberCalculatorPage = React.lazy(() =>
  import('./pages/TimberCalculatorPage').then((m) => ({
    default: m.TimberCalculatorPage,
  }))
);

function getInitialRoute(): AppRoute {
  if (typeof window === 'undefined') return 'home';
  const param = new URLSearchParams(window.location.search).get('route') as AppRoute | null;
  if (param && SHORTCUT_ROUTES.has(param)) {
    return param;
  }
  return 'home';
}

const AppContent: React.FC = () => {
  const [showSplash, setShowSplash] = useState(true);
  const [prefs, setPrefs] = useState<UserPreferences>(() => preferencesService.getPreferences());
  const [activeRoute, setActiveRoute] = useState<AppRoute>(getInitialRoute);
  const [routeStack, setRouteStack] = useState<AppRoute[]>([getInitialRoute()]);
  const [notes, setNotes] = useState<NoteRecord[]>([]);
  const [quickSheetOpen, setQuickSheetOpen] = useState(false);
  const [selectedNoteId, setSelectedNoteId] = useState<string | null>(null);
  const [entryNotifPromptOpen, setEntryNotifPromptOpen] = useState(false);

  const isOnline = useOnlineStatus();
  const [installedVersion] = useState(() => getInstalledAppVersion());
  const [pendingUpdate, setPendingUpdate] = useState<
    Extract<AppUpdateCheckResult, { status: 'update-available' }> | null
  >(null);
  const [checkingUpdate, setCheckingUpdate] = useState(false);
  const lastUpdateCheckRef = React.useRef<number>(0);

  const resolvedTheme = useTheme(prefs.themeMode, prefs.themeAccent, prefs.themeSoftness);
  const flashlight = useFlashlight();
  const { currentSong, stopAndReset } = useAudioPlayer();
  const {
    currentTrack: myMusicTrack,
    isActiveMiniPlayer: isMyMusicMiniActive,
    stopMyMusic,
  } = useMyMusic();
  const { clearAllTimeToolsData } = useTimeTools();
  const { handlerCount, invokeTopHandler } = useBackNavigation();

  useRegisterBackHandler(quickSheetOpen, () => setQuickSheetOpen(false));
  useRegisterBackHandler(entryNotifPromptOpen, () => {
    markEntryNotifPromptSeen();
    setEntryNotifPromptOpen(false);
  });

  const activeRouteRef = React.useRef<AppRoute>(activeRoute);
  activeRouteRef.current = activeRoute;
  const routeStackRef = React.useRef<AppRoute[]>(routeStack);
  routeStackRef.current = routeStack;

  const handleNavigate = useCallback((route: AppRoute) => {
    if (activeRouteRef.current === route) return;
    activeRouteRef.current = route;
    setActiveRoute(route);
    setRouteStack((prev) => {
      if (route === 'home') {
        const next: AppRoute[] = ['home'];
        routeStackRef.current = next;
        return next;
      }
      if (prev.length >= 2 && prev[prev.length - 2] === route) {
        const next = prev.slice(0, -1);
        routeStackRef.current = next;
        return next;
      }
      const combined = [...prev, route];
      const next = combined.length > 30 ? combined.slice(combined.length - 30) : combined;
      routeStackRef.current = next;
      return next;
    });
  }, []);

  const handleBackNavigation = useCallback((): boolean => {
    if (invokeTopHandler()) {
      return true;
    }
    const stack = routeStackRef.current;
    if (stack.length > 1) {
      const nextStack = stack.slice(0, -1);
      const target = nextStack[nextStack.length - 1];
      activeRouteRef.current = target;
      routeStackRef.current = nextStack;
      setRouteStack(nextStack);
      setActiveRoute(target);
      return true;
    }
    return false;
  }, [invokeTopHandler]);

  const handleBackNavigationRef = React.useRef(handleBackNavigation);
  handleBackNavigationRef.current = handleBackNavigation;

  const totalNavDepth = Math.max(0, routeStack.length - 1) + handlerCount;
  const browserDepthRef = React.useRef(0);
  const ignorePopstateCountRef = React.useRef(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isNative = Boolean(
      (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean }; AndroidNative?: unknown })
        .Capacitor?.isNativePlatform?.() ||
        (window as unknown as { AndroidNative?: unknown }).AndroidNative
    );
    if (isNative) return;

    const currentBrowserDepth = browserDepthRef.current;
    if (totalNavDepth > currentBrowserDepth) {
      const diff = totalNavDepth - currentBrowserDepth;
      for (let i = 0; i < diff; i += 1) {
        window.history.pushState({ aioDepth: currentBrowserDepth + i + 1 }, '');
      }
      browserDepthRef.current = totalNavDepth;
    } else if (totalNavDepth < currentBrowserDepth) {
      const diff = currentBrowserDepth - totalNavDepth;
      browserDepthRef.current = totalNavDepth;
      ignorePopstateCountRef.current += diff;
      window.history.go(-diff);
    }
  }, [totalNavDepth]);

  useEffect(() => {
    const handlePopState = () => {
      const isNative = Boolean(
        (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean }; AndroidNative?: unknown })
          .Capacitor?.isNativePlatform?.() ||
          (window as unknown as { AndroidNative?: unknown }).AndroidNative
      );
      if (isNative) return;
      if (ignorePopstateCountRef.current > 0) {
        ignorePopstateCountRef.current -= 1;
        return;
      }
      browserDepthRef.current = Math.max(0, browserDepthRef.current - 1);
      handleBackNavigationRef.current();
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    let active = true;
    let handle: { remove: () => Promise<void> | void } | null = null;

    import('@capacitor/app')
      .then(({ App: CapApp }) => {
        if (!active) return;
        return CapApp.addListener('backButton', () => {
          const handled = handleBackNavigationRef.current();
          if (!handled) {
            void CapApp.exitApp();
          }
        }).then((res) => {
          if (active) {
            handle = res;
          } else if (res && typeof res.remove === 'function') {
            void res.remove();
          }
        });
      })
      .catch(() => {});

    return () => {
      active = false;
      if (handle && typeof handle.remove === 'function') {
        void handle.remove();
      }
    };
  }, []);

  const runOnlineUpdateCheck = useCallback(
    async (force = false) => {
      if (!installedVersion.isNativeOrBuiltApk) return;
      if (typeof navigator !== 'undefined' && !navigator.onLine) {
        setPendingUpdate(null);
        return;
      }
      const now = Date.now();
      if (!force && now - lastUpdateCheckRef.current < 30_000) return;
      lastUpdateCheckRef.current = now;
      setCheckingUpdate(true);
      try {
        const result = await checkForOnlineAppUpdate();
        if (result.status === 'update-available') {
          setPendingUpdate(result);
        } else {
          setPendingUpdate(null);
        }
      } finally {
        setCheckingUpdate(false);
      }
    },
    [installedVersion.isNativeOrBuiltApk]
  );

  useEffect(() => {
    if (!isOnline) {
      setPendingUpdate(null);
      return;
    }
    void runOnlineUpdateCheck(true);
  }, [isOnline, runOnlineUpdateCheck]);

  useEffect(() => {
    if (!installedVersion.isNativeOrBuiltApk) return;
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        if (!navigator.onLine) {
          setPendingUpdate(null);
        } else {
          void runOnlineUpdateCheck(false);
        }
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [installedVersion.isNativeOrBuiltApk, runOnlineUpdateCheck]);

  const isUpdateBlocked = Boolean(
    isOnline && pendingUpdate && installedVersion.isNativeOrBuiltApk
  );

  useEffect(() => {
    if (!isUpdateBlocked) return;
    document.querySelectorAll('audio').forEach((el) => {
      try {
        el.pause();
      } catch {
        // Ignore audio pause errors
      }
    });
  }, [isUpdateBlocked]);

  const refreshNotes = useCallback(async () => {
    try {
      const list = await dbService.getAllNotes();
      setNotes(list);
    } catch {
      // Ignore transient read errors
    }
  }, []);

  useEffect(() => {
    refreshNotes();
  }, [refreshNotes]);

  useEffect(() => {
    if (!prefs.onboardingCompleted || !prefs.permissionsCompleted || !prefs.userName) return;
    if (hasSeenEntryNotifPrompt()) return;
    if (getLocalNotificationPermission() !== 'default') return;

    let cancelled = false;
    void requestLocalNotificationPermission().then((res) => {
      if (cancelled) return;
      if (res === 'default' && !hasSeenEntryNotifPrompt()) {
        setEntryNotifPromptOpen(true);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [prefs.onboardingCompleted, prefs.permissionsCompleted, prefs.userName]);

  const handleCompleteOnboarding = () => {
    preferencesService.setOnboardingCompleted(true);
    setPrefs((p) => ({ ...p, onboardingCompleted: true }));
  };

  const handleCompletePermissions = () => {
    preferencesService.setPermissionsCompleted(true);
    markEntryNotifPromptSeen();
    setPrefs((p) => ({ ...p, permissionsCompleted: true }));
  };

  const handleNameSaved = async (name: string) => {
    preferencesService.setUserName(name);
    setPrefs((p) => ({ ...p, userName: name }));
    handleNavigate('home');
    await dbService.logActivity({
      type: 'profile',
      title: `Profile set up for ${name}`,
      detail: 'Saved locally on device',
    });
  };

  const handleUpdateName = async (name: string) => {
    preferencesService.setUserName(name);
    setPrefs((p) => ({ ...p, userName: name }));
    await dbService.logActivity({
      type: 'profile',
      title: 'Updated profile name',
      detail: name,
    });
  };

  const handleUpdateAvatar = (dataUrl: string) => {
    preferencesService.setAvatarDataUrl(dataUrl);
    setPrefs((p) => ({ ...p, avatarDataUrl: dataUrl }));
  };

  const handleChangeThemeMode = (themeMode: ThemeMode) => {
    preferencesService.setThemeMode(themeMode);
    setPrefs((p) => ({ ...p, themeMode }));
  };

  const handleChangeThemeAccent = (themeAccent: ThemeAccentId) => {
    preferencesService.setThemeAccent(themeAccent);
    setPrefs((p) => ({ ...p, themeAccent }));
  };

  const handleChangeThemeSoftness = (themeSoftness: ThemeSoftness) => {
    preferencesService.setThemeSoftness(themeSoftness);
    setPrefs((p) => ({ ...p, themeSoftness }));
  };

  const handleChangeClockFormat = (clockFormat: ClockFormat) => {
    preferencesService.setClockFormat(clockFormat);
    setPrefs((p) => ({ ...p, clockFormat }));
  };

  const handleSaveNote = async (note: NoteRecord) => {
    const exists = notes.some((n) => n.id === note.id);
    await dbService.saveNote(note);
    await refreshNotes();
    if (!exists) {
      await dbService.logActivity({
        type: 'note',
        title: `Created note "${note.title || 'Untitled Note'}"`,
        detail: 'Saved in IndexedDB',
      });
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    await dbService.deleteNote(noteId);
    await refreshNotes();
    await dbService.logActivity({
      type: 'note',
      title: 'Deleted a note',
      detail: 'Removed from device storage',
    });
  };

  const handleToggleFlashlight = async () => {
    const nextMode = await flashlight.toggle();
    await dbService.logActivity({
      type: 'flashlight',
      title: nextMode === 'off' ? 'Flashlight turned OFF' : `Flashlight ON (${nextMode === 'hardware' ? 'Torch' : 'Screen Light'})`,
      detail: nextMode === 'hardware' ? 'Hardware camera LED' : nextMode === 'screen' ? 'White-screen fallback' : 'Standby',
    });
    return nextMode;
  };

  const handleQuickAction = (_action: QuickActionType, targetRoute: AppRoute) => {
    setQuickSheetOpen(false);
    handleNavigate(targetRoute);
  };

  const handleClearAllAppData = async () => {
    flashlight.turnOff();
    stopAndReset();
    stopMyMusic();
    clearMyMusicLocalState();
    clearAllTimeToolsData();
    clearVaultPermissions();
    clearTypingHistory();
    try {
      [
        'aio_music_notif_ready',
        'all_in_one_saved_pdfs_v1',
        'aio_unit_conv_history_v1',
        'aio_qr_scan_history_v1',
        'aio_currency_pair_v1',
        'aio_audio_volume',
        'aio_my_music_manifest_v1',
        'aio_color_studio_favorites_v1',
      ].forEach((key) => localStorage.removeItem(key));
    } catch {
      // Ignore
    }
    await Promise.all([
      dbService.clearAllData(),
      vaultDbService.clearEntireVault(),
      voiceRecorderDbService.clearAllRecordings(),
    ]);
    preferencesService.clearAllPreferences();
    setNotes([]);
    setPrefs(preferencesService.getPreferences());
    handleNavigate('home');
  };

  const handleResetOnboarding = () => {
    preferencesService.setOnboardingCompleted(false);
    preferencesService.setPermissionsCompleted(false);
    setPrefs((p) => ({ ...p, onboardingCompleted: false, permissionsCompleted: false }));
  };

  const handleResetSettings = () => {
    preferencesService.resetSettingsOnly();
    setPrefs((p) => ({
      ...p,
      themeMode: 'light',
      themeAccent: 'lime',
      themeSoftness: 'normal',
      clockFormat: '12h',
    }));
  };

  const handleToggleGuideCompleted = (completed: boolean) => {
    preferencesService.setGuideCompleted(completed);
    setPrefs((p) => ({ ...p, guideCompleted: completed }));
  };

  const handleDeleteNotesBatch = async (noteIds: string[]) => {
    for (const id of noteIds) {
      await dbService.deleteNote(id);
    }
    await refreshNotes();
    await dbService.logActivity({
      type: 'note',
      title: `Deleted ${noteIds.length} ${noteIds.length === 1 ? 'note' : 'notes'}`,
      detail: 'Removed via Storage & Data',
    });
  };

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeRoute]);

  if (showSplash) {
    return <SplashScreen onFinished={() => setShowSplash(false)} />;
  }

  if (isUpdateBlocked && pendingUpdate) {
    return (
      <AppUpdateModal
        open={true}
        currentVersionName={pendingUpdate.currentVersionName}
        currentVersionCode={pendingUpdate.currentVersionCode}
        latestVersionName={pendingUpdate.latestVersionName}
        latestVersionCode={pendingUpdate.latestVersionCode}
        apkUrl={pendingUpdate.apkUrl}
        checking={checkingUpdate}
        onRecheck={() => void runOnlineUpdateCheck(true)}
      />
    );
  }

  if (!prefs.onboardingCompleted) {
    return <OnboardingFlow onComplete={handleCompleteOnboarding} />;
  }

  if (!prefs.permissionsCompleted) {
    return <PermissionsSetupScreen onComplete={handleCompletePermissions} />;
  }

  if (!prefs.userName) {
    return <NameSetupScreen onNameSaved={handleNameSaved} />;
  }

  const hasAnyMiniPlayer =
    (Boolean(currentSong) && !isMyMusicMiniActive) ||
    (Boolean(myMusicTrack) && isMyMusicMiniActive);
  const bottomPadding = hasAnyMiniPlayer ? 'pb-52 sm:pb-48' : 'pb-32';

  return (
    <div className="min-h-screen w-full bg-[#F4F5F2] dark:bg-[#0C0E0C] text-[#111311] dark:text-[#F4F6F3] transition-colors duration-200">
      <AppHeader
        activeRoute={activeRoute}
        userName={prefs.userName}
        avatarDataUrl={prefs.avatarDataUrl}
        flashlightMode={flashlight.mode}
        onToggleFlashlight={handleToggleFlashlight}
        onNavigate={handleNavigate}
      />

      <main className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-5 sm:pt-6 ${bottomPadding}`}>
        <AnimatePresence
          mode="wait"
          onExitComplete={() => {
            window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
          }}
        >
          <motion.div
            key={activeRoute}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
          >
            <ErrorBoundary key={`route-eb-${activeRoute}`}>
            {activeRoute === 'home' && (
              <HomePage
                userName={prefs.userName}
                clockFormat={prefs.clockFormat}
                notes={notes}
                onNavigate={handleNavigate}
                onSelectNote={(noteId) => {
                  setSelectedNoteId(noteId);
                  handleNavigate('notes');
                }}
              />
            )}

            {activeRoute === 'dashboard' && (
              <DashboardPage notes={notes} onNavigate={handleNavigate} />
            )}

            {activeRoute === 'notes' && (
              <NotesPage
                notes={notes}
                initialSelectedNoteId={selectedNoteId}
                onClearInitialSelection={() => setSelectedNoteId(null)}
                onSaveNote={handleSaveNote}
                onDeleteNote={handleDeleteNote}
              />
            )}

            {activeRoute === 'music' && <MusicPlayerPage />}

            {activeRoute === 'my-music' && <MyMusicPage />}

            {activeRoute === 'flashlight' && (
              <FlashlightPage
                mode={flashlight.mode}
                statusMessage={flashlight.statusMessage}
                onToggle={handleToggleFlashlight}
              />
            )}

            {activeRoute === 'clock' && (
              <LiveClockPage
                clockFormat={prefs.clockFormat}
                resolvedTheme={resolvedTheme}
                onChangeClockFormat={handleChangeClockFormat}
                onChangeThemeMode={handleChangeThemeMode}
              />
            )}

            {activeRoute === 'time-tools' && (
              <TimeToolsPage
                clockFormat={prefs.clockFormat}
                onNavigate={handleNavigate}
              />
            )}

            {activeRoute === 'time-stopwatch' && (
              <StopwatchPage onBack={() => handleNavigate('time-tools')} />
            )}

            {activeRoute === 'time-timer' && (
              <TimerPage onBack={() => handleNavigate('time-tools')} />
            )}

            {activeRoute === 'time-alarm' && (
              <AlarmClockPage
                clockFormat={prefs.clockFormat}
                onBack={() => handleNavigate('time-tools')}
              />
            )}

            {activeRoute === 'time-world-clock' && (
              <WorldClockPage
                clockFormat={prefs.clockFormat}
                onBack={() => handleNavigate('time-tools')}
              />
            )}

            {activeRoute === 'states' && <StatesPage />}

            {(activeRoute === 'timber-calculator' || activeRoute === 'timber-gallery') && (
              <React.Suspense
                fallback={
                  <div className="rounded-3xl bg-white dark:bg-[#151815] p-8 text-center text-sm font-semibold text-[#646A63] dark:text-[#9BA399]">
                    Loading Mass-Timber Explorer...
                  </div>
                }
              >
                <TimberCalculatorPage
                  initialView={activeRoute === 'timber-gallery' ? 'gallery' : 'calculator'}
                />
              </React.Suspense>
            )}

            {activeRoute === 'all-calculator' && <AllCalculatorPage />}

            {activeRoute === 'qr-code' && <QrCodePage />}

            {activeRoute === 'typing' && <TypingPage />}

            {activeRoute === 'fancy-text' && <FancyTextPage />}

            {activeRoute === 'color-studio' && <ColorStudioPage />}

            {activeRoute === 'voice-recorder' && <VoiceRecorderPage />}

            {activeRoute === 'ilovepdf' && <ILovePdfPage />}

            {activeRoute === 'vault' && (
              <VaultPage
                userName={prefs.userName}
                onExitVault={() => handleNavigate('home')}
              />
            )}

            {activeRoute === 'profile' && (
              <ProfilePage
                userName={prefs.userName}
                avatarDataUrl={prefs.avatarDataUrl}
                themeMode={prefs.themeMode}
                themeAccent={prefs.themeAccent}
                themeSoftness={prefs.themeSoftness}
                guideCompleted={prefs.guideCompleted}
                notes={notes}
                onChangeThemeMode={handleChangeThemeMode}
                onChangeThemeAccent={handleChangeThemeAccent}
                onChangeThemeSoftness={handleChangeThemeSoftness}
                onNavigate={handleNavigate}
              />
            )}

            {activeRoute === 'edit-profile' && (
              <EditProfilePage
                userName={prefs.userName}
                avatarDataUrl={prefs.avatarDataUrl}
                themeMode={prefs.themeMode}
                themeAccent={prefs.themeAccent}
                themeSoftness={prefs.themeSoftness}
                onUpdateName={handleUpdateName}
                onUpdateAvatar={handleUpdateAvatar}
                onChangeThemeMode={handleChangeThemeMode}
                onChangeThemeAccent={handleChangeThemeAccent}
                onChangeThemeSoftness={handleChangeThemeSoftness}
                onBack={() => handleNavigate('profile')}
              />
            )}

            {activeRoute === 'about' && (
              <AboutAppPage onBack={() => handleNavigate('profile')} />
            )}

            {activeRoute === 'version' && (
              <AppVersionPage onBack={() => handleNavigate('profile')} />
            )}

            {activeRoute === 'faq' && (
              <FaqPage onBack={() => handleNavigate('profile')} />
            )}

            {activeRoute === 'guide' && (
              <HowToUsePage
                guideCompleted={prefs.guideCompleted}
                onToggleGuideCompleted={handleToggleGuideCompleted}
                onBack={() => handleNavigate('profile')}
              />
            )}

            {activeRoute === 'privacy' && (
              <PrivacyPolicyPage onBack={() => handleNavigate('profile')} />
            )}

            {activeRoute === 'terms' && (
              <TermsPage onBack={() => handleNavigate('profile')} />
            )}

            {activeRoute === 'storage' && (
              <StorageDataPage
                notes={notes}
                onDeleteNotesBatch={handleDeleteNotesBatch}
                onClearAllAppData={handleClearAllAppData}
                onBack={() => handleNavigate('profile')}
              />
            )}

            {activeRoute === 'download-app' && (
              <DownloadAppPage onBack={() => handleNavigate('profile')} />
            )}

            {activeRoute === 'share' && (
              <ShareAppPage onBack={() => handleNavigate('profile')} />
            )}

            {activeRoute === 'rate' && (
              <RateAppPage onBack={() => handleNavigate('profile')} />
            )}

            {activeRoute === 'reset-app' && (
              <ResetAppPage
                onResetSettings={handleResetSettings}
                onResetOnboarding={handleResetOnboarding}
                onClearAllAppData={handleClearAllAppData}
                onBack={() => handleNavigate('profile')}
              />
            )}

            {activeRoute === 'settings' && (
              <SettingsPage
                themeMode={prefs.themeMode}
                themeAccent={prefs.themeAccent}
                themeSoftness={prefs.themeSoftness}
                clockFormat={prefs.clockFormat}
                onChangeThemeMode={handleChangeThemeMode}
                onChangeThemeAccent={handleChangeThemeAccent}
                onChangeThemeSoftness={handleChangeThemeSoftness}
                onChangeClockFormat={handleChangeClockFormat}
                onResetSettings={handleResetSettings}
                onOpenResetApp={() => handleNavigate('reset-app')}
                onBack={() => handleNavigate('home')}
              />
            )}
            </ErrorBoundary>
          </motion.div>
        </AnimatePresence>

        {/* Global Footer Branding on every page */}
        <footer className="w-full pt-10 pb-4 text-center border-t border-black/[0.04] dark:border-white/[0.06] mt-10">
          <p className="text-xs sm:text-sm font-extrabold tracking-wide text-[#646A63] dark:text-[#9BA399]">
            ALL IN ONE APP · MADE BY ❤️ DIPANSHU
          </p>
        </footer>
      </main>

      {/* Persistent Mini Music Players */}
      <MiniPlayer />
      <MyMusicMiniPlayer />

      {/* Full-Screen Now Playing Modals */}
      <NowPlayingModal />
      <MyMusicNowPlayingModal />

      {/* Bottom Navigation Bar */}
      <BottomNav
        activeRoute={activeRoute}
        quickActionsOpen={quickSheetOpen}
        onNavigate={handleNavigate}
        onToggleQuickActions={() => setQuickSheetOpen((prev) => !prev)}
      />

      {/* Quick Actions Bottom Sheet */}
      <QuickActionsSheet
        open={quickSheetOpen}
        onClose={() => setQuickSheetOpen(false)}
        onAction={handleQuickAction}
      />

      {/* Full-Screen White Screen Light Fallback */}
      <ScreenLightOverlay
        open={flashlight.isScreenLight}
        brightness={flashlight.screenBrightness}
        onBrightnessChange={flashlight.setScreenBrightness}
        onTurnOff={flashlight.turnOff}
      />

      {/* Global Ringing Alarm / Timer Alert Banner */}
      <TimeAlertOverlay />

      {/* App Entry Phone Notification Permission Prompt */}
      <NotificationEntryPrompt
        open={entryNotifPromptOpen}
        onResolved={() => {
          markEntryNotifPromptSeen();
          setEntryNotifPromptOpen(false);
        }}
        onDismiss={() => {
          markEntryNotifPromptSeen();
          setEntryNotifPromptOpen(false);
        }}
      />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <BackNavigationProvider>
        <AudioPlayerProvider>
          <MyMusicProvider>
            <TimeToolsProvider>
              <AppContent />
            </TimeToolsProvider>
          </MyMusicProvider>
        </AudioPlayerProvider>
      </BackNavigationProvider>
    </ErrorBoundary>
  );
}
