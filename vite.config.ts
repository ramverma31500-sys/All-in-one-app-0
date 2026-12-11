import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';
import {VitePWA} from 'vite-plugin-pwa';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      VitePWA({
        registerType: 'autoUpdate',
        includeAssets: [],
        manifest: {
          id: '/',
          name: 'ALL IN ONE APP',
          short_name: 'ALL IN ONE',
          description:
            'Complete offline-first utility suite with My Music, Music Player, Notes, Fancy Text, Flashlight, Live Clock, Time Tools, QR Code, Typing Test, I LOVE PDF, Calculators, States Directory, and Private Vault.',
          theme_color: '#8ED134',
          background_color: '#F4F5F2',
          display: 'standalone',
          display_override: ['standalone', 'minimal-ui'],
          orientation: 'any',
          lang: 'en',
          dir: 'ltr',
          start_url: '/',
          scope: '/',
          categories: ['utilities', 'productivity', 'music'],
          prefer_related_applications: false,
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
            {
              src: '/icon.svg',
              sizes: 'any',
              type: 'image/svg+xml',
              purpose: 'any',
            },
          ],
          shortcuts: [
            {
              name: 'My Music',
              short_name: 'My Music',
              description: 'Play bundled offline songs',
              url: '/?route=my-music',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'Notes',
              short_name: 'Notes',
              description: 'Create and view offline notes',
              url: '/?route=notes',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'Fancy Text',
              short_name: 'Fancy Text',
              description: 'Generate 40 stylish Unicode fonts',
              url: '/?route=fancy-text',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
            {
              name: 'QR Code',
              short_name: 'QR Code',
              description: 'Generate and scan QR codes offline',
              url: '/?route=qr-code',
              icons: [{ src: '/pwa-192x192.png', sizes: '192x192', type: 'image/png' }],
            },
          ],
        },
        workbox: {
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/api\//, /^\/\.well-known\//, /\.apk(?:\?.*)?$/i],
          maximumFileSizeToCacheInBytes: 10 * 1024 * 1024,
          globPatterns: [
            '**/*.{js,css,html,ico,png,jpg,jpeg,webp,svg,woff,woff2,json}',
          ],
          globIgnores: [
            '**/node_modules/**/*',
            'sw.js',
            'workbox-*.js',
            'assets/aistudio/Screenshot_*.png',
            'pwa-192x192.png',
            'pwa-512x512.png',
            'pwa-maskable-512x512.png',
            'icon.svg',
          ],
          runtimeCaching: [
            {
              urlPattern: /\/(?:assets\/aistudio|music)\/.*\.(?:mp3|mp4|wav|m4a|aac|ogg|flac)(?:\?.*)?$/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'my-music-audio-cache',
                rangeRequests: true,
                expiration: {
                  maxEntries: 64,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /\/music\/library\.json(?:\?.*)?$/i,
              handler: 'StaleWhileRevalidate',
              options: {
                cacheName: 'my-music-manifest-cache',
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 10,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: process.env.DISABLE_HMR !== 'true',
          type: 'module',
        },
      }),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    build: {
      chunkSizeWarningLimit: 500,
      rolldownOptions: {
        output: {
          manualChunks: (id: string) => {
            const normalizedId = id.replace(/\\/g, '/');
            if (normalizedId.includes('/node_modules/')) {
              if (/\/node_modules\/(react|react-dom|react-is|scheduler)\//.test(normalizedId)) {
                return 'vendor-react';
              }
              if (
                /\/node_modules\/(recharts|victory-vendor|d3-|@reduxjs|redux|react-redux|immer|es-toolkit|reselect)/.test(
                  normalizedId
                )
              ) {
                return 'vendor-charts';
              }
              if (normalizedId.includes('/node_modules/jspdf/')) {
                return 'vendor-jspdf';
              }
              if (normalizedId.includes('/node_modules/html2canvas/')) {
                return 'vendor-html2canvas';
              }
              if (
                /\/node_modules\/(canvg|fflate|pako|dompurify|rgbcolor|stackblur-canvas)\//.test(
                  normalizedId
                )
              ) {
                return 'vendor-pdf-helpers';
              }
              if (
                /\/node_modules\/(motion|framer-motion|motion-dom|motion-utils)\//.test(
                  normalizedId
                )
              ) {
                return 'vendor-motion';
              }
              if (normalizedId.includes('/node_modules/lucide-react/')) {
                return 'vendor-icons';
              }
              if (/\/node_modules\/(qrcode|jsqr)\//.test(normalizedId)) {
                return 'vendor-qr';
              }
              if (normalizedId.includes('/node_modules/@capacitor/')) {
                return 'vendor-capacitor';
              }
              return 'vendor-misc';
            }
            if (normalizedId.includes('/src/data/indianStates')) {
              return 'data-states';
            }
            if (normalizedId.includes('/src/components/timber/PassiveEnvelopeDiagram')) {
              return 'feature-timber-diagram';
            }
            if (
              normalizedId.includes('/src/components/timber/TimberProjectGallery') ||
              normalizedId.includes('/src/data/timberGalleryProjects')
            ) {
              return 'feature-timber-gallery';
            }
            if (normalizedId.includes('/src/pages/TimberCalculatorPage')) {
              return 'feature-timber';
            }
            if (
              normalizedId.includes('/src/pages/ILovePdfPage') ||
              normalizedId.includes('/src/pages/QrCodePage') ||
              normalizedId.includes('/src/pages/AllCalculatorPage')
            ) {
              return 'feature-tools';
            }
            if (
              normalizedId.includes('/src/pages/VaultPage') ||
              normalizedId.includes('/src/pages/TypingPage') ||
              normalizedId.includes('/src/pages/NotesPage')
            ) {
              return 'feature-productivity';
            }
            if (
              normalizedId.includes('/src/pages/MusicPlayerPage') ||
              normalizedId.includes('/src/pages/MyMusicPage') ||
              normalizedId.includes('/src/components/music/')
            ) {
              return 'feature-music';
            }
            if (
              normalizedId.includes('/src/pages/profile/') ||
              normalizedId.includes('/src/pages/ProfilePage') ||
              normalizedId.includes('/src/pages/SettingsPage')
            ) {
              return 'feature-profile';
            }
            return undefined;
          },
        },
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
