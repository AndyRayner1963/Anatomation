/* Anatomation service worker: keeps the whole app on the device so it works with no signal.

   WHAT TO BUMP ON EACH RELEASE: only docs/version.js.  This file imports version.js, and browsers
   compare imported scripts byte for byte, so a new version number makes the browser install a new
   worker.  Nothing in this file needs to change.

   ONE LIST: the files to store are not listed here.  The worker fetches index.html and reads every
   <script src> and <link href> in it (so index.html stays the only list of scripts), then reads
   manifest.webmanifest (icons) and content/index.json (each live family's `file`).

   TIMING: a new worker installs in the background (new cache named for the version) but is never told
   to skip waiting, so it only takes over at the next start of the app, never mid-session.  On
   activation every older anatomation cache is deleted.  Same-origin GET requests are answered from
   the stored copy first, then the network; other origins are not touched. */
self.window = self;
importScripts('version.js');
var CACHE = 'anatomation-' + self.ANAT_VERSION;
var BASE = self.registration.scope;

function fresh(url) { return fetch(new Request(url, { cache: 'reload' })).then(function (r) { if (!r.ok) throw new Error(url + ' ' + r.status); return r; }); }
function abs(u) { return new URL(u, BASE).href; }

function listFiles() {
  var urls = {};
  function add(u) { urls[abs(u)] = 1; }
  add('./'); add('index.html'); add('version.js'); add('manifest.webmanifest'); add('content/index.json');
  return fresh(abs('index.html')).then(function (r) { return r.text(); }).then(function (html) {
    var re = /<(?:script|link)\b[^>]*?\b(?:src|href)\s*=\s*["']([^"'#]+)["']/gi, m;
    while ((m = re.exec(html))) { if (!/^(?:[a-z]+:)?\/\//i.test(m[1])) add(m[1]); }
    return Promise.all([
      fresh(abs('manifest.webmanifest')).then(function (r) { return r.json(); }).then(function (mf) { (mf.icons || []).forEach(function (i) { add(i.src); }); }),
      fresh(abs('content/index.json')).then(function (r) { return r.json(); }).then(function (ix) { ix.families.forEach(function (f) { if (f.state === 'live' && f.file) add(f.file); }); })
    ]);
  }).then(function () { return Object.keys(urls); });
}

self.addEventListener('install', function (e) {
  e.waitUntil(listFiles().then(function (urls) {
    return caches.open(CACHE).then(function (c) {
      return Promise.all(urls.map(function (u) { return fresh(u).then(function (r) { return c.put(u, r); }); }));
    });
  }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('anatomation-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(function (c) {
    return c.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).catch(function () { return req.mode === 'navigate' ? c.match(abs('index.html')) : Response.error(); });
    });
  }));
});
