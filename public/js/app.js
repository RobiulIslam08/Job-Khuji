/* ===================== রাউটার ও প্রথম পাতা ===================== */
(function () {
  var app = document.getElementById('app');
  var esc = U.esc, bn = U.bn, icon = U.icon;

  // যে পাতায় কনটেন্ট লাগে, আগে সেই বিষয়ের প্যাক নামানো হয় (packs.js)
  var routeSeq = 0;
  function need(sids, fn, core) {
    var my = ++routeSeq;
    var ready = sids.every(Packs.isLoaded) && (!core || (core === 'tricks' ? TRICKS.general.length : true));
    if (ready) return fn();
    app.innerHTML = '<div class="card center muted" style="padding:40px 16px"><div class="spinner"></div>পাঠ নামানো হচ্ছে…</div>';
    Promise.all([Packs.ensure(sids), core ? Packs.ensureCore(core) : null]).then(function () { if (my === routeSeq) { fn(); fixTitle(); } }).catch(function () {
      if (my === routeSeq) app.innerHTML = '<div class="empty card">' + icon('info') + '<p>পাঠ নামানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p><button class="btn" onclick="location.reload()">আবার চেষ্টা</button></div>';
    });
  }
  function allIds() { return Prep.subjects().map(function (s) { return s.id; }); }
  function dueSubjects() {
    var out = {};
    Prep.SRS.due().forEach(function (id) { var s = Prep.subjectOf(id); if (s) out[s] = 1; });
    return Object.keys(out);
  }

  function parse() {
    var h = location.hash.replace(/^#/, '') || '/';
    var q = {}, parts = h.split('?');
    if (parts[1]) parts[1].split('&').forEach(function (kv) { var p = kv.split('='); q[decodeURIComponent(p[0])] = decodeURIComponent(p[1] || ''); });
    return { path: parts[0].split('/').filter(Boolean), q: q };
  }
  function setActive(name) {
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === name); });
  }

  var TITLES = { mistakes: 'ভুলের খাতা', notes: 'আমার নোট ও হাইলাইট', sheets: 'এক পাতার সারসংক্ষেপ', lastminute: 'শেষ মুহূর্তের প্রস্তুতি', submit: 'প্রশ্নপত্র জমা', offline: 'অফলাইন প্যাক', games: 'খেলায় শিখি', written: 'লিখিত অনুশীলন', viva: 'ভাইভা প্রস্তুতি', lab: 'হাতে-কলমে', learn: 'শিখুন', practice: 'অনুশীলন', review: 'রিভিশন', me: 'আমার যাত্রা', career: 'চাকরি', path: 'আমার শেখার পথ', start: 'লক্ষ্য বাছাই', map: 'দক্ষতা মানচিত্র', checkpoint: 'চেকপয়েন্ট', exams: 'পরীক্ষার কাঠামো', home: '', jobs: 'নিয়োগ বিজ্ঞপ্তি', job: 'বিজ্ঞপ্তির বিস্তারিত', saved: 'সংরক্ষিত বিজ্ঞপ্তি', updates: 'নোটিশ, প্রবেশপত্র ও ফলাফল', prep: 'শিখুন', exam: 'মডেল টেস্ট', daily: 'আজকের অনুশীলনী', revise: 'পুনরাবৃত্তি', typing: 'টাইপিং পরীক্ষা', services: 'সেবাসমূহ', guide: 'আবেদন নির্দেশিকা', photo: 'ছবি ও স্বাক্ষর', age: 'বয়স হিসাব', portals: 'নিয়োগ-পোর্টাল', plan: 'আমার শেখার পথ', settings: 'সেটিংস', search: 'অনুসন্ধান', about: 'পরিচিতি', bank: 'প্রশ্নব্যাংক', past: 'বিগত ও মডেল প্রশ্নপত্র', tricks: 'মনে রাখার কৌশল' };
  // নিচের ট্যাব-বারের কোন ট্যাব সক্রিয় থাকবে
  var NAV = {
    learn: 'learn', prep: 'learn', lab: 'learn', path: 'learn', start: 'learn', map: 'learn', exams: 'learn', plan: 'learn', search: 'learn',
    practice: 'practice', bank: 'practice', exam: 'practice', past: 'practice', daily: 'practice', typing: 'practice', checkpoint: 'practice', submit: 'practice', written: 'practice', viva: 'practice', games: 'practice',
    review: 'review', revise: 'review', mistakes: 'review', notes: 'review', tricks: 'review', lastminute: 'review', sheets: 'review',
    career: 'career', jobs: 'career', job: 'career', saved: 'career', updates: 'career', services: 'career', guide: 'career', photo: 'career', age: 'career', portals: 'career',
    me: 'me', settings: 'me', about: 'me', offline: 'me'
  };

  // খেলা, লিখিত-ভাইভা ও হাতে-কলমে যন্ত্র বড় ফাইল — প্রথমবার দরকারের সময় নামানো হয়
  var LAZY_V = '11', lazyP = {};
  function lazy(file, global, fn) {
    if (window[global]) return fn();
    var my = routeSeq;
    app.innerHTML = '<div class="card center muted" style="padding:40px 16px"><div class="spinner"></div>নামানো হচ্ছে…</div>';
    lazyP[file] = lazyP[file] || new Promise(function (res, rej) {
      var sc = document.createElement('script'); sc.src = 'js/' + file + '?v=' + LAZY_V; sc.onload = res;
      sc.onerror = function () { delete lazyP[file]; sc.remove(); rej(); };
      document.body.appendChild(sc);
    });
    lazyP[file].then(function () { if (my === routeSeq) { fn(); fixTitle(); } }).catch(function () {
      if (my === routeSeq) app.innerHTML = '<div class="empty card">' + icon('info') + '<p>নামানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p><button class="btn" onclick="location.reload()">আবার চেষ্টা</button></div>';
    });
  }

  function route() {
    var r = parse(), p = r.path, nav = p[0] || 'home';
    routeSeq++;
    // আগের পাতার ঘটনা-হ্যান্ডলার যেন পরের পাতায় কাজ না করে
    app.onclick = null; app.onchange = null; app.oninput = null;
    setActive(NAV[nav] || nav);
    paintHeader();
    window.scrollTo(0, 0);
    switch (nav) {
      case 'home': Hubs.home(app); break;
      case 'practice': Hubs.practice(app); break;
      case 'review': Hubs.review(app); break;
      case 'me': Hubs.me(app); break;
      case 'career': Hubs.career(app); break;
      case 'path': case 'plan': Path.render(app); break;
      case 'start': Path.onboard(app, false); break;
      case 'map': Hubs.map(app); break;
      case 'exams': Path.examInfo(app, p[1]); break;
      case 'mistakes': Mistakes.render(app, r.q); break;
      case 'notes': Notebook.render(app, r.q); break;
      case 'sheets': p[1] ? need([p[1]], function () { Sheets.render(app, p[1], r.q); }, 'tricks') : Sheets.home(app); break;
      case 'lastminute': LastMinute.render(app); break;
      case 'submit': Support.renderSubmit(app); break;
      case 'offline': Support.renderOffline(app); break;
      case 'games': lazy('games.js', 'Games', function () { Games.render(app, p[1], r.q); }); break;
      case 'written': lazy('written.js', 'Written', function () { Written.render(app, p[1]); }); break;
      case 'viva': lazy('written.js', 'Viva', function () { Viva.render(app, p[1]); }); break;
      case 'lab': lazy('widgets.js', 'Widgets', function () { Widgets.render(app, p[1]); }); break;
      case 'checkpoint': need(Path.checkpointSubjects(+p[1]), function () { Path.checkpoint(app, p[1]); }); break;
      case 'jobs': Jobs.renderList(app, r.q); break;
      case 'job': Jobs.renderDetail(app, p[1]); break;
      case 'saved': Jobs.renderSaved(app); break;
      case 'updates': Tools.renderUpdates(app, r.q); break;
      case 'prep': p[1] ? Hubs.subject(app, p[1], r.q) : Hubs.learn(app, r.q); break;
      case 'learn': p[1] ? need([Packs.lessonSubject(p[1])].filter(Boolean), function () { Reader.render(app, p[1]); }) : Hubs.learn(app, r.q); break;
      case 'exam': Prep.renderExam(app, r.q); break;
      case 'daily': need(allIds(), function () { Prep.renderDaily(app); }); break;
      case 'revise': need(r.q.s ? [r.q.s] : dueSubjects(), function () { Prep.renderRevise(app, r.q); }, 'tricks'); break;
      case 'typing': Prep.renderTyping(app); break;
      case 'bank': p[1] ? need([p[1]], function () { Bank.renderSubject(app, p[1], r.q); }) : r.q.q ? need(allIds(), function () { Bank.renderHome(app, r.q); }) : Bank.renderHome(app, r.q); break;
      case 'past': p[1] === 'view' && /^m-/.test(p[2] || '') ? need(Past.paperSubjects(p[2]), function () { Past.render(app, p, r.q); }) : Past.render(app, p, r.q); break;
      case 'tricks': p[1] ? need([p[1]], function () { Tricks.renderSubject(app, p[1]); }) : need([], function () { Tricks.renderHome(app); }, 'tricks'); break;
      case 'services': Tools.renderServices(app); break;
      case 'guide': Tools.renderGuide(app); break;
      case 'photo': Tools.renderPhoto(app); break;
      case 'age': Tools.renderAge(app); break;
      case 'portals': Tools.renderPortals(app); break;
      case 'settings': Tools.renderSettings(app); break;
      case 'search': need(allIds(), function () { Tools.renderSearch(app, r.q); }, 'tricks'); break;
      case 'about': about(); break;
      default: Hubs.home(app);
    }
    fixTitle();
  }
  function fixTitle() {
    var r = parse(), p = r.path, nav = p[0] || 'home';
    var t = TITLES[nav];
    if (nav === 'learn') { var f = Prep.findLesson(p[1]); if (f) t = f.l.title; }
    if ((nav === 'prep' || nav === 'bank' || nav === 'tricks') && p[1]) { var s = Prep.subjects().find(function (x) { return x.id === p[1]; }); if (s) t = s.name; }
    document.title = (t ? t + ' — ' : '') + 'চাকরি খুঁজি | ১০–২০ গ্রেডের সরকারি চাকরি ও প্রস্তুতি';
  }

  /* ---------- হেডার: স্ট্রিক, লেভেল, রিভিশনের সংখ্যা ---------- */
  function paintHeader() {
    if (!window.Track) return;
    var st = Prep.streak(), lv = Track.level(), pill = document.getElementById('streakPill'), av = document.getElementById('avatar');
    if (pill) { pill.classList.toggle('off', !st); pill.querySelector('span').textContent = bn(st); pill.title = bn(st) + ' দিনের টানা পড়া'; }
    if (av) {
      var r = 18, C = 2 * Math.PI * r;
      av.innerHTML = '<svg class="ring" viewBox="0 0 42 42" aria-hidden="true"><circle cx="21" cy="21" r="' + r + '" fill="none" stroke="var(--line)" stroke-width="3"/><circle cx="21" cy="21" r="' + r + '" fill="none" stroke="var(--purple)" stroke-width="3" stroke-linecap="round" stroke-dasharray="' + (C * lv.pct / 100) + ' ' + C + '" transform="rotate(-90 21 21)"/></svg><b>' + bn(lv.n) + '</b>';
      av.title = 'লেভেল ' + bn(lv.n) + ' (' + lv.name + ') · ' + bn(lv.xp) + ' XP — আমার যাত্রা';
    }
    var due = Prep.SRS.dueCount(), rv = document.querySelector('.bottomnav [data-nav="review"]');
    if (rv) { var nb = rv.querySelector('.nb'); if (due) { if (!nb) { nb = document.createElement('span'); nb.className = 'nb'; rv.appendChild(nb); } nb.textContent = due > 99 ? '৯৯+' : bn(due); } else if (nb) nb.remove(); }
  }
  var paintT = null;
  window.addEventListener('track:change', function () { clearTimeout(paintT); paintT = setTimeout(paintHeader, 120); });

  /* ---------- পরিচিতি ---------- */
  function about() {
    var st = Jobs.state;
    app.innerHTML = '<div class="lesson"><h1>চাকরি খুঁজি: পরিচিতি</h1><div class="card lesson-body">' +
      '<h3>তথ্যের উৎস</h3><p>বাংলাদেশের অধিকাংশ মন্ত্রণালয়, অধিদপ্তর ও সরকারি প্রতিষ্ঠান অনলাইন আবেদনের জন্য রাষ্ট্রায়ত্ত প্রতিষ্ঠান <b>টেলিটক বাংলাদেশ লিমিটেড</b>-এর নিয়োগ-পোর্টাল ব্যবহার করে। এই ওয়েবসাইট সেই পোর্টালের উন্মুক্ত তথ্য (<a href="https://alljobs.teletalk.com.bd/jobs/government" target="_blank" rel="noopener">alljobs.teletalk.com.bd</a>) থেকে প্রতি পনেরো মিনিট অন্তর স্বয়ংক্রিয়ভাবে নতুন বিজ্ঞপ্তি, নোটিশ, প্রবেশপত্র ও ফলাফল সংগ্রহ করে; কাউকে হাতে কিছু যুক্ত করতে হয় না। আপনার ব্রাউজারে ওয়েবসাইটটি খোলা থাকলে প্রতি দশ মিনিটে হালনাগাদ যাচাই হয় এবং নোটিফিকেশন চালু থাকলে নতুন বিজ্ঞপ্তির খবর সঙ্গে সঙ্গে পৌঁছায়।</p>' +
      '<h3>গ্রেড নির্ণয়ের পদ্ধতি</h3><p>উৎসে বেতন-গ্রেড আলাদাভাবে উল্লেখ থাকে না। তাই জাতীয় বেতন স্কেল ২০১৫ অনুসারে প্রচলিত পদবি ও গ্রেডের সম্পর্ক বিশ্লেষণ করে <b>আনুমানিক গ্রেড</b> দেখানো হয় (যেমন অফিস সহায়ক ২০তম, অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক ১৬তম, উপ-সহকারী প্রকৌশলী ১০ম গ্রেড)। একই পদবির গ্রেড প্রতিষ্ঠানভেদে ভিন্ন হতে পারে; মূল বিজ্ঞপ্তিই চূড়ান্ত।</p>' +
      H.tbl(['গ্রেড', 'প্রচলিত পদ'], [
        ['১০ম', 'উপ-সহকারী প্রকৌশলী, উপ-পরিদর্শক, সিনিয়র স্টাফ নার্স, উপজেলা পর্যায়ের সহকারী কর্মকর্তা'],
        ['১১–১৩', 'প্রধান সহকারী, ব্যক্তিগত সহকারী, সাঁটলিপিকার, কম্পিউটার অপারেটর, প্রাথমিক বিদ্যালয়ের সহকারী শিক্ষক'],
        ['১৪–১৬', 'উচ্চমান সহকারী, সাঁটমুদ্রাক্ষরিক, অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক, হিসাব সহকারী, গাড়িচালক, ক্যাশিয়ার'],
        ['১৭–২০', 'ডেসপাচ রাইডার, বাবুর্চি, অফিস সহায়ক, নিরাপত্তা প্রহরী, পরিচ্ছন্নতাকর্মী, মালী']
      ]) +
      '<h3>প্রস্তুতির অংশ</h3><p>বাংলা, ইংরেজি, গণিত, মানসিক দক্ষতা, বাংলাদেশ ও আন্তর্জাতিক বিষয়াবলি, কম্পিউটার ও তথ্যপ্রযুক্তি, সাধারণ বিজ্ঞান এবং লিখিত ও মৌখিক পরীক্ষা — নিয়োগ পরীক্ষায় যেসব ধারায় বারবার প্রশ্ন আসে, তা বিশ্লেষণ করে পাঠগুলো সাজানো। পড়ার অগ্রগতি কেবল আপনার ডিভাইসেই সংরক্ষিত থাকে; কোনো নিবন্ধন লাগে না। পরিবর্তনশীল তথ্য (পদাধিকারীর নাম, সদস্যসংখ্যা, নীতিমালা) পরীক্ষার আগে সাম্প্রতিক দাপ্তরিক উৎসের সঙ্গে মিলিয়ে নেওয়ার অনুরোধ রইল।</p>' +
      '<h3>প্রশ্নব্যাংক</h3><p>নয়টি বিষয়ের প্রতিটিতে এক হাজারটি করে প্রশ্ন। এর উৎস তিনটি: পাঠের ব্যাখ্যাসহ অনুশীলনী; যাচাইকৃত তথ্যছক (শব্দার্থ, লেখক–গ্রন্থ, জেলা–বিভাগ, দেশ–রাজধানী, মৌল–প্রতীক, প্রশাসনিক পরিভাষা প্রভৃতি), যেখান থেকে দুই দিকেই প্রশ্ন তৈরি হয় এবং ভুল বিকল্প আসে একই ছকের অন্য সারি থেকে; আর হিসাব করে উত্তর নির্ধারিত গাণিতিক ও নিয়মভিত্তিক প্রশ্ন। কোন প্রশ্ন আপনি পেরেছেন, কোনটি ভুল করেছেন বা চিহ্নিত করে রেখেছেন — সবই আপনার ডিভাইসে সংরক্ষিত থাকে, আর মডেল টেস্টে আগে না-দেখা প্রশ্ন অগ্রাধিকার পায়।</p>' +
      '<h3>বিগত প্রশ্নপত্র</h3><p>অন্য ওয়েবসাইট বা প্রকাশনার সংকলিত প্রশ্ন এখানে তুলে আনা হয় না; উৎস নির্দিষ্ট করে বলা যায় এবং উত্তর মিলিয়ে দেখা হয়েছে এমন প্রশ্নপত্রই কেবল “বিগত প্রশ্নপত্র” হিসেবে যুক্ত হয়। পদভিত্তিক মডেল প্রশ্নপত্রগুলো প্রশ্নব্যাংক থেকে সাজানো এবং স্পষ্টভাবে “মডেল” হিসেবে চিহ্নিত।</p>' +
      '<h3>বর্তমান অবস্থা</h3><p class="small">তথ্যপ্রবাহ: ' + (st.mode === 'server' ? 'নিজস্ব সার্ভার (প্রতি ১৫ মিনিটে হালনাগাদ)' : st.mode === 'direct' ? 'সরাসরি টেলিটক থেকে' : '—') +
      (st.data ? ' · সর্বশেষ হালনাগাদ: ' + U.fmtDate(st.data.updatedAt) + ', ' + U.fmtTime(st.data.updatedAt) + ' · মোট ' + bn(st.data.count || 0) + 'টি পদ' : '') + '</p>' +
      '<p class="small muted">এটি একটি স্বাধীন তথ্যসেবা; টেলিটক বা কোনো সরকারি সংস্থার দাপ্তরিক ওয়েবসাইট নয়।</p></div></div>';
  }

  /* ---------- থিম, নোটিফিকেশন, ইনস্টল ---------- */
  var themeBtn = document.getElementById('themeBtn');
  function paintTheme() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    themeBtn.innerHTML = icon(dark ? 'sun' : 'moon');
    document.querySelector('meta[name=theme-color]').setAttribute('content', dark ? '#0e1412' : '#00704a');
  }
  themeBtn.onclick = function () {
    var t = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', t);
    localStorage.setItem('ck_theme', t);
    paintTheme();
  };
  paintTheme();

  document.getElementById('notifBtn').onclick = function () {
    var unread = U.store.get('unread_ids', []);
    if (unread.length) { location.hash = '#/jobs?new=1'; return; }
    Jobs.enableNotifications();
  };
  document.addEventListener('jobs:new', function (e) { U.toast(bn(e.detail.length) + 'টি নতুন নিয়োগ বিজ্ঞপ্তি প্রকাশিত হয়েছে'); });

  var deferredPrompt = null;
  window.App = { showInstall: function () { showInstall(); }, route: route };
  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferredPrompt = e; showInstall(); });
  function showInstall() {
    var box = document.getElementById('installBox');
    if (!box || !deferredPrompt) return;
    box.innerHTML = '<div class="card install-banner" style="margin-top:14px"><span class="glyph sm" style="background:var(--brand)">' + icon('brief') + '</span><div style="flex:1"><b>অ্যাপ হিসেবে ইনস্টল করুন</b><div class="muted small">ফোনের প্রথম পর্দায় রাখুন — এক স্পর্শে খুলবে, ইন্টারনেট ছাড়াও পড়া যাবে।</div></div><button class="btn sm" id="inst">ইনস্টল</button></div>';
    box.querySelector('#inst').onclick = function () { deferredPrompt.prompt(); deferredPrompt.userChoice.finally(function () { deferredPrompt = null; box.innerHTML = ''; }); };
  }

  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
    navigator.serviceWorker.addEventListener && navigator.serviceWorker.addEventListener('message', function (e) {
      if (e.data && e.data.url) location.hash = e.data.url.replace(/^.*#/, '#');
    });
  }

  // পুরোনো অগ্রগতি নতুন হিসাবে (একবারই চলে)
  try { if (window.Track) Track.migrate(); } catch (e) { console.warn('অগ্রগতি স্থানান্তর ব্যর্থ', e); }
  window.addEventListener('hashchange', route);
  route();
  Jobs.updateDot();
  Jobs.load().catch(function () {});
})();
