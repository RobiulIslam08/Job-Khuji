/* ===================== প্যাক লোডার =====================
 * পুরো কনটেন্ট একবারে না নামিয়ে বিষয়ভিত্তিক প্যাক দরকারের সময় নামানো হয়।
 * প্রথম পাতা খুলতে লাগে কেবল packs/manifest.js (বিষয় ও পাঠের সূচি); পাঠ বা প্রশ্নব্যাংক খুললে
 * সেই বিষয়ের প্যাক নামে, তারপর সার্ভিস ওয়ার্কার সেটি ক্যাশে রাখে — পরের বার ইন্টারনেট লাগে না।
 *
 * কনটেন্ট ফাইলের লেখার নিয়ম বদলায়নি: PREP.push({...}), addLessons(id, [...]), QB.add(id, fn),
 * TRICKS.subjects.<id> = [...]। এখানে PREP প্রথমে manifest থেকে তৈরি “খসড়া” বিষয় রাখে;
 * প্যাক নামলে PREP.push আসল পাঠ দিয়ে খসড়াটি পূর্ণ করে।
 */
(function () {
  var M = window.MANIFEST || { version: '0', core: {}, tracks: [], subjects: [], tricks: [] };
  window.TRICKS = window.TRICKS || { general: [], subjects: {} };
  var V = M.version;
  var meta = {};
  M.subjects.forEach(function (s) { meta[s.id] = s; });

  function stub(s) {
    return {
      id: s.id, name: s.name, emoji: s.emoji, color: s.color, desc: s.desc, about: s.about, track: s.track,
      ready: s.ready, loaded: false,
      lessons: s.lessons.map(function (l) { return { id: l.id, title: l.title, summary: l.summary, imp: l.imp, nq: l.nq, nf: l.nf, min: l.min, stub: true }; })
    };
  }
  // সব বিষয় (পরিকল্পিত, এখনো লেখা হয়নি এমনগুলোসহ)
  var ALL = M.subjects.map(stub);
  // PREP: শুধু যেসব বিষয়ের কনটেন্ট আছে
  var PREP = window.PREP = ALL.filter(function (s) { return s.ready; });
  Object.defineProperty(PREP, 'push', {
    value: function (subj) {
      var st = ALL.find(function (x) { return x.id === subj.id; });
      if (!st) { st = { id: subj.id, ready: true }; ALL.push(st); Array.prototype.push.call(PREP, st); }
      ['name', 'emoji', 'color', 'desc'].forEach(function (k) { if (subj[k]) st[k] = subj[k]; });
      var m = meta[subj.id] || {};
      // পাঠের গুরুত্ব: পাঠে লেখা থাকলে সেটি, নইলে catalog থেকে
      var imp = {}; (m.lessons || []).forEach(function (l) { imp[l.id] = l.imp; });
      subj.lessons.forEach(function (l) { if (!l.imp && imp[l.id]) l.imp = imp[l.id]; });
      st.lessons = subj.lessons;
      return PREP.length;
    },
    enumerable: false
  });

  var files = {};
  function url(rel) { return 'packs/' + rel + '?v=' + V; }
  function loadFile(rel) {
    if (files[rel]) return files[rel];
    files[rel] = new Promise(function (res, rej) {
      var s = document.createElement('script');
      s.src = url(rel);
      s.async = false; // একাধিক ফাইল একসঙ্গে নামবে, কিন্তু চলবে যোগ করার ক্রমে
      s.onload = function () { res(rel); };
      s.onerror = function () { delete files[rel]; s.remove(); rej(new Error('প্যাক নামানো যায়নি: ' + rel)); };
      document.head.appendChild(s);
    });
    return files[rel];
  }

  function subject(id) { return ALL.find(function (s) { return s.id === id; }); }
  function isLoaded(id) { var s = subject(id); return !!(s && (s.loaded || !s.ready)); }
  function hydrate(id) {
    var s = subject(id); if (!s || s.loaded) return;
    s.loaded = true;
    var I = window.PREP_INTRO || {};
    s.lessons.forEach(function (l) { if (!l.intro && I[l.id]) l.intro = I[l.id]; });
    if (I['subject:' + id]) s.about = I['subject:' + id];
    document.dispatchEvent(new CustomEvent('pack:loaded', { detail: id }));
  }

  var pending = {};
  /** বিষয়গুলোর প্যাক নিশ্চিত করে; না দিলে সব প্রস্তুত বিষয় */
  function ensure(ids) {
    ids = (ids || PREP.map(function (s) { return s.id; })).filter(function (id, i, a) { return a.indexOf(id) === i && meta[id] && meta[id].ready; });
    var todo = ids.filter(function (id) { return !isLoaded(id); });
    if (!todo.length) return Promise.resolve(ids);
    var list = [M.core.intros && M.core.intros.file].filter(Boolean);
    todo.forEach(function (id) { [].push.apply(list, meta[id].files); });
    var key = todo.join(',');
    if (pending[key]) return pending[key];
    pending[key] = Promise.all(list.map(loadFile)).then(function () {
      todo.forEach(hydrate);
      delete pending[key];
      return ids;
    }, function (e) { delete pending[key]; throw e; });
    return pending[key];
  }
  function ensureCore(name) { var c = M.core[name]; return c ? loadFile(c.file) : Promise.resolve(); }
  function ensureSearch() { return window.SEARCH_INDEX ? Promise.resolve(window.SEARCH_INDEX) : loadFile('search.js').then(function () { return window.SEARCH_INDEX || []; }); }

  function lessonSubject(lid) {
    for (var i = 0; i < M.subjects.length; i++) if (M.subjects[i].lessons.some(function (l) { return l.id === lid; })) return M.subjects[i].id;
    return null;
  }
  function bytes(ids) { return ids.reduce(function (a, id) { return a + ((meta[id] && meta[id].bytes) || 0); }, 0); }
  function fileUrls(ids) {
    var out = ['packs/' + M.core.intros.file + '?v=' + V];
    ids.forEach(function (id) { (meta[id] ? meta[id].files : []).forEach(function (f) { out.push(url(f)); }); });
    return out;
  }

  window.addLessons = function (sid, lessons) {
    var s = subject(sid);
    if (s) { if (s.lessons.length && s.lessons[0].stub) s.lessons = []; [].push.apply(s.lessons, lessons); }
  };

  window.Packs = {
    M: M, version: V, meta: function (id) { return meta[id]; }, all: function () { return ALL; }, subject: subject,
    tracks: function () { return M.tracks; }, track: function (id) { return M.tracks.find(function (t) { return t.id === id; }); },
    ensure: ensure, ensureAll: function () { return ensure(); }, ensureCore: ensureCore, ensureSearch: ensureSearch,
    isLoaded: isLoaded, lessonSubject: lessonSubject, bytes: bytes, fileUrls: fileUrls, url: url
  };
})();
