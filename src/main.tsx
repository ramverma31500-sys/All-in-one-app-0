import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';
import './hooks/usePWAInstall';
import App from './App.tsx';
import './index.css';

// Remove any host-injected "Powered by Netlify" floating badge/drawer outside #root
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
    const text = (el.textContent || '').toLowerCase();
    const shadowText = (el.shadowRoot?.textContent || '').toLowerCase();

    return (
      id.includes('netlify') ||
      cls.includes('netlify') ||
      href.includes('netlify.com') ||
      src.includes('netlify') ||
      text.includes('powered by netlify') ||
      shadowText.includes('powered by netlify')
    );
  };

  document.querySelectorAll('body > *').forEach((child) => {
    if (isInjectedNetlifyNode(child)) {
      child.remove();
    }
  });
}

if (typeof document !== 'undefined' && document.body) {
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

// Register offline Service Worker without wiping IndexedDB or LocalStorage user data
registerSW({
  immediate: true,
  onOfflineReady() {
    // App assets cached for offline launch
  },
});

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);

