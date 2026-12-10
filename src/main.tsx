import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './hooks/usePWAInstall';
import App from './App.tsx';
import './index.css';

const isNativeAppRuntime =
  typeof window !== 'undefined' &&
  Boolean(
    (window as unknown as { Capacitor?: { isNativePlatform?: () => boolean } }).Capacitor?.isNativePlatform?.() ||
      (window as unknown as { AndroidNative?: unknown }).AndroidNative
  );

// Remove any host-injected "Powered by Netlify" floating badge/drawer outside #root on web hosts
function stripInjectedHostOverlays() {
  const root = document.getElementById('root');
  if (!document.body) return;

  const isInjectedNetlifyNode = (el: Element): boolean => {
    if (el === root || (root && root.contains(el))) return false;
    const tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'LINK' || tag === 'META') return false;

    const id = (el.id || '').toLowerCase();
    const cls = typeof el.className === 'string' ? el.className.toLowerCase() : '';
    const href = (el.getAttribute('href') || '').toLowerCase();
    const src = (el.getAttribute('src') || '').toLowerCase();
    if (
      id.includes('netlify') ||
      cls.includes('netlify') ||
      href.includes('netlify.com') ||
      src.includes('netlify')
    ) {
      return true;
    }

    const text = (el.textContent || '').toLowerCase();
    return text.includes('powered by netlify');
  };

  document.querySelectorAll('body > *').forEach((child) => {
    if (isInjectedNetlifyNode(child)) {
      child.remove();
    }
  });
}

if (!isNativeAppRuntime && typeof document !== 'undefined' && document.body) {
  stripInjectedHostOverlays();
  let scheduled = false;
  const observer = new MutationObserver((mutations) => {
    const hasAdded = mutations.some((m) => m.addedNodes.length > 0);
    if (!hasAdded || scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      stripInjectedHostOverlays();
    });
  });
  observer.observe(document.body, { childList: true, subtree: false });
}

if (isNativeAppRuntime) {
  // Native Capacitor APK already bundles all web assets locally on disk.
  // Skipping & unregistering the PWA Service Worker eliminates startup I/O lag on phones and tablets.
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    void navigator.serviceWorker
      .getRegistrations()
      .then((regs) => Promise.all(regs.map((r) => r.unregister())))
      .catch(() => {});
  }
} else {
  // Register offline Service Worker for web/PWA installations without wiping IndexedDB or LocalStorage
  registerSW({
    immediate: true,
    onOfflineReady() {
      // App assets cached for offline launch
    },
  });
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
