/* Registers the service worker (offline copy). Fails silently where workers are unavailable, so the app still works as a plain page. */
(function () {
  'use strict';
  try {
    if (!('serviceWorker' in navigator)) return;
    window.addEventListener('load', function () {
      try { navigator.serviceWorker.register('sw.js', { scope: './', updateViaCache: 'none' }).catch(function () {}); } catch (_) {}
    });
  } catch (_) {}
})();
