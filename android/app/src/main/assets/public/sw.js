/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-ac16b6cd'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "manifest.json",
    "revision": "5964b21732a90f00cbf8769049a95c1e"
  }, {
    "url": "index.html",
    "revision": "67a97d74edf2fd3b24f063cab61eae4c"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "850bc42490d0dcd9ad4eed2538a31f85"
  }, {
    "url": "src/assets/images/zurich_timber_exterior_1796800663345.jpg",
    "revision": "bf52d9f9d794cb9cd956857319dd919a"
  }, {
    "url": "src/assets/images/zurich_timber_envelope_1796800663375.jpg",
    "revision": "ba9ab5b81b91b48a12f68672c272811f"
  }, {
    "url": "src/assets/images/portland_timber_exterior_1796800663020.jpg",
    "revision": "661381a60d43b0cd7cf99b742bbce6d1"
  }, {
    "url": "src/assets/images/portland_timber_atrium_1796800663118.jpg",
    "revision": "081de8359940129fe46da76e9c542613"
  }, {
    "url": "music/library.json",
    "revision": "5ad56c07ce0fbb01c1bedaac21dddc3a"
  }, {
    "url": "assets/zurich_timber_exterior_1796800663345-CJnrZjk4.jpg",
    "revision": null
  }, {
    "url": "assets/zurich_timber_envelope_1796800663375-1Xx-HEMl.jpg",
    "revision": null
  }, {
    "url": "assets/vendor-react-tnAlw5NB.js",
    "revision": null
  }, {
    "url": "assets/vendor-pdf-helpers-0ncLMxC4.js",
    "revision": null
  }, {
    "url": "assets/vendor-motion-BKnW0cHC.js",
    "revision": null
  }, {
    "url": "assets/vendor-misc-CmO5gQsc.js",
    "revision": null
  }, {
    "url": "assets/vendor-jspdf-wv1-WmbX.js",
    "revision": null
  }, {
    "url": "assets/vendor-icons-D-tcfHUK.js",
    "revision": null
  }, {
    "url": "assets/vendor-html2canvas-CLMv9Tjk.js",
    "revision": null
  }, {
    "url": "assets/rolldown-runtime-BWaJ3C7D.js",
    "revision": null
  }, {
    "url": "assets/portland_timber_exterior_1796800663020-82xp5zGJ.jpg",
    "revision": null
  }, {
    "url": "assets/portland_timber_atrium_1796800663118-CyBaxBMx.jpg",
    "revision": null
  }, {
    "url": "assets/index-DKThSSMS.js",
    "revision": null
  }, {
    "url": "assets/index-B01cGjPD.css",
    "revision": null
  }, {
    "url": "assets/feature-tools-DK-blGOf.js",
    "revision": null
  }, {
    "url": "assets/feature-timber-gallery-9XFWnrNL.js",
    "revision": null
  }, {
    "url": "assets/feature-timber-diagram-ouZVumqz.js",
    "revision": null
  }, {
    "url": "assets/feature-timber-CTkL40Dz.js",
    "revision": null
  }, {
    "url": "assets/feature-profile-DR1lmumF.js",
    "revision": null
  }, {
    "url": "assets/feature-productivity-ZOIkIeqY.js",
    "revision": null
  }, {
    "url": "assets/feature-music-CI50pL81.js",
    "revision": null
  }, {
    "url": "assets/data-states-BSsUAqNc.js",
    "revision": null
  }, {
    "url": "assets/aistudio/k_0f0d4f8a.png",
    "revision": null
  }, {
    "url": "assets/aistudio/j_3cad6f18.png",
    "revision": null
  }, {
    "url": "assets/aistudio/f_be5dab31.png",
    "revision": null
  }, {
    "url": "assets/aistudio/_9___Instagram_f87665e7.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/Annotation_2026-12-10_155941_5dc572bc.png",
    "revision": null
  }, {
    "url": "assets/aistudio/Annotation_2026-12-10_155822_e56916b8.png",
    "revision": null
  }, {
    "url": "assets/aistudio/Annotation_2026-12-10_154319_49404721.png",
    "revision": null
  }, {
    "url": "icon.svg",
    "revision": "24227c17e1d2d1f6af92e18eed78eebb"
  }, {
    "url": "pwa-192x192.png",
    "revision": "7e7c134affea65565bdabe7c68c4a0b2"
  }, {
    "url": "pwa-512x512.png",
    "revision": "8bd8a44dad8c0294c484fb3580c84c41"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "eb38038b08ac8b009379b2cec363333c"
  }, {
    "url": "manifest.webmanifest",
    "revision": "a975782a489dcc17d390f2a30ef8b894"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("/index.html"), {
    denylist: [/^\/api\//, /^\/\.well-known\//, /\.apk(?:\?.*)?$/i]
  }));
  workbox.registerRoute(/\/(?:assets\/aistudio|music)\/.*\.(?:mp3|mp4|wav|m4a|aac|ogg|flac)(?:\?.*)?$/i, new workbox.CacheFirst({
    "cacheName": "my-music-audio-cache",
    plugins: [new workbox.RangeRequestsPlugin(), new workbox.ExpirationPlugin({
      maxEntries: 64,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/\/music\/library\.json(?:\?.*)?$/i, new workbox.StaleWhileRevalidate({
    "cacheName": "my-music-manifest-cache",
    plugins: [new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
