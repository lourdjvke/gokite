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
define(['./workbox-afac4cd2'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "social-card.jpg",
    "revision": "d9dcfb49d75946c393db9fa0c2038c22"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "a7a0872a97450c4d04a6d7fd47d79564"
  }, {
    "url": "pwa-512x512.png",
    "revision": "0d75c6da4a4f5de6e7339ab76b100058"
  }, {
    "url": "pwa-192x192.png",
    "revision": "6d8685ea646103c0bbddb17f5f4764a4"
  }, {
    "url": "index.html",
    "revision": "6850694bba1710a01383a08126c376dd"
  }, {
    "url": "favicon.ico",
    "revision": "302c669de2502d4191a8fdbaf2a69aa1"
  }, {
    "url": "favicon-32x32.png",
    "revision": "ed1fd2d16fe2222a88c529c91abbb520"
  }, {
    "url": "favicon-16x16.png",
    "revision": "42dcbda2cdf8e9173ac72604792742e8"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "108615dc6bfa78b7d890012a2c97e8c2"
  }, {
    "url": "src/assets/images/splash_chicken_onion_rings_transparent.png",
    "revision": "d20641113401080796ed4b811026d3e4"
  }, {
    "url": "src/assets/images/menu_shawarma_transparent.png",
    "revision": "22cfe15e4d8191245b9dce17cc1805c9"
  }, {
    "url": "src/assets/images/menu_jollof_rice_transparent.png",
    "revision": "38b015ecfb33d5228139556a26086eb5"
  }, {
    "url": "src/assets/images/menu_fried_rice_transparent.png",
    "revision": "1e72ce2cf5f484a2ce883178b1b5015b"
  }, {
    "url": "src/assets/images/menu_chips_transparent.png",
    "revision": "65c9108c8897210a6b43ec3ede219578"
  }, {
    "url": "src/assets/images/menu_chicken_transparent.png",
    "revision": "29728c17752a1fccdab0be7bd3a44cb0"
  }, {
    "url": "src/assets/images/menu_all_platter_transparent.png",
    "revision": "b6b4a496bb608e26a11cd47af82ee8eb"
  }, {
    "url": "src/assets/images/gokite_logo_1796602409395.jpg",
    "revision": "cd79050ceba21ce84496e635f5a064b1"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-Cir4X5Pz.js",
    "revision": null
  }, {
    "url": "assets/index-4-N3uwrQ.css",
    "revision": null
  }, {
    "url": "assets/aistudio/9c0724a6e96330ad1b0286f348e62f80_46fe816f.jpg",
    "revision": null
  }, {
    "url": "assets/aistudio/2c64796f300bedd01e10a04390c3ed9d_1e1fcc0f.png",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "108615dc6bfa78b7d890012a2c97e8c2"
  }, {
    "url": "favicon-16x16.png",
    "revision": "42dcbda2cdf8e9173ac72604792742e8"
  }, {
    "url": "favicon-32x32.png",
    "revision": "ed1fd2d16fe2222a88c529c91abbb520"
  }, {
    "url": "favicon.ico",
    "revision": "302c669de2502d4191a8fdbaf2a69aa1"
  }, {
    "url": "pwa-192x192.png",
    "revision": "6d8685ea646103c0bbddb17f5f4764a4"
  }, {
    "url": "pwa-512x512.png",
    "revision": "0d75c6da4a4f5de6e7339ab76b100058"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "a7a0872a97450c4d04a6d7fd47d79564"
  }, {
    "url": "social-card.jpg",
    "revision": "d9dcfb49d75946c393db9fa0c2038c22"
  }, {
    "url": "manifest.webmanifest",
    "revision": "9debc63662298beceec5486410ec3311"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));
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
