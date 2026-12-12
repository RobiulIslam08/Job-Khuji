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

  var TITLES = { home: '', jobs: 'নিয়োগ বিজ্ঞপ্তি', job: 'বিজ্ঞপ্তির বিস্তারিত', saved: 'সংরক্ষিত বিজ্ঞপ্তি', updates: 'নোটিশ, প্রবেশপত্র ও ফলাফল', prep: 'প্রস্তুতি', learn: 'পাঠ', exam: 'মডেল টেস্ট', daily: 'আজকের অনুশীলনী', revise: 'পুনরাবৃত্তি', typing: 'টাইপিং পরীক্ষা', services: 'সেবাসমূহ', guide: 'আবেদন নির্দেশিকা', photo: 'ছবি ও স্বাক্ষর', age: 'বয়স হিসাব', portals: 'নিয়োগ-পোর্টাল', plan: 'পড়ার পরিকল্পনা', settings: 'সেটিংস', search: 'অনুসন্ধান', about: 'পরিচিতি', bank: 'প্রশ্নব্যাংক', past: 'বিগত ও মডেল প্রশ্নপত্র', tricks: 'মনে রাখার কৌশল' };
  var NAV = { job: 'jobs', learn: 'prep', revise: 'prep', tricks: 'prep', daily: 'exam', typing: 'services', guide: 'services', photo: 'services', age: 'services', portals: 'services', plan: 'services', settings: 'services', saved: 'services', search: 'services' };

  function route() {
    var r = parse(), p = r.path, nav = p[0] || 'home';
    routeSeq++;
    setActive(NAV[nav] || nav);
    window.scrollTo(0, 0);
    switch (nav) {
      case 'home': home(); break;
      case 'jobs': Jobs.renderList(app, r.q); break;
      case 'job': Jobs.renderDetail(app, p[1]); break;
      case 'saved': Jobs.renderSaved(app); break;
      case 'updates': Tools.renderUpdates(app, r.q); break;
      case 'prep': p[1] ? Prep.renderSubject(app, p[1]) : Prep.renderHome(app); break;
      case 'learn': need([Packs.lessonSubject(p[1])].filter(Boolean), function () { Prep.renderLesson(app, p[1]); }); break;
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
      case 'plan': Tools.renderPlan(app); break;
      case 'settings': Tools.renderSettings(app); break;
      case 'search': need(allIds(), function () { Tools.renderSearch(app, r.q); }, 'tricks'); break;
      case 'about': about(); break;
      default: home();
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

  /* ---------- প্রথম পাতা ---------- */
  function home() {
    var ss = Prep.subjects(), nl = Prep.nextLesson();
    app.innerHTML =
      '<section class="hero"><div class="sun" aria-hidden="true"></div>' +
      '<h1>১০ থেকে ২০ গ্রেডের সরকারি চাকরি: বিজ্ঞপ্তি থেকে নিয়োগ পর্যন্ত এক ঠিকানায়</h1>' +
      '<p>নতুন বিজ্ঞপ্তি, পরীক্ষার সময়সূচি, প্রবেশপত্র ও ফলাফল প্রকাশিত হলেই স্বয়ংক্রিয়ভাবে এখানে যুক্ত হয়। সঙ্গে রয়েছে বই ছাড়াই পূর্ণাঙ্গ প্রস্তুতি — পাঠ, চিত্র, দৃষ্টান্ত, অনুশীলনী, মডেল টেস্ট ও বিজ্ঞানসম্মত পুনরাবৃত্তি।</p>' +
      '<form class="search" id="hs"><input type="search" id="hq" placeholder="পদের নাম লিখুন, যেমন: অফিস সহায়ক" aria-label="বিজ্ঞপ্তি খুঁজুন"><button class="btn">' + icon('search') + '<span>খুঁজুন</span></button></form></section>' +
      '<div class="stats" id="hstats">' + ['g', 'y', 'r', 'b'].map(function (c) { return '<div class="stat ' + c + '"><b class="skeleton" style="height:28px;width:60%">&nbsp;</b><span>&nbsp;</span></div>'; }).join('') + '</div>' +
      '<div id="reminders"></div>' +
      '<div class="grid cols-q" style="margin-top:14px">' +
      quick('#/updates', 'mega', 'নোটিশ ও ফলাফল', 'সময়সূচি, প্রবেশপত্র, ফলাফল') +
      quick('#/guide', 'check', 'আবেদনের নিয়ম', 'ফরম থেকে SMS-এ ফি জমা') +
      quick('#/photo', 'image', 'ছবি ও স্বাক্ষর', 'ঠিক মাপে তৈরি করুন') +
      quick('#/age', 'calc', 'বয়স হিসাব', 'যোগ্যতা যাচাই') +
      '</div>' +
      '<div class="section-title"><h2>সর্বশেষ নিয়োগ বিজ্ঞপ্তি</h2><a href="#/jobs">সব দেখুন</a></div><div id="latest">' + Jobs.skeleton(3) + '</div>' +
      '<div id="closingWrap"></div>' +
      '<div class="section-title"><h2>পরীক্ষা ও ফলাফলের সাম্প্রতিক ঘোষণা</h2><a href="#/updates">সব দেখুন</a></div><div id="hnotices">' + Jobs.skeleton(2) + '</div>' +
      '<div class="section-title"><h2>প্রস্তুতি</h2><a href="#/prep">সব বিষয়</a></div>' +
      (nl ? '<a class="card tool-card" href="#/learn/' + nl.l.id + '" style="margin-bottom:12px"><span class="ic">' + icon('book') + '</span><span><b>পরের পাঠ: ' + esc(nl.l.title) + '</b><span>' + esc(nl.s.name) + '</span></span></a>' : '') +
      '<div class="grid cols-4">' + ss.map(function (s) {
        return '<a class="card subject-card" href="#/prep/' + s.id + '"><div class="row">' + Prep.glyph(s, true) + '<div><b>' + esc(s.name) + '</b><div class="muted small">' + bn(s.lessons.length) + 'টি পাঠ · ' + bn(Prep.bankSize(s.id)) + 'টি প্রশ্ন</div></div></div></a>';
      }).join('') + '</div>' +
      '<div class="grid cols-3" style="margin-top:14px">' +
      quick('#/bank', 'grid', 'প্রশ্নব্যাংক', 'প্রতিটি বিষয়ে ১০০০টি গুরুত্বপূর্ণ প্রশ্ন') +
      quick('#/tricks', 'brain', 'মনে রাখার কৌশল', 'বিশ্বখ্যাত শিক্ষকদের পরীক্ষিত পদ্ধতি ও বিষয়ভিত্তিক স্মরণসূত্র') +
      quick('#/past', 'pdf', 'বিগত ও মডেল প্রশ্নপত্র', 'পদভিত্তিক পূর্ণ প্রশ্নপত্রে অনুশীলন') +
      quick('#/daily', 'cal', 'আজকের অনুশীলনী', 'প্রতিদিন নতুন ১৫টি প্রশ্ন') +
      quick('#/exam', 'test', 'মডেল টেস্ট', 'পদভিত্তিক পূর্ণ পরীক্ষা') +
      quick('#/revise', 'cards', 'আজকের পুনরাবৃত্তি (' + bn(Prep.SRS.dueCount()) + ')', 'ভুলে যাওয়ার আগেই ঝালিয়ে নিন') +
      '</div>' + trickOfDay() + '<div id="installBox"></div>';
    app.querySelector('#hs').onsubmit = function (e) { e.preventDefault(); location.hash = '#/jobs?q=' + encodeURIComponent(app.querySelector('#hq').value.trim()); };

    var rem = Jobs.savedReminders();
    if (rem.length) app.querySelector('#reminders').innerHTML = '<div class="notice-strip" style="margin-top:14px">' + icon('bell') + '<div><b>সময় ঘনিয়ে এসেছে:</b> আপনার সংরক্ষিত ' + rem.map(function (j) { return '<a href="#/job/' + j.id + '">' + esc(j.titleBn) + '</a> (' + U.fmtDate(j.deadline) + ')'; }).join(', ') + ' — আবেদনের শেষ সময় নিকটবর্তী।</div></div>';

    Jobs.load().then(function (d) {
      if (!app.querySelector('#hstats')) return;
      var s = Jobs.summary(d);
      app.querySelector('#hstats').innerHTML =
        '<a class="stat g" href="#/jobs"><b>' + bn(s.total) + '</b><span>চলমান বিজ্ঞপ্তি (১০–২০ গ্রেড)</span></a>' +
        '<a class="stat y" href="#/jobs"><b>' + bn(s.vacancies) + '+</b><span>মোট শূন্যপদ</span></a>' +
        '<a class="stat r" href="#/jobs?status=closing"><b>' + bn(s.closing) + '</b><span>তিন দিনের মধ্যে শেষ</span></a>' +
        '<a class="stat b" href="#/jobs?new=1"><b>' + bn(s.fresh) + '</b><span>গত তিন দিনে নতুন</span></a>';
      var latest = app.querySelector('#latest');
      latest.innerHTML = s.latest.map(function (j) { return Jobs.card(j); }).join('') || '<div class="empty card">এই মুহূর্তে কোনো বিজ্ঞপ্তি নেই</div>';
      Jobs.bindCards(latest, s.latest);
      if (s.closingList.length) {
        var cw = app.querySelector('#closingWrap');
        cw.innerHTML = '<div class="section-title"><h2>আবেদনের সময় শেষ হচ্ছে</h2><a href="#/jobs?status=closing">সব দেখুন</a></div><div id="cl">' + s.closingList.map(function (j) { return Jobs.card(j); }).join('') + '</div>';
        Jobs.bindCards(cw.querySelector('#cl'), s.closingList);
      }
    }).catch(function () {
      var l = app.querySelector('#latest'); if (l) l.innerHTML = '<div class="empty card">বিজ্ঞপ্তি আনা যায়নি; ইন্টারনেট সংযোগ পরীক্ষা করুন।</div>';
    });
    Tools.loadUpdates().then(function (d) {
      var el = app.querySelector('#hnotices'); if (!el) return;
      var list = d.notices.filter(function (n) { return n.kind !== 'circular'; }).slice(0, 5);
      el.innerHTML = list.map(Tools.noticeItem).join('') || '<div class="empty card">সাম্প্রতিক কোনো ঘোষণা নেই।</div>';
    }).catch(function () { var el = app.querySelector('#hnotices'); if (el) el.innerHTML = ''; });
    showInstall();
  }
  function trickOfDay() {
    var x = window.Tricks && Tricks.ofTheDay();
    if (!x) return '';
    return '<div class="card" style="margin-top:14px"><div class="row" style="align-items:flex-start"><span class="glyph sm" style="background:var(--purple)">' + icon('brain') + '</span>' +
      '<div style="flex:1;min-width:0"><div class="muted small">আজকের মনে রাখার কৌশল</div><b>' + esc(x.t) + '</b>' + (x.q ? '<div class="small" style="margin-top:4px">নিজেকে প্রশ্ন করুন: ' + esc(x.q[0]) + '</div>' : '') + '</div>' +
      '<a class="btn sm soft" href="' + x.href + '">পড়ুন</a></div></div>';
  }
  function quick(h, ic, t, d) { return '<a class="card tool-card" href="' + h + '"><span class="ic">' + icon(ic) + '</span><span><b>' + t + '</b><span>' + d + '</span></span></a>'; }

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
