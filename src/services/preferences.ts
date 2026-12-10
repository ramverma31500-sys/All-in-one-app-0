import {
  ClockFormat,
  ThemeAccentId,
  ThemeMode,
  ThemeSoftness,
  UserPreferences,
} from '../types/app';

const VALID_ACCENTS = new Set<ThemeAccentId>([
  'lime',
  'mint',
  'sky',
  'lavender',
  'peach',
  'rose',
  'amber',
  'teal',
]);

const KEYS = {
  ONBOARDING_COMPLETED: 'aio_onboarding_completed',
  PERMISSIONS_COMPLETED: 'aio_permissions_completed',
  USER_NAME: 'aio_user_name',
  AVATAR: 'aio_user_avatar',
  THEME: 'aio_theme_mode',
  THEME_ACCENT: 'aio_theme_accent',
  THEME_SOFTNESS: 'aio_theme_softness',
  CLOCK_FORMAT: 'aio_clock_format',
  GUIDE_COMPLETED: 'aio_guide_completed',
  LOCAL_FEEDBACK: 'aio_local_feedback',
} as const;

export interface LocalFeedback {
  rating: number;
  comment: string;
  savedAt: number;
}

export const preferencesService = {
  getPreferences(): UserPreferences {
    try {
      const onboardingCompleted = localStorage.getItem(KEYS.ONBOARDING_COMPLETED) === 'true';
      const permissionsCompleted = localStorage.getItem(KEYS.PERMISSIONS_COMPLETED) === 'true';
      const userName = localStorage.getItem(KEYS.USER_NAME) || '';
      const avatarDataUrl = localStorage.getItem(KEYS.AVATAR) || '';
      const rawTheme = localStorage.getItem(KEYS.THEME);
      const themeMode: ThemeMode =
        rawTheme === 'light' || rawTheme === 'dark' || rawTheme === 'system' ? rawTheme : 'light';
      const rawAccent = localStorage.getItem(KEYS.THEME_ACCENT) as ThemeAccentId | null;
      const themeAccent: ThemeAccentId =
        rawAccent && VALID_ACCENTS.has(rawAccent) ? rawAccent : 'lime';
      const rawSoftness = localStorage.getItem(KEYS.THEME_SOFTNESS);
      const themeSoftness: ThemeSoftness = rawSoftness === 'soft' ? 'soft' : 'normal';
      const rawClock = localStorage.getItem(KEYS.CLOCK_FORMAT);
      const clockFormat: ClockFormat = rawClock === '24h' ? '24h' : '12h';
      const guideCompleted = localStorage.getItem(KEYS.GUIDE_COMPLETED) === 'true';

      return {
        onboardingCompleted,
        permissionsCompleted,
        userName,
        avatarDataUrl,
        themeMode,
        themeAccent,
        themeSoftness,
        clockFormat,
        guideCompleted,
      };
    } catch {
      return {
        onboardingCompleted: false,
        permissionsCompleted: false,
        userName: '',
        avatarDataUrl: '',
        themeMode: 'light',
        themeAccent: 'lime',
        themeSoftness: 'normal',
        clockFormat: '12h',
        guideCompleted: false,
      };
    }
  },

  setOnboardingCompleted(value: boolean) {
    localStorage.setItem(KEYS.ONBOARDING_COMPLETED, value ? 'true' : 'false');
  },

  setPermissionsCompleted(value: boolean) {
    localStorage.setItem(KEYS.PERMISSIONS_COMPLETED, value ? 'true' : 'false');
  },

  setUserName(name: string) {
    localStorage.setItem(KEYS.USER_NAME, name.trim());
  },

  setAvatarDataUrl(dataUrl: string) {
    if (!dataUrl) {
      localStorage.removeItem(KEYS.AVATAR);
    } else {
      localStorage.setItem(KEYS.AVATAR, dataUrl);
    }
  },

  setThemeMode(mode: ThemeMode) {
    localStorage.setItem(KEYS.THEME, mode);
  },

  setThemeAccent(accent: ThemeAccentId) {
    localStorage.setItem(KEYS.THEME_ACCENT, accent);
  },

  setThemeSoftness(softness: ThemeSoftness) {
    localStorage.setItem(KEYS.THEME_SOFTNESS, softness);
  },

  setClockFormat(format: ClockFormat) {
    localStorage.setItem(KEYS.CLOCK_FORMAT, format);
  },

  setGuideCompleted(value: boolean) {
    localStorage.setItem(KEYS.GUIDE_COMPLETED, value ? 'true' : 'false');
  },

  getLocalFeedback(): LocalFeedback | null {
    try {
      const raw = localStorage.getItem(KEYS.LOCAL_FEEDBACK);
      if (!raw) return null;
      return JSON.parse(raw) as LocalFeedback;
    } catch {
      return null;
    }
  },

  saveLocalFeedback(feedback: LocalFeedback) {
    localStorage.setItem(KEYS.LOCAL_FEEDBACK, JSON.stringify(feedback));
  },

  resetSettingsOnly() {
    localStorage.setItem(KEYS.THEME, 'light');
    localStorage.setItem(KEYS.THEME_ACCENT, 'lime');
    localStorage.setItem(KEYS.THEME_SOFTNESS, 'normal');
    localStorage.setItem(KEYS.CLOCK_FORMAT, '12h');
  },

  clearAllPreferences() {
    Object.values(KEYS).forEach((k) => localStorage.removeItem(k));
  },
};
