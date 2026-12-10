export interface AppVersionInfo {
  versionCode: number;
  versionName: string;
  githubRepo: string;
  isNativeOrBuiltApk: boolean;
}

export type AppUpdateCheckResult =
  | { status: 'offline' }
  | {
      status: 'up-to-date';
      currentVersionCode: number;
      currentVersionName: string;
      latestVersionCode: number;
      latestVersionName: string;
      apkUrl: string;
    }
  | {
      status: 'update-available';
      currentVersionCode: number;
      currentVersionName: string;
      latestVersionCode: number;
      latestVersionName: string;
      apkUrl: string;
      releasePageUrl: string;
      publishedAt?: string;
    };

const env =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};

const DEFAULT_REPO = 'ramverma31500-sys/All-in-one-app-0';

export function getInstalledAppVersion(): AppVersionInfo {
  const rawCode = Number(env.VITE_APP_VERSION_CODE || '10');
  const versionCode = Number.isFinite(rawCode) && rawCode > 0 ? rawCode : 10;
  const versionName = (env.VITE_APP_VERSION_NAME || '1.0.0').trim() || '1.0.0';
  const githubRepo = (env.VITE_GITHUB_REPO || DEFAULT_REPO).trim() || DEFAULT_REPO;

  let capacitorNative = false;
  if (typeof window !== 'undefined') {
    const cap = (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor;
    capacitorNative = Boolean(cap?.isNativePlatform?.());
  }

  return {
    versionCode,
    versionName,
    githubRepo,
    isNativeOrBuiltApk: env.VITE_ENABLE_APK_UPDATE_GATE === 'true' || capacitorNative,
  };
}

function parseVersionFromRelease(
  body: string | undefined,
  title: string | undefined
): { versionCode: number; versionName: string } {
  const codeMatch = body?.match(/versionCode\s*:\s*(\d+)/i);
  const nameMatch =
    body?.match(/versionName\s*:\s*([0-9]+\.[0-9]+(?:\.[0-9]+)?)/i) ||
    title?.match(/v?([0-9]+\.[0-9]+(?:\.[0-9]+)?)/i);

  return {
    versionCode: codeMatch ? Number(codeMatch[1]) : 0,
    versionName: nameMatch ? nameMatch[1] : '',
  };
}

export async function checkForOnlineAppUpdate(): Promise<AppUpdateCheckResult> {
  if (typeof navigator !== 'undefined' && !navigator.onLine) {
    return { status: 'offline' };
  }

  const info = getInstalledAppVersion();
  const apiUrl = `https://api.github.com/repos/${info.githubRepo}/releases/tags/latest`;
  const fallbackApkUrl = `https://github.com/${info.githubRepo}/releases/download/latest/ALL-IN-ONE-APP.apk`;
  const fallbackReleaseUrl = `https://github.com/${info.githubRepo}/releases/tag/latest`;

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 5000);

  try {
    const resp = await fetch(apiUrl, {
      cache: 'no-store',
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal: controller.signal,
    });

    if (!resp.ok) {
      return { status: 'offline' };
    }

    const release = (await resp.json()) as {
      name?: string;
      body?: string;
      html_url?: string;
      published_at?: string;
      assets?: { name?: string; browser_download_url?: string }[];
    };

    const parsed = parseVersionFromRelease(release.body, release.name);
    const apkAsset = release.assets?.find((a) =>
      (a.name || '').toLowerCase().endsWith('.apk')
    );
    const apkUrl = apkAsset?.browser_download_url || fallbackApkUrl;

    if (parsed.versionCode > info.versionCode) {
      return {
        status: 'update-available',
        currentVersionCode: info.versionCode,
        currentVersionName: info.versionName,
        latestVersionCode: parsed.versionCode,
        latestVersionName: parsed.versionName || `build ${parsed.versionCode}`,
        apkUrl,
        releasePageUrl: release.html_url || fallbackReleaseUrl,
        publishedAt: release.published_at,
      };
    }

    return {
      status: 'up-to-date',
      currentVersionCode: info.versionCode,
      currentVersionName: info.versionName,
      latestVersionCode: parsed.versionCode || info.versionCode,
      latestVersionName: parsed.versionName || info.versionName,
      apkUrl,
    };
  } catch {
    // Offline or network unreachable — let offline app run normally
    return { status: 'offline' };
  } finally {
    window.clearTimeout(timer);
  }
}
