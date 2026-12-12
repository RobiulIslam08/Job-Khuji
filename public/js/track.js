/* ===================== শেখার যাত্রার হিসাব =====================
 * প্রতিটি উত্তর এখানে জমা হয় (Track.record / recordMany)। তা থেকে হিসাব হয়:
 *   tstat     — পাঠভিত্তিক (টপিক) উত্তরের হিসাব → দক্ষতার স্তর ০–৩
 *   day_stats — দিনভিত্তিক প্রশ্ন, সঠিক, পড়ার সময়, XP (শেষ ১৮০ দিন)
 *   mistakes  — ভুলের খাতা: আপনার উত্তর, সঠিক উত্তর, কতবার ভুল, কারণ; বিরতি দিয়ে ৩ বার সঠিক হলে “সমাধান”
 *   prog      — সারা জীবনের মোট হিসাব, XP, ব্যাজ, স্ট্রিক-ঢাল
 *   profile   — লক্ষ্য-পদ, ট্র্যাক, পরীক্ষার তারিখ, দৈনিক লক্ষ্য
 * সব তথ্য কেবল এই ফোনে (localStorage, ck_ কী) থাকে; সেটিংস থেকে ব্যাকআপ নেওয়া যায়।
 */
(function () {
  var store = U.store, bn = U.bn;
  function today() { return U.dayNumber(Date.now()); }
  function emit() { try { window.dispatchEvent(new Event('track:change')); } catch (e) { } }

  /* ---------- প্রোফাইল ---------- */
  var DEF_PROFILE = { exam: null, track: 'general', tech: null, date: null, goal: 20, onboarded: false };
  function profile(patch) {
    var p = Object.assign({}, DEF_PROFILE, store.get('profile', {}));
    if (patch) { p = Object.assign(p, patch); store.set('profile', p); emit(); }
    return p;
  }

  /* ---------- সারা জীবনের হিসাব ---------- */
  function prog() { return Object.assign({ xp: 0, q: 0, c: 0, ex: 0, ace: 0, solved: 0, goal: 0, early: 0, cards: 0, shield: 0, shieldDay: 0, used: [], badges: {} }, store.get('prog', {})); }
  function saveProg(p) { store.set('prog', p); }

  /* ---------- দিনের হিসাব ---------- */
  function days() { return store.get('day_stats', {}); }
  function dayAdd(patch) {
    var D = days(), t = today(), d = D[t] || { q: 0, c: 0, s: 0, x: 0, l: 0 };
    Object.keys(patch).forEach(function (k) { d[k] = (d[k] || 0) + patch[k]; });
    D[t] = d;
    var keys = Object.keys(D);
    if (keys.length > 180) keys.sort(function (a, b) { return a - b; }).slice(0, keys.length - 180).forEach(function (k) { delete D[k]; });
    store.set('day_stats', D);
    return d;
  }
  function day(t) { return days()[t == null ? today() : t] || { q: 0, c: 0, s: 0, x: 0, l: 0 }; }
  function lastDays(n) { var D = days(), t = today(), out = []; for (var i = n - 1; i >= 0; i--) out.push(Object.assign({ day: t - i }, D[t - i] || { q: 0, c: 0, s: 0, x: 0, l: 0 })); return out; }

  /* ---------- XP ও লেভেল ---------- */
  var LEVELS = ['নবীন', 'শিক্ষার্থী', 'অধ্যবসায়ী', 'পরিশ্রমী', 'মনোযোগী', 'দক্ষ', 'অভিজ্ঞ', 'বিশেষজ্ঞ', 'গুরু', 'মহাগুরু', 'কিংবদন্তি'];
  // লেভেল n-এ পৌঁছাতে মোট XP: ১০০, ৩০০, ৬০০, ১০০০ … (প্রতি ধাপে ১০০ করে বাড়ে)
  function needFor(n) { return 50 * (n - 1) * n; }
  function level(xp) {
    if (xp == null) xp = prog().xp;
    var n = 1; while (needFor(n + 1) <= xp) n++;
    var lo = needFor(n), hi = needFor(n + 1);
    return { n: n, name: LEVELS[Math.min(n - 1, LEVELS.length - 1)], xp: xp, lo: lo, hi: hi, pct: Math.round((xp - lo) / (hi - lo) * 100) };
  }
  function addXP(x, P) {
    var own = !P; P = P || prog();
    var before = level(P.xp).n;
    P.xp += x;
    var d = dayAdd({ x: x });
    goalCheck(P, d);
    var after = level(P.xp);
    if (after.n > before) toast('অভিনন্দন! আপনি এখন লেভেল ' + bn(after.n) + ': “' + after.name + '”');
    if (own) { saveProg(P); badgeCheck(); emit(); }
  }
  function toast(msg) { if (window.U && U.toast) setTimeout(function () { U.toast(msg); }, 50); }

  /* ---------- দৈনিক লক্ষ্য (মিনিট) ---------- */
  function goalCheck(P, d) {
    var g = profile().goal || 20;
    if (!d.g && d.s >= g * 60) {
      var D = days(); D[today()].g = 1; store.set('day_stats', D);
      P.goal++; P.xp += 15;
      toast('আজকের লক্ষ্য পূরণ হলো: ' + bn(g) + ' মিনিট পড়া! +১৫ XP');
    }
  }
  function goal() {
    var g = profile().goal || 20, d = day();
    return { min: g, done: Math.floor(d.s / 60), pct: Math.min(100, Math.round(d.s / 60 / g * 100)), met: !!d.g };
  }

  /* ---------- পড়ার সময় (সক্রিয় থাকার হিসাব) ---------- */
  // কেবল পড়াশোনার পাতায়, আর শেষ নড়াচড়ার ৯০ সেকেন্ডের মধ্যে হলে সময় গোনা হয়
  var STUDY = /^#\/(learn|prep|bank|exam|past|daily|revise|tricks|typing|mistakes|notes|games|written|viva|practice|review|path|learnhub|sheet|lastminute)/;
  var lastPing = 0, pending = 0, flushT = null;
  function ping() {
    var now = Date.now();
    if (document.hidden || !STUDY.test(location.hash || '')) { lastPing = 0; return; }
    if (lastPing && now - lastPing <= 90000) pending += now - lastPing;
    lastPing = now;
    if (pending >= 15000 && !flushT) flushT = setTimeout(flush, 1000);
  }
  function flush() {
    flushT = null;
    var sec = Math.round(pending / 1000); if (!sec) return;
    pending = 0;
    var P = prog(), d = dayAdd({ s: sec });
    goalCheck(P, d);
    var h = new Date().getHours();
    if (h >= 4 && h < 7) P.early = 1;
    saveProg(P); badgeCheck(); emit();
  }
  ['click', 'keydown', 'scroll', 'touchstart', 'input'].forEach(function (ev) { document.addEventListener(ev, ping, { passive: true, capture: true }); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) flush(); });
  window.addEventListener('pagehide', flush);
  setInterval(function () { if (!document.hidden && lastPing && Date.now() - lastPing < 90000) ping(); }, 30000);

  /* ---------- স্ট্রিক ও স্ট্রিক-ঢাল ---------- */
  // প্রতি ৭ দিনের টানা পড়ায় একটি ঢাল (সর্বোচ্চ ২টি)। এক দিন বাদ পড়লে ঢাল নিজে থেকেই সেই দিনটি রক্ষা করে।
  function onActive() {
    var a = store.get('activity', []), t = today();
    if (a.indexOf(t) !== -1) return;          // আজ আগেই হিসাব হয়েছে
    var P = prog();
    var prev = a.length ? Math.max.apply(null, a) : null;
    if (prev === t - 2 && P.shield > 0) {
      a.push(t - 1); store.set('activity', a);
      P.shield--; P.used = (P.used || []).concat([t - 1]).slice(-20);
      saveProg(P);
      toast('গতকাল পড়া হয়নি, তবে স্ট্রিক-ঢাল আপনার স্ট্রিক রক্ষা করেছে');
    }
  }
  function afterActive() {
    var P = prog(), s = window.Prep ? Prep.streak() : 0, t = today();
    if (s > 0 && s % 7 === 0 && P.shieldDay !== t && P.shield < 2) {
      P.shield++; P.shieldDay = t; saveProg(P);
      toast(bn(s) + ' দিনের টানা স্ট্রিক! একটি স্ট্রিক-ঢাল পেলেন');
    }
  }

  /* ---------- প্রশ্ন → পাঠ (টপিক) ---------- */
  function lessonOf(q) {
    if (q.lesson) return q.lesson;
    var m = q.subject && window.Packs && Packs.meta(q.subject);
    return (m && m.topicMap && q.t && m.topicMap[q.t]) || null;
  }
  function keyOf(q) { var l = lessonOf(q); return l || (q.subject ? 's:' + q.subject : null); }

  /* ---------- ভুলের খাতা ---------- */
  var WHY = { unknown: 'জানতাম না', forgot: 'ভুলে গিয়েছিলাম', careless: 'অসাবধানতা', confused: 'দুটো গুলিয়েছি' };
  var MAX_MISTAKES = 1500;
  function mistakes() { return store.get('mistakes', {}); }
  function plain(s) { return String(s == null ? '' : s); }
  function noteMistake(M, q, ok, pick, P) {
    var m = M[q.id];
    if (!ok) {
      if (!m) m = M[q.id] = { q: plain(q.q), o: q.o ? q.o.slice() : null, a: q.a, ans: q.o ? plain(q.o[q.a]) : '', e: plain(q.e), lesson: lessonOf(q), subject: q.subject || null, t: q.t || '', n: 0, ok: 0, f: Date.now() };
      m.n++; m.ok = 0; m.l = Date.now(); m.my = pick != null ? pick : -1; delete m.done;
      return;
    }
    if (!m || m.done) return;
    // একই দিনে বারবার সঠিক হলে একবারই গোনা হয় (বিরতিতে মনে থাকাই আসল পরীক্ষা)
    var t = today();
    if (m.okd !== t) { m.ok++; m.okd = t; }
    if (m.ok >= 3) { m.done = Date.now(); P.solved++; P.xp += 5; toast('একটি ভুল স্থায়ীভাবে শোধরানো হলো! +৫ XP'); }
  }
  function pruneMistakes(M) {
    var ids = Object.keys(M); if (ids.length <= MAX_MISTAKES) return;
    ids.sort(function (a, b) { return (M[a].done ? 0 : 1) - (M[b].done ? 0 : 1) || (M[a].l || 0) - (M[b].l || 0); });
    ids.slice(0, ids.length - MAX_MISTAKES).forEach(function (id) { delete M[id]; });
  }
  function setWhy(id, why) { var M = mistakes(); if (M[id]) { M[id].why = why; store.set('mistakes', M); emit(); } }
  function removeMistake(id) { var M = mistakes(); delete M[id]; store.set('mistakes', M); emit(); }

  /* ---------- উত্তর জমা ---------- */
  // items: [{q, ok, pick (মূল বিকল্পের সূচক), ms}]; mode: lesson|bank|exam|daily|past|review|game
  function recordMany(items, mode) {
    if (!items || !items.length) return;
    var seen = store.get('bank_seen', {}), T = store.get('tstat', {}), M = mistakes(), P = prog(), t = today();
    var q = 0, c = 0, ms = 0, xp = 0, wrongs = [];
    items.forEach(function (it) {
      var x = it.q; if (!x || !x.id) return;
      var ok = !!it.ok;
      q++; if (ok) c++;
      if (it.ms) ms += Math.min(it.ms, 300000);
      seen[x.id] = ok ? 1 : 0;
      var k = keyOf(x);
      if (k) {
        var s = T[k] || { n: 0, c: 0, h: '', f: t };
        s.n++; s.d = t; s.h = (s.h + (ok ? '1' : '0')).slice(-12);
        if (ok) { s.c++; if (s.fc == null) s.fc = t; s.lc = t; }
        T[k] = s;
      }
      noteMistake(M, x, ok, it.pick, P);
      if (!ok) wrongs.push(x);
      xp += ok ? 2 : 1;
    });
    pruneMistakes(M);
    store.set('bank_seen', seen); store.set('tstat', T); store.set('mistakes', M);
    P.q += q; P.c += c;
    dayAdd({ q: q, c: c, ms: ms });
    addXP(xp, P);
    saveProg(P);
    // ভুল প্রশ্ন বিরতিপূর্ণ পুনরাবৃত্তির তালিকায়
    if (window.Prep) { wrongs.forEach(function (x) { Prep.SRS.addWrong(x); }); Prep.activity(); }
    badgeCheck(); emit();
  }
  function record(q, ok, o) { o = o || {}; recordMany([{ q: q, ok: ok, pick: o.pick, ms: o.ms }], o.mode); }

  function lessonDone(lid) { var P = prog(); addXP(20, P); dayAdd({ l: 1 }); saveProg(P); badgeCheck(); emit(); }
  function cardReviewed() { var P = prog(); P.cards++; addXP(1, P); saveProg(P); emit(); }
  // r: {n, c, w, pct, mode}
  function examDone(r) {
    var P = prog();
    // শুধু পূর্ণ মডেল টেস্ট ও বিগত প্রশ্নপত্র গোনা হয়; অনুশীলনী, খেলা, ভুলের খাতা বা চেকপয়েন্ট নয়
    if (r.mode === 'exam' || r.mode === 'past') P.ex++;
    if (r.n >= 20 && r.pct >= 90) P.ace = 1;
    addXP(10, P); saveProg(P); badgeCheck(); emit();
  }

  /* ---------- দক্ষতার স্তর ---------- */
  // ০ না-শুরু · ১ পরিচিত · ২ দক্ষ · ৩ আয়ত্ত। ৩০ দিনের বেশি চর্চা না হলে এক ধাপ নামে (ঝালাই দরকার)।
  var MLABEL = ['না-শুরু', 'পরিচিত', 'দক্ষ', 'আয়ত্ত'];
  function acc(h) { if (!h) return 0; var n = 0; for (var i = 0; i < h.length; i++) if (h[i] === '1') n++; return n / h.length; }
  function masteryOf(lid, T, D) {
    T = T || store.get('tstat', {}); D = D || store.get('lesson_done', {});
    var s = T[lid], done = !!D[lid];
    if (!s || !s.n) return { lv: done ? 1 : 0, acc: null, n: 0, stale: false };
    var a = acc(s.h), len = s.h.length, lv = 1;
    if (len >= 8 && a >= 0.85 && s.fc != null && s.lc - s.fc >= 3) lv = 3;
    else if (len >= 5 && a >= 0.7) lv = 2;
    var stale = lv >= 2 && today() - (s.d || 0) > 30;
    if (stale) lv--;
    return { lv: lv, acc: a, n: s.n, stale: stale, last: s.d };
  }
  function subjectMastery(sid) {
    var m = window.Packs && Packs.meta(sid); if (!m) return null;
    var T = store.get('tstat', {}), D = store.get('lesson_done', {}), cnt = [0, 0, 0, 0], list = [];
    m.lessons.forEach(function (l) { var x = masteryOf(l.id, T, D); cnt[x.lv]++; list.push({ id: l.id, title: l.title, imp: l.imp || 2, m: x }); });
    var total = m.lessons.length, score = total ? Math.round((cnt[1] * 1 + cnt[2] * 2 + cnt[3] * 3) / (total * 3) * 100) : 0;
    return { sid: sid, total: total, cnt: cnt, pct: score, lessons: list, planned: (m.planned || []).length };
  }

  /* ---------- প্রস্তুতি স্কোর ও সম্ভাব্য নম্বর ---------- */
  var PRIOR = [0.25, 0.45, 0.7, 0.9];  // স্তরভিত্তিক আনুমানিক সঠিক উত্তরের সম্ভাবনা (না-শুরু = আন্দাজের হার)
  function lessonP(lid, T, D) {
    var mm = masteryOf(lid, T, D), prior = PRIOR[mm.lv], s = T[lid];
    if (s && s.h && s.h.length >= 3) { var ones = acc(s.h) * s.h.length; return (ones + 2 * prior) / (s.h.length + 2); }
    return prior;
  }
  function readiness(examId, tech) {
    var p = profile(), e = window.EXAMS && EXAMS.get(examId || p.exam);
    if (!e) return null;
    var dist = EXAMS.marks(e, tech || p.tech), T = store.get('tstat', {}), D = store.get('lesson_done', {});
    var total = 0, score = 0, subs = [], gains = [];
    Object.keys(dist).forEach(function (sid) {
      var mk = dist[sid], m = window.Packs && Packs.meta(sid);
      total += mk;
      if (!m || !m.ready || !m.lessons.length) { subs.push({ sid: sid, marks: mk, p: PRIOR[0], ready: false }); score += mk * PRIOR[0]; return; }
      var W = 0, S = 0, ls = [];
      m.lessons.forEach(function (l) { var w = l.imp || 2, pl = lessonP(l.id, T, D); W += w; S += w * pl; ls.push({ l: l, w: w, p: pl }); });
      var bucket = T['s:' + sid];
      if (bucket && bucket.h && bucket.h.length >= 3) { W += 2; S += 2 * ((acc(bucket.h) * bucket.h.length + 2 * PRIOR[1]) / (bucket.h.length + 2)); }
      var ps = W ? S / W : PRIOR[0];
      subs.push({ sid: sid, marks: mk, p: ps, ready: true });
      score += mk * ps;
      ls.forEach(function (x) { var g = mk * x.w / W * (PRIOR[3] - x.p); if (g > 0.05) gains.push({ lid: x.l.id, title: x.l.title, sid: sid, imp: x.w, gain: g }); });
    });
    gains.sort(function (a, b) { return b.gain - a.gain; });
    return { exam: e, total: Math.round(total * 10) / 10, score: Math.round(score * 10) / 10, pct: total ? Math.round(score / total * 100) : 0, subjects: subs, gains: gains.slice(0, 5) };
  }

  /* ---------- ব্যাজ ---------- */
  function lessonsDone() { return Object.keys(store.get('lesson_done', {})).length; }
  function subjectDone() {
    var D = store.get('lesson_done', {});
    return !!(window.Packs && Packs.all().some(function (s) { return s.ready && s.lessons.length && s.lessons.every(function (l) { return D[l.id]; }); }));
  }
  function anyMastered() { var T = store.get('tstat', {}), D = store.get('lesson_done', {}); return Object.keys(T).some(function (k) { return k.indexOf('s:') !== 0 && masteryOf(k, T, D).lv === 3; }); }
  var BADGES = [
    ['first', '🌱', 'প্রথম পদক্ষেপ', 'প্রথম প্রশ্নের উত্তর দিয়েছেন', function (P) { return P.q >= 1; }],
    ['les1', '📖', 'প্রথম পাঠ', 'একটি পাঠ সম্পন্ন করেছেন', function () { return lessonsDone() >= 1; }],
    ['q100', '💯', 'শতক', '১০০টি প্রশ্নের উত্তর দিয়েছেন', function (P) { return P.q >= 100; }],
    ['st7', '🔥', 'সাত দিনের সাধনা', 'টানা ৭ দিন পড়েছেন', function () { return window.Prep && Prep.streak() >= 7; }],
    ['les10', '📚', 'দশের দশ', '১০টি পাঠ সম্পন্ন', function () { return lessonsDone() >= 10; }],
    ['ex1', '📝', 'প্রথম মডেল টেস্ট', 'একটি পূর্ণ মডেল টেস্ট দিয়েছেন', function (P) { return P.ex >= 1; }],
    ['fix10', '🔧', 'ভুল-শোধক', 'ভুলের খাতার ১০টি প্রশ্ন স্থায়ীভাবে শোধরেছেন', function (P) { return P.solved >= 10; }],
    ['m3', '⭐', 'প্রথম আয়ত্ত', 'একটি টপিক পুরো আয়ত্তে এনেছেন', anyMastered],
    ['goal7', '🎯', 'লক্ষ্যে অবিচল', '৭ দিন দৈনিক লক্ষ্য পূরণ করেছেন', function (P) { return P.goal >= 7; }],
    ['q1000', '🏅', 'হাজারি', '১০০০টি প্রশ্নের উত্তর দিয়েছেন', function (P) { return P.q >= 1000; }],
    ['sub1', '🏆', 'বিষয়-বিজয়ী', 'একটি বিষয়ের সব পাঠ সম্পন্ন', subjectDone],
    ['ace', '🎖️', 'প্রায় নিখুঁত', '২০+ প্রশ্নের পরীক্ষায় ৯০% বা বেশি', function (P) { return !!P.ace; }],
    ['ex10', '⚔️', 'পরীক্ষা-যোদ্ধা', '১০টি মডেল টেস্ট দিয়েছেন', function (P) { return P.ex >= 10; }],
    ['early', '🐦', 'ভোরের দোয়েল', 'ভোর ৪টা থেকে ৭টার মধ্যে পড়েছেন', function (P) { return !!P.early; }],
    ['st30', '🌟', 'মাসব্যাপী সাধনা', 'টানা ৩০ দিন পড়েছেন', function () { return window.Prep && Prep.streak() >= 30; }],
    ['q5000', '⛰️', 'প্রশ্ন-পর্বত', '৫০০০টি প্রশ্নের উত্তর দিয়েছেন', function (P) { return P.q >= 5000; }]
  ];
  var checking = false;
  function badgeCheck() {
    if (checking) return; checking = true;
    try {
      var P = prog(), got = [];
      BADGES.forEach(function (b) { if (!P.badges[b[0]] && b[4](P)) { P.badges[b[0]] = Date.now(); got.push(b); } });
      if (got.length) { saveProg(P); got.forEach(function (b) { toast(b[1] + ' নতুন ব্যাজ: “' + b[2] + '”'); }); }
    } finally { checking = false; }
  }
  function badges() { var P = prog(); return BADGES.map(function (b) { return { id: b[0], icon: b[1], name: b[2], desc: b[3], at: P.badges[b[0]] || null }; }); }

  /* ---------- পুরোনো অগ্রগতি থেকে স্থানান্তর (একবার) ---------- */
  function migrate() {
    if (store.get('track_v', 0) >= 1) return;
    var t = today(), P = prog(), T = store.get('tstat', {}), M = mistakes();
    var seen = store.get('bank_seen', {}), best = store.get('quiz_best', {}), done = store.get('lesson_done', {});
    Object.keys(seen).forEach(function (id) {
      var ok = !!seen[id], k;
      if (id.indexOf('qb:') === 0) k = 's:' + id.split(':')[1];
      else if (id.indexOf('pp:') === 0) return;
      else k = id.split(':')[0];
      var s = T[k] || { n: 0, c: 0, h: '', f: t };
      s.n++; s.d = t; s.h = (s.h + (ok ? '1' : '0')).slice(-12); if (ok) { s.c++; s.fc = s.fc == null ? t : s.fc; s.lc = t; }
      T[k] = s; P.q++; if (ok) P.c++;
    });
    Object.keys(best).forEach(function (lid) {
      if (T[lid]) return;
      var c = Math.round(best[lid] / 20), h = '';
      for (var i = 0; i < 5; i++) h += i < c ? '1' : '0';
      var d = done[lid] ? U.dayNumber(done[lid]) : t;
      T[lid] = { n: 5, c: c, h: h, f: d, d: d, fc: c ? d : null, lc: c ? d : null };
    });
    var W = store.get('wrong_q', {});
    Object.keys(W).forEach(function (id) {
      if (M[id]) return;
      var w = W[id];
      M[id] = { q: w.q, o: null, a: null, ans: w.a, e: w.e || '', lesson: w.lesson || null, subject: w.subject || null, t: '', n: 1, ok: 0, f: Date.now(), l: Date.now(), my: -1 };
    });
    P.ex = store.get('exam_history', []).length + Object.keys(store.get('past_scores', {})).length;
    P.xp = Object.keys(done).length * 20 + P.c * 2 + (P.q - P.c) + P.ex * 10;
    store.set('tstat', T); store.set('mistakes', M); saveProg(P); store.set('track_v', 1);
    badgeCheck();
  }

  window.Track = {
    record: record, recordMany: recordMany, lessonDone: lessonDone, cardReviewed: cardReviewed, examDone: examDone,
    onActive: onActive, afterActive: afterActive, ping: ping, flush: flush,
    profile: profile, prog: prog, level: level, LEVELS: LEVELS, goal: goal, day: day, lastDays: lastDays,
    mistakes: mistakes, setWhy: setWhy, removeMistake: removeMistake, WHY: WHY,
    masteryOf: masteryOf, subjectMastery: subjectMastery, MLABEL: MLABEL, readiness: readiness,
    badges: badges, lessonOf: lessonOf, keyOf: keyOf, migrate: migrate
  };
})();
