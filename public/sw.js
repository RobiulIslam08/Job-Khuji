/* সার্ভিস ওয়ার্কার: অফলাইনে পড়া ও দ্রুত লোড */
var VERSION = 'ck-v4';
var CORE = [
  './', 'index.html', 'css/app.css', 'js/grade.js', 'js/util.js', 'js/jobs.js', 'js/prep.js', 'js/tools.js', 'js/app.js', 'js/qbank.js', 'js/bank.js', 'js/past.js', 'js/pastparse.js',
  'qbank/bangla.js', 'qbank/english.js', 'qbank/math.js', 'qbank/mental.js', 'qbank/bangladesh.js', 'qbank/international.js', 'qbank/ict.js', 'qbank/science.js', 'qbank/written.js', 'past/index.json',
  'content/bangla.js', 'content/bangla2.js', 'content/english.js', 'content/english2.js', 'content/math.js', 'content/math2.js', 'content/mental.js',
  'content/bangladesh.js', 'content/bangladesh2.js', 'content/international.js', 'content/international2.js', 'content/ict.js',
  'content/science.js', 'content/science2.js', 'content/written.js', 'content/intros.js', 'content/tricks.js', 'content/tricks2.js', 'content/tricks3.js', 'js/tricks.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  // চাকরির ডেটা: সবসময় নেটওয়ার্ক আগে (সর্বশেষ সার্কুলার), না পেলে ক্যাশ
  if (url.pathname.indexOf('/api/') !== -1 || url.hostname === 'alljobs.teletalk.com.bd') {
    if (/\.(png|jpe?g|svg|webp)$/i.test(url.pathname)) {
      e.respondWith(caches.match(req).then(function (r) { return r || fetch(req).then(function (res) { var cp = res.clone(); caches.open(VERSION + '-img').then(function (c) { c.put(req, cp); }); return res; }); }));
      return;
    }
    e.respondWith(fetch(req).then(function (res) {
      if (res.ok) { var cp = res.clone(); caches.open(VERSION + '-data').then(function (c) { c.put(req, cp); }); }
      return res;
    }).catch(function () { return caches.match(req); }));
    return;
  }
  // অ্যাপের নিজস্ব ফাইল: নেটওয়ার্ক আগে (সবসময় সর্বশেষ সংস্করণ), অফলাইনে ক্যাশ থেকে
  if (url.origin === location.origin) {
    e.respondWith(fetch(req).then(function (res) {
      if (res.ok) { var cp = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, cp); }); }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (r) { return r || caches.match('index.html'); });
    }));
    return;
  }
  // ফন্ট: ক্যাশ আগে
  if (/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)) {
    e.respondWith(caches.match(req).then(function (cached) {
      var net = fetch(req).then(function (res) {
        if (res.ok || res.type === 'opaque') { var cp = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, cp); }); }
        return res;
      }).catch(function () { return cached || caches.match('index.html'); });
      return cached || net;
    }));
  }
});

self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  var target = (e.notification.data && e.notification.data.url) || '#/jobs';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (list) {
    for (var i = 0; i < list.length; i++) {
      if ('focus' in list[i]) { list[i].postMessage({ url: target }); return list[i].focus(); }
    }
    return self.clients.openWindow('./' + target);
  }));
});
