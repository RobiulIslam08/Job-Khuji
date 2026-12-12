/* সার্ভিস ওয়ার্কার: অফলাইনে পড়া ও দ্রুত লোড */
var VERSION = 'ck-v7';
// মূল ফাইল আগেই ক্যাশে; বিষয়ের প্যাক (packs/…) প্রথমবার খোলার সময় ক্যাশে জমে,
// আর “অফলাইন প্যাক” পাতা থেকে নামালে একসঙ্গে জমা হয়।
var CORE = [
  './', 'index.html', 'css/app.css', 'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png',
  'packs/manifest.js', 'past/index.json',
  'js/grade.js', 'js/util.js', 'js/ui.js', 'js/packs.js', 'data/exams.js', 'js/track.js', 'js/qbank.js', 'js/pastparse.js', 'js/jobs.js', 'js/prep.js', 'js/tools.js',
  'js/bank.js', 'js/past.js', 'js/tricks.js', 'js/hubs.js', 'js/path.js', 'js/reader.js', 'js/review.js', 'js/support.js', 'js/app.js',
  'js/games.js', 'js/written.js', 'js/widgets.js'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return Promise.all(CORE.map(function (u) { return c.add(u).catch(function () {}); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== VERSION && k !== 'ck-packs' && k.indexOf(VERSION + '-') !== 0; }).map(function (k) { return caches.delete(k); }));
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
    // বিষয়ের প্যাক আলাদা ক্যাশে (সংস্করণ বদলালেও মুছে যায় না); এক ফাইলের একটিই কপি
    var isPack = url.pathname.indexOf('/packs/') !== -1;
    e.respondWith(fetch(req).then(function (res) {
      if (res.ok) { var cp = res.clone(); caches.open(isPack ? 'ck-packs' : VERSION).then(function (c) { c.put(isPack ? url.origin + url.pathname : req, cp); }); }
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
