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
    "revision": "3dc2ab65f1fc44c40557dc614729e818"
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
    "url": "src/assets/images/menu_shawarma_transparent.png",
    "revision": "22cfe15e4d8191245b9dce17cc1805c9"
  }, {
    "url": "src/assets/images/menu_shawarma_1796601298957.jpg",
    "revision": "2143b9374143a8d297cb105fd729a667"
  }, {
    "url": "src/assets/images/menu_jollof_rice_transparent.png",
    "revision": "38b015ecfb33d5228139556a26086eb5"
  }, {
    "url": "src/assets/images/menu_jollof_rice_1796601299900.jpg",
    "revision": "546bac691ab13d3500f85bfce57eaf94"
  }, {
    "url": "src/assets/images/menu_chips_transparent.png",
    "revision": "65c9108c8897210a6b43ec3ede219578"
  }, {
    "url": "src/assets/images/menu_chips_1796601299982.jpg",
    "revision": "6c6b759ee93819bae008493ee0a7dfcb"
  }, {
    "url": "src/assets/images/menu_chicken_transparent.png",
    "revision": "29728c17752a1fccdab0be7bd3a44cb0"
  }, {
    "url": "src/assets/images/menu_chicken_1796601300262.jpg",
    "revision": "db4e77952a32839b86fcb99de66a0b05"
  }, {
    "url": "src/assets/images/menu_all_platter_transparent.png",
    "revision": "b6b4a496bb608e26a11cd47af82ee8eb"
  }, {
    "url": "src/assets/images/menu_all_platter_1796601298189.jpg",
    "revision": "eee6b7d10e5b886660961bf2abd324b9"
  }, {
    "url": "src/assets/images/gokite_logo_1796602409395.jpg",
    "revision": "cd79050ceba21ce84496e635f5a064b1"
  }, {
    "url": "src/assets/images/crispy_chicken_burger_transparent.png",
    "revision": "b5ea1e44709a424a0c531a0b1c3f41a0"
  }, {
    "url": "src/assets/images/crispy_chicken_burger_1796600727416.jpg",
    "revision": "ad03eadf4c2009d090185bc5e92a3d60"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-FwK-hSm-.css",
    "revision": null
  }, {
    "url": "assets/index-Cto9STfE.js",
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
    "revision": "07b98647a1114f50c7a9bee2267d3345"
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
