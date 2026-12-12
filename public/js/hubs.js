/* ===================== হাব: হোম · শিখুন · অনুশীলন · রিভিশন · চাকরি · আমার যাত্রা ===================== */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;
  // পরের পর্যায়ের ফিচার তৈরি হলে তবেই তার লিংক দেখায় (অচল লিংক নয়)
  // খেলা, লিখিত ও ভাইভা দরকারের সময় নামানো হয় (app.js-এর lazy), তাই সেগুলো সবসময় উপলব্ধ
  var LAZY = { Games: 1, Written: 1, Viva: 1, Widgets: 1 };
  function has(name) { return !!window[name] || !!LAZY[name]; }
  function today() { return U.dayNumber(Date.now()); }
  function openMistakes() { var M = Track.mistakes(); return Object.keys(M).filter(function (k) { return !M[k].done; }).length; }
  function noteCount() { return Object.keys(store.get('notes', {})).length + Object.keys(store.get('hl', {})).length; }
  function card(inner, cls, style) { return '<div class="card ' + (cls || '') + '"' + (style ? ' style="' + style + '"' : '') + '>' + inner + '</div>'; }
  function sec(t, link) { return '<div class="section-title"><h2>' + t + '</h2>' + (link ? '<a href="' + link[0] + '">' + link[1] + '</a>' : '') + '</div>'; }

  /* “যেখানে থেমেছিলেন” বা পথের পরের পাঠ */
  function continueTarget() {
    var last = store.get('last_lesson', null), done = Prep.done();
    if (last && !done[last.lid] && Packs.lessonSubject(last.lid)) {
      var s = Packs.meta(Packs.lessonSubject(last.lid)), l = s.lessons.find(function (x) { return x.id === last.lid; });
      if (l) return { href: '#/learn/' + l.id, title: l.title, sub: 'যেখানে থেমেছিলেন · ' + s.name, kind: 'resume' };
    }
    var n = window.Path && Path.next();
    if (n) return { href: '#/learn/' + n.l.id, title: n.l.title, sub: 'আপনার পথের পরের পাঠ · ' + n.s.name, kind: 'path' };
    var nl = Prep.nextLesson();
    return nl ? { href: '#/learn/' + nl.l.id, title: nl.l.title, sub: 'পরের পাঠ · ' + nl.s.name, kind: 'next' } : null;
  }

  /* ---------- হোম: আজকের পড়া ---------- */
  function home(app) {
    var p = Track.profile();
    if (!p.onboarded && !p.skipped && window.Path) return Path.onboard(app, true);
    var P = Track.prog(), lv = Track.level(P.xp), g = Track.goal(), st = Prep.streak(), e = p.exam && EXAMS.get(p.exam), dl = UI.daysTo(p.date);
    var due = Prep.SRS.dueCount(), om = openMistakes(), daily = store.get('daily_log', {})[today()], td = Track.day(), cont = continueTarget();
    var msg = dl != null && dl >= 0 && dl <= 7 ? 'পরীক্ষার আর মাত্র ' + bn(dl) + ' দিন! এখন নতুন কিছু নয় — গুরুত্বপূর্ণ টপিক আর ভুলগুলো ঝালাই করুন।'
      : due ? 'আজ ' + bn(due) + 'টি কার্ড ঝালাইয়ের অপেক্ষায়। ভুলে যাওয়ার আগেই একবার দেখে নিন!'
        : !st ? 'আজ দশ মিনিট দিয়েই শুরু করুন — প্রতিদিন অল্প অল্প পড়াই আসল কৌশল।'
          : bn(st) + ' দিনের টানা পড়া চলছে — দারুণ! আজকের লক্ষ্যটাও পূরণ করে ফেলুন।';
    var tasks = [];
    if (cont) tasks.push({ ok: td.l > 0, href: cont.href, t: (cont.kind === 'resume' ? 'পাঠ চালিয়ে যান: ' : 'নতুন পাঠ: ') + cont.title, s: cont.sub });
    tasks.push({ ok: due === 0 && P.cards > 0, href: '#/revise', t: due ? bn(due) + 'টি রিভিশন-কার্ড' : 'রিভিশন-কার্ড', s: due ? 'বিরতিপূর্ণ পুনরাবৃত্তি — ৩–৫ মিনিট' : 'আজকের সব কার্ড শেষ' });
    tasks.push({ ok: !!daily, href: '#/daily', t: 'আজকের অনুশীলনী (১৫ প্রশ্ন)', s: daily ? 'সম্পন্ন: ' + bn(daily.c) + '/' + bn(daily.n) + ' সঠিক' : 'সব বিষয় মিলিয়ে, ১০ মিনিট' });
    if (has('Mistakes') && om) tasks.push({ ok: false, href: '#/mistakes', t: bn(om) + 'টি ভুল শোধরানো বাকি', s: 'ভুলের খাতা থেকে আবার চেষ্টা করুন' });

    app.innerHTML =
      '<section class="hello">' + UI.doyel() +
      '<h1>' + UI.greet() + '!</h1><p>' + msg + '</p>' +
      '<div class="row">' +
      '<a class="pill" href="#/me">' + icon('fire') + bn(st) + ' দিন</a>' +
      '<a class="pill" href="#/me">' + icon('zap') + bn(P.xp) + ' XP · লেভেল ' + bn(lv.n) + '</a>' +
      (e ? '<a class="pill" href="#/path">' + icon('target') + esc(e.short) + (dl != null && dl >= 0 ? ' · ' + bn(dl) + ' দিন বাকি' : '') + '</a>' : '<a class="pill" href="#/start">' + icon('target') + 'লক্ষ্য-পদ বাছাই করুন</a>') +
      '</div></section>' +
      (dl != null && dl >= 0 && dl <= 7 && has('LastMinute') ? '<a class="notice-strip" href="#/lastminute" style="margin-top:12px">' + icon('zap') + '<div><b>শেষ মুহূর্তের প্রস্তুতি মোড</b> — শুধু ★★★ টপিক, এক পাতার সারসংক্ষেপ আর ভুলের খাতা।</div></a>' : '') +
      '<div class="grid cols-2" style="margin-top:14px">' +
      card('<div class="goal-card">' + UI.ring(g.pct, 92, 10, g.met ? 'var(--gold)' : 'var(--brand)', '<b>' + bn(g.done) + '</b><span>/' + bn(g.min) + ' মিনিট</span>') +
        '<div><b>আজকের লক্ষ্য</b><div class="small muted">' + (g.met ? 'লক্ষ্য পূরণ হয়েছে — অসাধারণ!' : 'আর ' + bn(Math.max(0, g.min - g.done)) + ' মিনিট পড়লেই লক্ষ্য পূরণ') + '</div>' +
        '<div class="kpis" style="margin-top:10px"><div class="kpi"><b>' + bn(td.q) + '</b><span>প্রশ্ন</span></div><div class="kpi"><b>' + (td.q ? bn(Math.round(td.c / td.q * 100)) + '%' : '—') + '</b><span>সঠিক</span></div><div class="kpi"><b>' + bn(td.x) + '</b><span>XP</span></div></div></div></div>') +
      card('<h3 style="margin-bottom:4px">আজকের কাজ</h3><ul class="todo">' + tasks.map(function (t) {
        return '<li class="' + (t.ok ? 'ok' : '') + '"><span class="ck">' + icon('check') + '</span><a class="tt" href="' + t.href + '">' + esc(t.t) + '<small>' + esc(t.s) + '</small></a>' + icon('right') + '</li>';
      }).join('') + '</ul>') +
      '</div>' +
      readinessCard(e) +
      '<div id="tjobs"></div>' +
      sec('দ্রুত যান') +
      '<div class="tiles">' +
      UI.tile({ href: '#/path', icon: 'path', title: 'আমার শেখার পথ', sub: e ? esc(e.short) + ' পরীক্ষার ধাপে ধাপে' : 'লক্ষ্য-পদ বাছাই করলে তৈরি হবে', color: 'var(--brand)' }) +
      UI.tile({ href: '#/bank', icon: 'grid', title: 'প্রশ্নব্যাংক', sub: bn(Prep.subjects().reduce(function (a, s) { return a + Prep.bankSize(s.id); }, 0)) + ' প্রশ্ন, অধ্যায় ধরে', color: 'var(--blue)' }) +
      UI.tile({ href: '#/exam', icon: 'test', title: 'মডেল টেস্ট', sub: 'সময় ধরে পূর্ণ পরীক্ষা', color: 'var(--accent)' }) +
      UI.tile({ href: '#/career', icon: 'brief', title: 'চাকরির খবর', sub: 'নতুন বিজ্ঞপ্তি ও ফলাফল', color: 'var(--gold)' }) +
      '</div>' +
      trickOfDay() + '<div id="installBox"></div>';
    targetJobs(app.querySelector('#tjobs'), e);
    if (window.App && App.showInstall) App.showInstall();
  }
  function readinessCard(e) {
    if (!e) return card(UI.say('কোন পদের জন্য প্রস্তুতি নিচ্ছেন জানালে আমি হিসাব করে বলব আজ পরীক্ষা দিলে আনুমানিক কত নম্বর পেতেন, আর কোন টপিক পড়লে নম্বর সবচেয়ে বেশি বাড়বে।') + '<a class="btn block" href="#/start">' + icon('target') + 'লক্ষ্য-পদ বাছাই করুন</a>', '', 'margin-top:12px');
    var r = Track.readiness();
    return card('<div class="row" style="align-items:flex-start"><div style="flex:1;min-width:0"><div class="muted small">আজ পরীক্ষা দিলে আনুমানিক নম্বর</div>' +
      '<div class="score-big">' + bn(Math.round(r.score)) + '<small> / ' + bn(r.total) + '</small></div><div class="small muted">' + esc(e.name) + ' · ' + (e.stages[0] ? esc(e.stages[0].name) : '') + '</div></div>' +
      UI.ring(r.pct, 70, 8, r.pct >= 60 ? 'var(--brand)' : r.pct >= 40 ? 'var(--gold)' : 'var(--accent)', '<b>' + bn(r.pct) + '%</b><span>প্রস্তুতি</span>') + '</div>' +
      (r.gains.length ? '<div class="small" style="margin-top:10px"><b>যে টপিক পড়লে নম্বর সবচেয়ে বেশি বাড়বে</b></div>' + r.gains.slice(0, 3).map(function (x) {
        return '<a class="gain" href="#/learn/' + x.lid + '">' + UI.stars(x.imp) + '<span>' + esc(x.title) + '</span><span class="plus">+' + bn(Math.max(0.5, Math.round(x.gain * 2) / 2)) + '</span></a>';
      }).join('') : '') +
      '<p class="small muted" style="margin:8px 0 0">হিসাবটি আপনার সাম্প্রতিক উত্তরের নির্ভুলতা ও টপিকের গুরুত্ব থেকে আনুমানিক; যত বেশি অনুশীলন করবেন, তত নির্ভুল হবে।</p>', '', 'margin-top:12px');
  }
  function targetJobs(el, e) {
    if (!el || !window.Jobs) return;
    Jobs.load().then(function (d) {
      if (!el.isConnected) return;
      var s = Jobs.summary(d), list = [];
      if (e) list = (d.jobs || []).filter(function (j) { var m = EXAMS.matchTitle(j.titleBn + ' ' + (j.titleEn || '')); return m && m.id === e.id && GradeGuess.inRange(j.grade); }).slice(0, 3);
      el.innerHTML = sec(list.length ? 'আপনার লক্ষ্য-পদের বিজ্ঞপ্তি' : 'চাকরির খবর', ['#/career', 'সব দেখুন']) +
        (list.length ? '<div id="tjl">' + list.map(function (j) { return Jobs.card(j); }).join('') + '</div>'
          : '<a class="card tool-card" href="#/jobs"><span class="ic">' + icon('brief') + '</span><span><b>' + bn(s.total) + 'টি চলমান বিজ্ঞপ্তি · ' + bn(s.vacancies) + '+ শূন্যপদ</b><span>' + bn(s.fresh) + 'টি নতুন (গত তিন দিনে) · ' + bn(s.closing) + 'টির সময় শেষ হচ্ছে</span></span></a>');
      if (list.length) Jobs.bindCards(el.querySelector('#tjl'), list);
    }).catch(function () { });
  }
  function trickOfDay() {
    var x = window.Tricks && Tricks.ofTheDay();
    if (!x) return '';
    return '<div class="card" style="margin-top:14px"><div class="row" style="align-items:flex-start"><span class="glyph sm" style="background:var(--purple)">' + icon('brain') + '</span>' +
      '<div style="flex:1;min-width:0"><div class="muted small">আজকের মনে রাখার কৌশল</div><b>' + esc(x.t) + '</b>' + (x.q ? '<div class="small" style="margin-top:4px">নিজেকে প্রশ্ন করুন: ' + esc(x.q[0]) + '</div>' : '') + '</div>' +
      '<a class="btn sm soft" href="' + x.href + '">পড়ুন</a></div></div>';
  }

  /* ---------- শিখুন ---------- */
  function tracks() { return Packs.tracks ? Packs.tracks() : []; }
  function learn(app, q) {
    var p = Track.profile(), tr = tracks(), tid = (q && q.t) || p.track || 'general';
    var t = tr.find(function (x) { return x.id === tid; }) || tr[0];
    var pp = window.Path ? Path.progress() : null;
    app.innerHTML = '<div class="hub-head"><div><h1>শিখুন</h1><p>বিষয় ও অধ্যায় ধরে সাজানো পাঠ — প্রতিটিতে কৌশল, অনুশীলনী আর দক্ষতার হিসাব।</p></div></div>' +
      (pp ? '<a class="card tool-card" href="#/path" style="margin-bottom:12px"><span class="ic">' + icon('path') + '</span><span style="flex:1;min-width:0"><b>আমার শেখার পথ: ' + esc(pp.exam.short) + '</b><span>' + bn(pp.done) + '/' + bn(pp.total) + ' পাঠ সম্পন্ন' + (pp.perDay ? ' · দিনে ' + bn(pp.perDay) + 'টি পাঠ পড়লে সময়মতো শেষ' : '') + '</span><div class="bar" style="margin-top:6px"><i style="width:' + pp.pct + '%"></i></div></span></a>'
        : '<a class="card tool-card" href="#/start" style="margin-bottom:12px"><span class="ic">' + icon('target') + '</span><span><b>নিজের শেখার পথ তৈরি করুন</b><span>লক্ষ্য-পদ ও পরীক্ষার তারিখ দিলে বেশি নম্বরের বিষয় আগে রেখে দিনভিত্তিক পথ তৈরি হবে</span></span></a>') +
      '<nav class="track-tabs" aria-label="ট্র্যাক">' + tr.map(function (x) { return '<a href="#/learn?t=' + x.id + '" class="' + (x.id === t.id ? 'on' : '') + '">' + esc(x.name) + '</a>'; }).join('') + '</nav>' +
      (t ? '<p class="small muted" style="margin:0 0 10px">' + esc(t.desc || '') + '</p>' : '') +
      '<div class="grid cols-3">' + (t ? t.subjects : []).map(subjectCard).join('') + '</div>' +
      '<div class="tiles" style="margin-top:14px">' +
      UI.tile({ href: '#/map', icon: 'map', title: 'দক্ষতা মানচিত্র', sub: 'কোন টপিক শেখা, কোনটি বাকি', color: 'var(--m3)' }) +
      UI.tile({ href: '#/tricks', icon: 'brain', title: 'মনে রাখার কৌশল', sub: 'স্মরণসূত্র ও শিক্ষকদের পদ্ধতি', color: 'var(--purple)' }) +
      UI.tile({ href: '#/search', icon: 'search', title: 'পাঠ্যসূচিতে খুঁজুন', sub: 'যেকোনো টপিক বা শব্দ', color: 'var(--blue)' }) +
      UI.tile({ href: '#/lab', icon: 'zap', title: 'হাতে-কলমে', sub: 'ওহমের সূত্র, সংখ্যা পদ্ধতি, জমির একক', color: 'var(--gold)' }) +
      '</div>' + Prep.studyMethod();
  }
  function subjectCard(sid) {
    var m = Packs.meta(sid); if (!m) return '';
    var g = Prep.glyph(m);
    if (!m.ready || !m.lessons.length) {
      return '<a class="card subject-card soon" href="#/prep/' + sid + '"><div class="row">' + g + '<div style="flex:1;min-width:0"><h3>' + esc(m.name) + '</h3><div class="muted small">' + esc(m.desc || '') + '</div></div></div>' +
        '<div class="row small"><span class="soon-chip">প্রস্তুত হচ্ছে</span><span class="muted">' + bn((m.planned || []).length) + 'টি টপিক পরিকল্পিত</span></div></a>';
    }
    var sm = Track.subjectMastery(sid);
    return '<a class="card subject-card" href="#/prep/' + sid + '"><div class="row">' + g + '<div style="flex:1;min-width:0"><h3>' + esc(m.name) + '</h3><div class="muted small">' + esc(m.desc || '') + '</div></div>' +
      UI.ring(sm.pct, 50, 6, m.color, '<b style="font-size:.8rem">' + bn(sm.pct) + '%</b>') + '</div>' + UI.lvbar(sm.cnt) +
      '<div class="row small muted"><span>' + bn(m.lessons.length) + 'টি পাঠ · ' + bn(m.bank) + 'টি প্রশ্ন</span><span class="spacer"></span><span>আয়ত্ত ' + bn(sm.cnt[3]) + ' · দক্ষ ' + bn(sm.cnt[2]) + '</span></div>' +
      (m.planned && m.planned.length ? '<div class="small muted">+ ' + bn(m.planned.length) + 'টি নতুন পাঠ প্রস্তুত হচ্ছে</div>' : '') + '</a>';
  }

  /* ---------- বিষয়ের পাতা ---------- */
  function subject(app, sid, q) {
    var m = Packs.meta(sid);
    if (!m) { app.innerHTML = '<div class="empty card">বিষয়টি পাওয়া যায়নি। <a href="#/learn">শিখুন পাতায় ফিরুন</a></div>'; return; }
    var f = (q && q.f) || 'all', head = '<div class="breadcrumb"><a href="#/learn">শিখুন</a> › ' + esc(m.name) + '</div>' +
      '<div class="row">' + Prep.glyph(m) + '<div style="flex:1;min-width:0"><h1 style="margin:0">' + esc(m.name) + '</h1><div class="muted">' + esc(m.desc || '') + '</div></div></div>';
    var planned = (m.planned || []).map(function (x, i) { return '<div class="planned"><span class="num">' + bn(m.lessons.length + i + 1) + '</span><span style="flex:1;min-width:0">' + esc(x.title) + '</span>' + UI.stars(x.imp) + '<span class="soon-chip">প্রস্তুত হচ্ছে</span></div>'; }).join('');
    if (!m.ready || !m.lessons.length) {
      app.innerHTML = head + card(UI.say('এই অংশের পাঠ এখন লেখা হচ্ছে। প্রতিটি টপিক সহজ ব্যাখ্যা, শিক্ষকের কৌশল, সাধারণ ভুল, অনুশীলনী ও ফ্ল্যাশকার্ডসহ আসবে। ততদিন সাধারণ অংশ (বাংলা, ইংরেজি, গণিত, সাধারণ জ্ঞান) পড়ে এগিয়ে থাকুন — ১০ম গ্রেডেও এই অংশে বড় নম্বর থাকে।') +
        '<a class="btn" href="#/learn?t=general">সাধারণ অংশ পড়ুন</a>', '', 'margin-top:14px') +
        (planned ? '<div class="section-title"><h2>পরিকল্পিত টপিক (' + bn(m.planned.length) + ')</h2></div><div class="card lesson-list" style="padding:0;overflow:hidden">' + planned + '</div>' : '');
      return;
    }
    var sm = Track.subjectMastery(sid), T = store.get('tstat', {}), b = store.get('quiz_best', {});
    var rows = sm.lessons.map(function (x, i) { return { i: i, x: x, s: T[x.id] }; }).filter(function (r) {
      if (f === 'imp') return r.x.imp >= 3;
      if (f === 'todo') return r.x.m.lv < 2;
      if (f === 'weak') return r.x.m.acc != null && r.x.m.acc < 0.6;
      return true;
    });
    app.innerHTML = head +
      card('<div class="row" style="align-items:center">' + UI.ring(sm.pct, 78, 9, m.color, '<b>' + bn(sm.pct) + '%</b><span>দক্ষতা</span>') +
        '<div style="flex:1;min-width:200px"><div class="row small"><span class="mlv m3">আয়ত্ত ' + bn(sm.cnt[3]) + '</span><span class="mlv m2">দক্ষ ' + bn(sm.cnt[2]) + '</span><span class="mlv m1">পরিচিত ' + bn(sm.cnt[1]) + '</span><span class="mlv m0">বাকি ' + bn(sm.cnt[0]) + '</span></div>' +
        '<div style="margin-top:8px">' + UI.lvbar(sm.cnt) + '</div></div></div>' +
        '<div class="row" style="margin-top:12px"><a class="btn sm" href="#/bank/' + sid + '">' + icon('grid') + 'প্রশ্নব্যাংক</a><a class="btn sm soft" href="#/exam?s=' + sid + '">' + icon('test') + 'মডেল টেস্ট</a><a class="btn sm ghost" href="#/revise?s=' + sid + '">' + icon('cards') + 'ফ্ল্যাশকার্ড</a>' +
        (m.tricks ? '<a class="btn sm ghost" href="#/tricks/' + sid + '">' + icon('brain') + bn(m.tricks) + 'টি কৌশল</a>' : '') + '</div>', '', 'margin-top:14px') +
      '<div class="row" style="margin:14px 0 8px"><div class="seg">' + [['all', 'সব পাঠ'], ['imp', '★★★ শুধু'], ['todo', 'বাকি'], ['weak', 'দুর্বল']].map(function (x) {
        return '<a class="chipbtn' + (f === x[0] ? ' on' : '') + '" href="#/prep/' + sid + (x[0] === 'all' ? '' : '?f=' + x[0]) + '">' + x[1] + '</a>';
      }).join('') + '</div></div>' +
      '<div class="card lesson-list" style="padding:0;overflow:hidden">' + (rows.length ? rows.map(function (r) {
        var x = r.x, lv = x.m.lv;
        return '<a href="#/learn/' + x.id + '" class="' + (lv ? 'done' : '') + '"><span class="num ' + (lv >= 2 ? 'm' + lv : '') + '">' + (lv ? '✓' : bn(r.i + 1)) + '</span><span style="flex:1;min-width:0"><b>' + esc(x.title) + '</b><br><span class="muted small">' + esc((m.lessons[r.i] || {}).summary || '') + '</span></span>' +
          '<span class="meta2">' + UI.stars(x.imp) + UI.mlv(x.m) + (x.m.acc != null ? '<span class="small muted">' + bn(Math.round(x.m.acc * 100)) + '% সঠিক</span>' : (x.id in b ? '<span class="small muted">' + bn(b[x.id]) + '%</span>' : '')) + '</span></a>';
      }).join('') : '<div class="empty">এই ছাঁকনিতে কোনো পাঠ নেই।</div>') + (f === 'all' ? planned : '') + '</div>' +
      '<p class="small muted" style="margin-top:10px">★ চিহ্ন টপিকের গুরুত্ব (সম্পাদকীয় মূল্যায়ন: প্রচলিত নিয়োগ পরীক্ষায় কত ঘন ঘন আসে)। দক্ষতার স্তর হিসাব হয় আপনার সাম্প্রতিক উত্তর আর বিরতি দিয়ে মনে রাখার ফল থেকে।</p>';
  }

  /* ---------- দক্ষতা মানচিত্র ---------- */
  function map(app) {
    var p = Track.profile(), sids = (Packs.track('general') || { subjects: [] }).subjects.slice();
    if (p.tech) sids = [p.tech, 'dip-common'].concat(sids);
    var tot = [0, 0, 0, 0], pl = 0, D = store.get('lesson_done', {}), T = store.get('tstat', {});
    var html = sids.map(function (sid) {
      var m = Packs.meta(sid); if (!m) return '';
      var cells = m.lessons.map(function (l) { var x = Track.masteryOf(l.id, T, D); tot[x.lv]++; return '<a class="c' + x.lv + ' imp' + (l.imp || 2) + '" href="#/learn/' + l.id + '" title="' + esc(l.title) + ' — ' + Track.MLABEL[x.lv] + '"></a>'; }).join('') +
        (m.planned || []).map(function (x) { pl++; return '<span class="pl imp' + x.imp + '" title="' + esc(x.title) + ' — প্রস্তুত হচ্ছে"></span>'; }).join('');
      return '<div class="mmap-sub"><h3>' + Prep.glyph(m, true) + '<a href="#/prep/' + sid + '">' + esc(m.name) + '</a></h3><div class="mmap">' + cells + '</div></div>';
    }).join('');
    var all = tot[0] + tot[1] + tot[2] + tot[3];
    app.innerHTML = '<div class="breadcrumb"><a href="#/learn">শিখুন</a> › দক্ষতা মানচিত্র</div><div class="hub-head"><div><h1>দক্ষতা মানচিত্র</h1><p>প্রতিটি ঘর একটি টপিক। রং দেখে বুঝুন কী শেখা হয়েছে আর কী বাকি; ঘরে চাপ দিলে পাঠ খুলবে।</p></div></div>' +
      card('<div class="kpis" style="grid-template-columns:repeat(4,1fr)"><div class="kpi"><b style="color:var(--m3)">' + bn(tot[3]) + '</b><span>আয়ত্ত</span></div><div class="kpi"><b style="color:var(--m2)">' + bn(tot[2]) + '</b><span>দক্ষ</span></div><div class="kpi"><b style="color:#b07a00">' + bn(tot[1]) + '</b><span>পরিচিত</span></div><div class="kpi"><b>' + bn(tot[0]) + '</b><span>না-শুরু</span></div></div>' +
        '<div style="margin-top:10px">' + UI.lvbar(tot) + '</div><div class="row" style="margin-top:8px">' + UI.legend() + '<span class="small muted">· ★ = অত্যন্ত গুরুত্বপূর্ণ · ফাঁপা ঘর = প্রস্তুত হচ্ছে (' + bn(pl) + ')</span></div>') +
      card(html, '', 'margin-top:12px') +
      '<p class="small muted">মোট ' + bn(all) + 'টি তৈরি পাঠ। স্তর: <b>পরিচিত</b> — পাঠ পড়েছেন বা কয়েকটি প্রশ্ন করেছেন; <b>দক্ষ</b> — সাম্প্রতিক উত্তরের ৭০%+ সঠিক; <b>আয়ত্ত</b> — ৮৫%+ সঠিক এবং কয়েক দিনের বিরতিতেও মনে আছে। এক মাস চর্চা না হলে স্তর এক ধাপ নামে।</p>';
  }

  /* ---------- অনুশীলন ---------- */
  function practice(app) {
    var P = Track.prog(), hist = store.get('exam_history', []), daily = store.get('daily_log', {})[today()], om = openMistakes();
    var tiles = [
      { href: '#/bank', icon: 'grid', title: 'প্রশ্নব্যাংক', sub: bn(Prep.subjects().reduce(function (a, s) { return a + Prep.bankSize(s.id); }, 0)) + ' প্রশ্ন · অধ্যায় ও গুরুত্ব ধরে', color: 'var(--blue)' },
      { href: '#/exam', icon: 'test', title: 'মডেল টেস্ট', sub: 'পদভিত্তিক মানবণ্টন, নেতিবাচক নম্বর', color: 'var(--accent)' },
      { href: '#/past', icon: 'pdf', title: 'প্রশ্নপত্র', sub: 'পদভিত্তিক মডেল ও যাচাইকৃত বিগত প্রশ্ন', color: 'var(--purple)' },
      { href: '#/daily', icon: 'cal', title: 'আজকের অনুশীলনী', sub: daily ? 'সম্পন্ন: ' + bn(daily.c) + '/' + bn(daily.n) : '১৫ প্রশ্ন · ১০ মিনিট', color: 'var(--brand)', count: daily ? 0 : 15, countG: true },
      has('Mistakes') ? { href: '#/mistakes', icon: 'xcircle', title: 'ভুলগুলো আবার', sub: 'শুধু ভুল প্রশ্ন দিয়ে পরীক্ষা', color: 'var(--accent)', count: om } : null,
      has('Games') ? { href: '#/games', icon: 'game', title: 'খেলায় শিখি', sub: 'মিলাও ও ৬০ সেকেন্ডের স্পিড রাউন্ড', color: 'var(--gold)' } : null,
      has('Written') ? { href: '#/written', icon: 'pen', title: 'লিখিত অনুশীলন', sub: 'পত্র, অনুবাদ, রচনা — মডেল উত্তরসহ', color: 'var(--brand)' } : null,
      has('Viva') ? { href: '#/viva', icon: 'mic', title: 'ভাইভা প্রস্তুতি', sub: 'সম্ভাব্য প্রশ্ন, টাইমার ও নিজের রেকর্ড', color: 'var(--blue)' } : null,
      { href: '#/typing', icon: 'key', title: 'টাইপিং পরীক্ষা', sub: 'বাংলা ও ইংরেজি গতি', color: 'var(--muted)' },
      { href: '#/submit', icon: 'flag', title: 'প্রশ্নপত্র জমা দিন', sub: 'আপনার পরীক্ষার প্রশ্ন সবার কাজে লাগান', color: 'var(--brand-3, var(--brand))' }
    ].filter(Boolean);
    var last = hist.slice(-8);
    app.innerHTML = '<div class="hub-head"><div><h1>অনুশীলন</h1><p>নিজে উত্তর মনে করার চেষ্টাই সবচেয়ে কার্যকর শেখা — প্রতিদিন কিছু প্রশ্ন করুন।</p></div></div>' +
      card('<div class="kpis"><div class="kpi"><b>' + bn(P.q) + '</b><span>মোট প্রশ্ন</span></div><div class="kpi"><b>' + (P.q ? bn(Math.round(P.c / P.q * 100)) + '%' : '—') + '</b><span>নির্ভুলতা</span></div><div class="kpi"><b>' + bn(P.ex) + '</b><span>মডেল টেস্ট</span></div></div>') +
      '<div class="tiles" style="margin-top:12px">' + tiles.map(UI.tile).join('') + '</div>' +
      (last.length ? card('<h3>সাম্প্রতিক মডেল টেস্ট</h3><div class="chart-bars" style="height:110px">' + last.map(function (h) {
        return '<div title="' + U.fmtDate(h.t) + ': ' + bn(h.pct) + '%"><i style="height:' + Math.max(3, h.pct) + '%;' + (h.pct < 50 ? 'background:var(--accent)' : '') + '"></i><span>' + bn(h.pct) + '%</span></div>';
      }).join('') + '</div>', '', 'margin-top:12px') : '') +
      weakTopics();
  }
  function weakTopics() {
    var T = store.get('tstat', {}), list = [];
    Object.keys(T).forEach(function (k) {
      if (k.indexOf('s:') === 0) return;
      var s = T[k]; if (!s.h || s.h.length < 4) return;
      var a = s.h.split('').filter(function (c) { return c === '1'; }).length / s.h.length;
      if (a < 0.6) { var sid = Packs.lessonSubject(k), m = sid && Packs.meta(sid), l = m && m.lessons.find(function (x) { return x.id === k; }); if (l) list.push({ l: l, m: m, a: a }); }
    });
    if (!list.length) return '';
    list.sort(function (a, b) { return a.a - b.a; });
    return sec('যেসব টপিকে বেশি ভুল হচ্ছে') + card(list.slice(0, 6).map(function (x) {
      return '<a class="gain" href="#/learn/' + x.l.id + '">' + Prep.glyph(x.m, true) + '<span>' + esc(x.l.title) + '</span><span class="plus" style="color:var(--accent)">' + bn(Math.round(x.a * 100)) + '%</span></a>';
    }).join(''));
  }

  /* ---------- রিভিশন ---------- */
  function review(app) {
    var due = Prep.SRS.dueCount(), om = openMistakes(), nc = noteCount(), p = Track.profile(), dl = UI.daysTo(p.date);
    var T = store.get('tstat', {}), D = store.get('lesson_done', {}), stale = [];
    Object.keys(T).forEach(function (k) { if (k.indexOf('s:') === 0) return; var x = Track.masteryOf(k, T, D); if (x.stale) stale.push(k); });
    var tiles = [
      has('Mistakes') ? { href: '#/mistakes', icon: 'xcircle', title: 'ভুলের খাতা', sub: 'ভুলের কারণ, বারবার ভুল ও শোধরানোর হিসাব', color: 'var(--accent)', count: om } : null,
      has('Notebook') ? { href: '#/notes', icon: 'note', title: 'আমার নোট ও হাইলাইট', sub: 'পাঠে দাগানো অংশ ও নিজের নোট', color: 'var(--gold)', count: nc, countG: true } : null,
      { href: '#/tricks', icon: 'brain', title: 'মনে রাখার কৌশল', sub: 'স্মরণসূত্র, ছক ও শর্টকাট', color: 'var(--purple)' },
      has('Sheets') ? { href: '#/sheets', icon: 'layers', title: 'এক পাতার সারসংক্ষেপ', sub: 'প্রতিটি বিষয়ের মূল কথা এক নজরে', color: 'var(--blue)' } : null,
      has('LastMinute') ? { href: '#/lastminute', icon: 'zap', title: 'শেষ মুহূর্তের প্রস্তুতি', sub: dl != null && dl >= 0 ? 'পরীক্ষার আর ' + bn(dl) + ' দিন' : 'শুধু ★★★ টপিক ও ভুলগুলো', color: 'var(--fire)' } : null
    ].filter(Boolean);
    app.innerHTML = '<div class="hub-head"><div><h1>রিভিশন</h1><p>ভুলে যাওয়ার ঠিক আগমুহূর্তে ঝালাই — শেখা স্থায়ী করার সবচেয়ে কার্যকর উপায়।</p></div></div>' +
      '<a class="card tool-card" href="#/revise" style="border-color:var(--brand)"><span class="ic">' + icon('cards') + '</span><span style="flex:1;min-width:0"><b>' + (due ? 'আজকের রিভিশন: ' + bn(due) + 'টি কার্ড' : 'আজকের রিভিশন শেষ') + '</b><span>' + (due ? 'ফ্ল্যাশকার্ড, আগের ভুল ও কৌশল মিলিয়ে — আনুমানিক ' + bn(Math.max(1, Math.round(due * 0.25))) + ' মিনিট' : 'নতুন পাঠ পড়লে আরও কার্ড যুক্ত হবে') + '</span></span><span class="btn sm">' + (due ? 'শুরু' : 'দেখুন') + '</span></a>' +
      '<div class="tiles" style="margin-top:12px">' + tiles.map(UI.tile).join('') + '</div>' +
      (stale.length ? sec('ঝালাই দরকার') + card('<p class="small muted" style="margin-top:0">এই টপিকগুলোতে আগে ভালো করেছিলেন, কিন্তু এক মাসের বেশি চর্চা হয়নি।</p>' + stale.slice(0, 8).map(function (k) {
        var sid = Packs.lessonSubject(k), m = sid && Packs.meta(sid), l = m && m.lessons.find(function (x) { return x.id === k; });
        return l ? '<a class="gain" href="#/learn/' + k + '">' + Prep.glyph(m, true) + '<span>' + esc(l.title) + '</span><span class="plus">' + icon('right') + '</span></a>' : '';
      }).join('')) : '');
  }

  /* ---------- আমার যাত্রা ---------- */
  function me(app) {
    var P = Track.prog(), lv = Track.level(P.xp), st = Prep.streak(), p = Track.profile(), e = p.exam && EXAMS.get(p.exam);
    var D = store.get('day_stats', {}), secs = 0; Object.keys(D).forEach(function (k) { secs += D[k].s || 0; });
    var done = Object.keys(Prep.done()).length, all = Packs.all().reduce(function (a, s) { return a + (s.ready ? s.lessons.length : 0); }, 0);
    var r = e ? Track.readiness() : null, bd = Track.badges(), got = bd.filter(function (b) { return b.at; }).length;
    app.innerHTML = '<div class="hub-head"><div><h1>আমার যাত্রা</h1><p>কতটুকু শিখলেন, কী বাকি, কোথায় ভুল হচ্ছে — সব এক জায়গায়। তথ্য কেবল এই ফোনেই থাকে।</p></div></div>' +
      '<div class="grid cols-2">' +
      card('<div class="lvl-card"><div class="lvl-badge">' + bn(lv.n) + '</div><div><b style="font-size:1.1rem">লেভেল ' + bn(lv.n) + ': ' + lv.name + '</b><div class="small muted">' + bn(P.xp) + ' XP · পরের লেভেল ' + bn(lv.hi) + ' XP-তে</div><div class="bar gold" style="margin-top:8px"><i style="width:' + lv.pct + '%"></i></div></div></div>') +
      card('<div class="row" style="align-items:center"><span class="streak-pill' + (st ? '' : ' off') + '" style="font-size:1.2rem;padding:8px 14px">' + icon('fire') + bn(st) + ' দিন</span><div style="flex:1"><b>টানা পড়ার স্ট্রিক</b><div class="small muted">স্ট্রিক-ঢাল: ' + (P.shield ? '🛡️'.repeat(P.shield) : 'নেই') + ' — প্রতি ৭ দিনের স্ট্রিকে একটি (সর্বোচ্চ ২টি); এক দিন বাদ পড়লে স্ট্রিক রক্ষা করে।</div></div></div>' +
        '<div style="margin-top:10px">' + UI.heat() + '</div>') +
      '</div>' +
      card('<div class="kpis" style="grid-template-columns:repeat(3,1fr)"><div class="kpi"><b>' + bn(done) + '/' + bn(all) + '</b><span>পাঠ সম্পন্ন</span></div><div class="kpi"><b>' + bn(P.q) + '</b><span>প্রশ্নের উত্তর</span></div><div class="kpi"><b>' + (P.q ? bn(Math.round(P.c / P.q * 100)) + '%' : '—') + '</b><span>নির্ভুলতা</span></div>' +
        '<div class="kpi"><b>' + bn(Math.round(secs / 3600 * 10) / 10) + '</b><span>ঘণ্টা পড়া</span></div><div class="kpi"><b>' + bn(P.ex) + '</b><span>মডেল টেস্ট</span></div><div class="kpi"><b>' + bn(P.solved) + '</b><span>ভুল শোধরানো</span></div></div>', '', 'margin-top:12px') +
      card('<div class="row"><h3 style="margin:0">গত ১৪ দিনের পড়ার সময়</h3><span class="spacer"></span><span class="small muted">লক্ষ্য: দিনে ' + bn(p.goal) + ' মিনিট</span></div>' + UI.bars(Track.lastDays(14), p.goal), '', 'margin-top:12px') +
      (r ? card('<div class="row"><h3 style="margin:0">প্রস্তুতি: ' + esc(e.short) + '</h3><span class="spacer"></span><b>' + bn(Math.round(r.score)) + '/' + bn(r.total) + '</b></div>' + r.subjects.map(function (x) {
        var m = Packs.meta(x.sid), pc = Math.round(x.p * 100);
        return '<div style="margin:8px 0"><div class="row small"><span>' + esc(m ? m.name : x.sid) + ' <span class="muted">(' + bn(x.marks) + ' নম্বর)</span></span><span class="spacer"></span>' + (x.ready ? '<b>' + bn(pc) + '%</b>' : '<span class="soon-chip">প্রস্তুত হচ্ছে</span>') + '</div><div class="bar' + (pc < 45 ? ' red' : '') + '"><i style="width:' + pc + '%"></i></div></div>';
      }).join('') + '<a class="small" href="#/map">দক্ষতা মানচিত্র দেখুন →</a>', '', 'margin-top:12px') : '') +
      card('<div class="row"><h3 style="margin:0">ব্যাজ</h3><span class="spacer"></span><span class="small muted">' + bn(got) + '/' + bn(bd.length) + '</span></div><div class="badges" style="margin-top:10px">' + bd.map(function (b) {
        return '<div class="bdg' + (b.at ? '' : ' lock') + '" title="' + esc(b.desc) + '"><span class="e">' + b.icon + '</span><b>' + esc(b.name) + '</b><small>' + (b.at ? U.fmtDate(b.at) : esc(b.desc)) + '</small></div>';
      }).join('') + '</div>', '', 'margin-top:12px') +
      card('<h3>লক্ষ্য ও সেটিংস</h3><div class="small" style="margin-bottom:10px">' + (e ? 'লক্ষ্য-পদ: <b>' + esc(e.name) + '</b>' + (p.tech ? ' (' + esc((Packs.meta(p.tech) || {}).name || p.tech) + ')' : '') + (p.date ? ' · পরীক্ষা: ' + U.fmtDate(p.date + 'T00:00:00+06:00') : '') + ' · দৈনিক লক্ষ্য ' + bn(p.goal) + ' মিনিট' : 'লক্ষ্য-পদ এখনো বাছাই করেননি।') + '</div>' +
        '<div class="row"><a class="btn sm" href="#/start">' + icon('target') + 'লক্ষ্য বদলান</a><a class="btn sm ghost" href="#/settings">' + icon('gear') + 'সেটিংস ও ব্যাকআপ</a><a class="btn sm ghost" href="#/offline">' + icon('download') + 'অফলাইন প্যাক</a><a class="btn sm ghost" href="#/about">' + icon('info') + 'পরিচিতি</a></div>', '', 'margin-top:12px');
  }

  /* ---------- চাকরি ---------- */
  function quick(h, ic, t, d) { return '<a class="card tool-card" href="' + h + '"><span class="ic">' + icon(ic) + '</span><span><b>' + t + '</b><span>' + d + '</span></span></a>'; }
  function career(app) {
    app.innerHTML =
      '<section class="hero"><div class="sun" aria-hidden="true"></div>' +
      '<h1>১০ থেকে ২০ গ্রেডের সরকারি চাকরি</h1>' +
      '<p>নতুন বিজ্ঞপ্তি, পরীক্ষার সময়সূচি, প্রবেশপত্র ও ফলাফল প্রকাশিত হলেই স্বয়ংক্রিয়ভাবে এখানে যুক্ত হয়। যেকোনো বিজ্ঞপ্তি থেকে এক চাপে সেই পদের প্রস্তুতি শুরু করুন।</p>' +
      '<form class="search" id="hs"><input type="search" id="hq" placeholder="পদের নাম লিখুন, যেমন: অফিস সহায়ক" aria-label="বিজ্ঞপ্তি খুঁজুন"><button class="btn">' + icon('search') + '<span>খুঁজুন</span></button></form></section>' +
      '<div class="stats" id="hstats">' + ['g', 'y', 'r', 'b'].map(function (c) { return '<div class="stat ' + c + '"><b class="skeleton" style="height:28px;width:60%">&nbsp;</b><span>&nbsp;</span></div>'; }).join('') + '</div>' +
      '<div id="reminders"></div>' +
      '<div class="grid cols-q" style="margin-top:14px">' +
      quick('#/updates', 'mega', 'নোটিশ ও ফলাফল', 'সময়সূচি, প্রবেশপত্র, ফলাফল') +
      quick('#/saved', 'bookmark', 'সংরক্ষিত বিজ্ঞপ্তি', 'শেষ তারিখের আগে মনে করানো হয়') +
      quick('#/guide', 'check', 'আবেদনের নিয়ম', 'ফরম থেকে SMS-এ ফি জমা') +
      quick('#/photo', 'image', 'ছবি ও স্বাক্ষর', 'ঠিক মাপে তৈরি করুন') +
      quick('#/age', 'calc', 'বয়স হিসাব', 'যোগ্যতা যাচাই') +
      quick('#/services', 'grid', 'সব সেবা', 'নিয়োগ-পোর্টাল ও অন্যান্য') +
      '</div>' +
      '<div class="section-title"><h2>সর্বশেষ নিয়োগ বিজ্ঞপ্তি</h2><a href="#/jobs">সব দেখুন</a></div><div id="latest">' + Jobs.skeleton(3) + '</div>' +
      '<div id="closingWrap"></div>' +
      '<div class="section-title"><h2>পরীক্ষা ও ফলাফলের সাম্প্রতিক ঘোষণা</h2><a href="#/updates">সব দেখুন</a></div><div id="hnotices">' + Jobs.skeleton(2) + '</div>' +
      '<div class="card row" style="margin-top:14px">' + icon('bell') + '<span style="flex:1">নতুন বিজ্ঞপ্তি প্রকাশ হলেই ফোনে খবর পেতে নোটিফিকেশন চালু করুন।</span><button class="btn sm" id="nt">চালু করুন</button></div>';
    app.querySelector('#hs').onsubmit = function (e) { e.preventDefault(); location.hash = '#/jobs?q=' + encodeURIComponent(app.querySelector('#hq').value.trim()); };
    app.querySelector('#nt').onclick = function () { Jobs.enableNotifications(); };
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
  }

  window.Hubs = { home: home, learn: learn, subject: subject, map: map, practice: practice, review: review, me: me, career: career, continueTarget: continueTarget };
})();
