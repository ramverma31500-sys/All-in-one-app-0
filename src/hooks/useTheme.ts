import { useEffect, useState } from 'react';
import { getThemeAccentTokens } from '../data/themeColors';
import { ThemeAccentId, ThemeMode, ThemeSoftness } from '../types/app';

export function useTheme(
  themeMode: ThemeMode,
  themeAccent: ThemeAccentId = 'lime',
  themeSoftness: ThemeSoftness = 'normal'
) {
  const [resolvedTheme, setResolvedTheme] = useState<'light' | 'dark'>(() => {
    if (themeMode === 'dark') return 'dark';
    if (themeMode === 'light') return 'light';
    return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'dark'
      : 'light';
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const apply = () => {
      const isDark =
        themeMode === 'dark' || (themeMode === 'system' && mediaQuery.matches);
      const next = isDark ? 'dark' : 'light';
      setResolvedTheme(next);
      document.documentElement.classList.toggle('dark', isDark);

      const tokens = getThemeAccentTokens(themeAccent, themeSoftness);
      const rootStyle = document.documentElement.style;
      rootStyle.setProperty('--aio-accent-50', tokens[50]);
      rootStyle.setProperty('--aio-accent-100', tokens[100]);
      rootStyle.setProperty('--aio-accent-200', tokens[200]);
      rootStyle.setProperty('--aio-accent-300', tokens[300]);
      rootStyle.setProperty('--aio-accent-400', tokens[400]);
      rootStyle.setProperty('--aio-accent-500', tokens[500]);
      rootStyle.setProperty('--aio-accent-600', tokens[600]);
      rootStyle.setProperty('--aio-accent-700', tokens[700]);
      rootStyle.setProperty('--aio-accent-900', tokens[900]);
      rootStyle.setProperty('--aio-accent-950', tokens[950]);
      rootStyle.setProperty('--aio-accent-shadow', tokens.shadowRgba);

      const metaThemeColor = document.querySelector('meta[name="theme-color"]');
      if (metaThemeColor) {
        metaThemeColor.setAttribute('content', isDark ? '#0C0E0C' : tokens[400]);
      }
    };

    apply();

    if (themeMode === 'system') {
      mediaQuery.addEventListener('change', apply);
      return () => mediaQuery.removeEventListener('change', apply);
    }
  }, [themeMode, themeAccent, themeSoftness]);

  return resolvedTheme;
}
