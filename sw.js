/* خطة المذاكرة — service worker */
var VERSION = 'mzf-v14';
var SHELL = [
  './', 'index.html', 'styles.css?v=3', 'app.js?v=11', 'code.js', 'manifest.webmanifest',
  'hero.jpg', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'
];
var FONT_CACHE = 'mzf-fonts';

self.addEventListener('install', function (ev) {
  ev.waitUntil(
    caches.open(VERSION).then(function (c) { return c.addAll(SHELL); }).then(function () {
      return self.skipWaiting();
    }).catch(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (ev) {
  ev.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== VERSION && k !== FONT_CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (ev) {
  var req = ev.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  /* الخطوط: كاش أول مرة وبعدها من الكاش */
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    ev.respondWith(
      caches.open(FONT_CACHE).then(function (c) {
        return c.match(req).then(function (hit) {
          if (hit) return hit;
          return fetch(req).then(function (res) {
            c.put(req, res.clone());
            return res;
          }).catch(function () { return hit; });
        });
      })
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  /* كود الفتح: نجيب الجديد من النت الأول، ولو مفيش نت نستخدم المحفوظ */
  if (url.pathname.slice(-8) === '/code.js') {
    ev.respondWith(
      fetch(new Request(req.url, {cache: 'reload', credentials: 'same-origin'})).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put('code.js', copy); });
        return res;
      }).catch(function () { return caches.match('code.js'); })
    );
    return;
  }

  /* الصفحة: نجرب النت الأول ونرجع للكاش لو النت وقع */
  if (req.mode === 'navigate') {
    ev.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put('index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('index.html').then(function (hit) { return hit || caches.match('./'); });
      })
    );
    return;
  }

  ev.respondWith(
    caches.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.status === 200) {
          var copy = res.clone();
          caches.open(VERSION).then(function (c) { c.put(req, copy); });
        }
        return res;
      });
    })
  );
});

self.addEventListener('notificationclick', function (ev) {
  ev.notification.close();
  ev.waitUntil(
    self.clients.matchAll({type:'window', includeUncontrolled:true}).then(function (list) {
      for (var i = 0; i < list.length; i++) {
        if ('focus' in list[i]) return list[i].focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow('./');
    })
  );
});
