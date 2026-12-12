/* ===================== প্রথমবার চালু ও লক্ষ্য-পদভিত্তিক শেখার পথ =====================
 * পথ তৈরি: লক্ষ্য-পদের পরীক্ষায় যে বিষয়ের নম্বর বেশি, সেই বিষয়ের পাঠ বেশি ঘন ঘন আসে
 * (ওজনভিত্তিক পালাক্রম); বিষয়ের ভেতরে পাঠের স্বাভাবিক ক্রম বজায় থাকে। প্রতি ৫ পাঠে একটি ইউনিট ও চেকপয়েন্ট। */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;
  var UNIT = 5;

  function build(examId, tech) {
    var e = window.EXAMS && EXAMS.get(examId); if (!e) return null;
    var dist = EXAMS.marks(e, tech), qs = [], missing = [];
    Object.keys(dist).forEach(function (sid) {
      var m = Packs.meta(sid); if (!m) return;
      if (!m.ready || !m.lessons.length) { missing.push({ m: m, marks: dist[sid] }); return; }
      qs.push({ m: m, w: dist[sid], i: 0 });
    });
    var order = [];
    for (; ;) {
      var av = qs.filter(function (q) { return q.i < q.m.lessons.length; });
      if (!av.length) break;
      av.sort(function (a, b) { return (a.i + 1) / a.w - (b.i + 1) / b.w || b.w - a.w; });
      var q = av[0]; order.push({ s: q.m, l: q.m.lessons[q.i] }); q.i++;
    }
    var units = [];
    for (var i = 0; i < order.length; i += UNIT) units.push(order.slice(i, i + UNIT));
    return { exam: e, order: order, units: units, missing: missing, dist: dist };
  }
  function current() { var p = Track.profile(); return p.exam ? build(p.exam, p.tech) : null; }
  function next() {
    var b = current(); if (!b) return null;
    var d = Prep.done();
    return b.order.find(function (x) { return !d[x.l.id]; }) || null;
  }
  function progress() {
    var b = current(); if (!b) return null;
    var d = Prep.done(), done = b.order.filter(function (x) { return d[x.l.id]; }).length, total = b.order.length;
    var dl = UI.daysTo(Track.profile().date), left = total - done;
    return { exam: b.exam, done: done, total: total, pct: total ? Math.round(done / total * 100) : 0, daysLeft: dl, perDay: dl && dl > 0 && left ? Math.ceil(left / dl * 10) / 10 : null, left: left };
  }

  /* ---------- পথের পাতা ---------- */
  var OFF = [0, 52, 78, 52, 0, -52, -78, -52];
  function render(app) {
    var p = Track.profile(), b = current();
    if (!b) {
      app.innerHTML = '<div class="hub-head"><div><h1>আমার শেখার পথ</h1></div></div><div class="card">' + UI.say('কোন পদের জন্য পড়ছেন বললেই আমি সেই পরীক্ষার নম্বর-বণ্টন দেখে আপনার জন্য ধাপে ধাপে একটা পথ সাজিয়ে দেব। বেশি নম্বরের বিষয় আগে আসবে।') + '<a class="btn block" href="#/start">' + icon('target') + 'লক্ষ্য-পদ বাছাই করুন</a></div>';
      return;
    }
    var e = b.exam, d = Prep.done(), cp = store.get('path_cp', {}), pr = progress(), firstOpen = -1, n = 0;
    b.order.some(function (x, i) { if (!d[x.l.id]) { firstOpen = i; return true; } });
    var STATUS = { current: ['বিধিমালা অনুযায়ী', ''], example: ['সাম্প্রতিক নিয়োগের উদাহরণ', 'gold'], typical: ['প্রচলিত ধারা', 'gray'] };
    var stt = STATUS[e.status] || STATUS.typical;
    var avgMin = b.order.length ? Math.round(b.order.reduce(function (a, x) { return a + (x.l.min || 6) + 6; }, 0) / b.order.length) : 10;
    var html = '<div class="hub-head"><div><h1>আমার শেখার পথ</h1><p>' + esc(e.name) + (p.tech ? ' · ' + esc((Packs.meta(p.tech) || {}).name || '') : '') + '</p></div></div>' +
      '<div class="card"><div class="row"><span class="chip ' + stt[1] + '">' + stt[0] + '</span><span class="small muted">মানবণ্টন: ' + e.stages.map(function (s) { return esc(s.name) + (s.marks ? ' ' + bn(s.marks) : ''); }).join(' · ') + '</span></div>' +
      '<div class="pace" style="margin-top:10px"><div class="kpi"><b>' + bn(pr.done) + '/' + bn(pr.total) + '</b><span>পাঠ সম্পন্ন</span></div><div class="kpi"><b>' + (pr.daysLeft != null && pr.daysLeft >= 0 ? bn(pr.daysLeft) : '—') + '</b><span>দিন বাকি</span></div><div class="kpi"><b>' + (pr.perDay ? bn(pr.perDay) : '—') + '</b><span>পাঠ/দিন দরকার</span></div></div>' +
      '<div class="bar" style="margin-top:10px"><i style="width:' + pr.pct + '%"></i></div>' +
      '<p class="small muted" style="margin:8px 0 0">' + (pr.perDay ? 'নতুন পাঠে দিনে প্রায় ' + bn(Math.max(5, Math.round(pr.perDay * avgMin))) + ' মিনিট লাগবে (প্রতি পাঠে গড়ে ' + bn(avgMin) + ' মিনিট, অনুশীলনীসহ); দৈনিক লক্ষ্যের বাকি সময় রিভিশন ও অনুশীলনে দিন। ' : 'পরীক্ষার তারিখ দিলে দিনে কতটুকু পড়তে হবে তা হিসাব করে দেখাব। ') +
      'সর্বশেষ যাচাই: ' + U.fmtDate(e.checked + 'T00:00:00+06:00') + ' — <a href="#/exams/' + e.id + '">মানবণ্টনের বিস্তারিত ও উৎস</a></p></div>' +
      (b.missing.length ? '<div class="notice-strip" style="margin-top:12px">' + icon('info') + '<div><b>' + b.missing.map(function (x) { return esc(x.m.name) + ' (' + bn(x.marks) + ' নম্বর)'; }).join(', ') + '</b> অংশের পাঠ প্রস্তুত হচ্ছে; তৈরি হলেই পথে যুক্ত হবে। <a href="#/prep/' + b.missing[0].m.id + '">পরিকল্পিত টপিক দেখুন</a></div></div>' : '') +
      '<div class="path">';
    b.units.forEach(function (u, ui) {
      var subs = {}; u.forEach(function (x) { subs[x.s.id] = x.s; });
      var col = u[0].s.color, sn = Object.keys(subs).map(function (k) { return subs[k].name; });
      html += '<div class="path-unit" style="--uc:' + col + '"><b>ইউনিট ' + bn(ui + 1) + '</b><small>' + esc(sn.join(' · ')) + '</small></div><div class="path-nodes">';
      u.forEach(function (x) {
        var i = n++, isDone = !!d[x.l.id], isCur = i === firstOpen;
        html += '<a class="pnode ' + (isDone ? 'done' : isCur ? 'cur' : 'todo') + '" href="#/learn/' + x.l.id + '" style="--x:' + OFF[i % OFF.length] + 'px;--nc:' + x.s.color + '"' + (isCur ? ' id="pcur"' : '') + '>' +
          (isCur ? '<span class="start-tag">শুরু করুন</span>' : '') +
          '<span class="bub">' + (isDone ? icon('check') : '<span style="font-size:1.05rem">' + esc(x.s.emoji) + '</span>') + '</span><span class="lab">' + esc(x.l.title.split(':')[0]) + '</span></a>';
      });
      var key = e.id + ':' + ui, sc = cp[key], unitDone = u.every(function (x) { return d[x.l.id]; });
      html += '<a class="pnode check ' + (sc >= 60 ? 'done' : unitDone ? 'cur' : 'todo') + '" href="#/checkpoint/' + ui + '" style="--x:' + OFF[n % OFF.length] + 'px"><span class="bub">' + icon('trophy') + '</span><span class="lab">চেকপয়েন্ট ' + bn(ui + 1) + (sc != null ? ' · ' + bn(sc) + '%' : '') + '</span></a></div>';
      n++;
    });
    html += '</div>' + (p.date ? '' : '<div class="center"><a class="btn ghost" href="#/start">পরীক্ষার তারিখ যোগ করুন</a></div>');
    app.innerHTML = html;
    var c = app.querySelector('#pcur'); if (c) setTimeout(function () { c.scrollIntoView({ block: 'center', behavior: 'smooth' }); }, 300);
  }

  /* ---------- চেকপয়েন্ট: ইউনিটের পাঠগুলো থেকে ছোট পরীক্ষা ---------- */
  function checkpointSubjects(ui) {
    var b = current(); if (!b || !b.units[ui]) return [];
    var o = {}; b.units[ui].forEach(function (x) { o[x.s.id] = 1; }); return Object.keys(o);
  }
  function checkpoint(app, ui) {
    var b = current(); ui = +ui;
    if (!b || !b.units[ui]) { location.hash = '#/path'; return; }
    var qs = [];
    b.units[ui].forEach(function (x) {
      var f = Prep.findLesson(x.l.id); if (!f) return;
      (f.l.quiz || []).forEach(function (q, i) { qs.push(Object.assign({ id: f.l.id + ':' + i, lesson: f.l.id, subject: f.s.id }, q)); });
    });
    var pick = U.shuffle(qs).slice(0, 12);
    app.innerHTML = '<div class="lesson"><div class="breadcrumb"><a href="#/path">আমার পথ</a> › চেকপয়েন্ট ' + bn(ui + 1) + '</div><div class="card celebrate">' + UI.doyel() +
      '<h1>চেকপয়েন্ট ' + bn(ui + 1) + '</h1><p>এই ইউনিটের ' + bn(b.units[ui].length) + 'টি পাঠ থেকে ' + bn(pick.length) + 'টি প্রশ্ন। ৬০% বা বেশি পেলে ইউনিট পার! সময়: ' + bn(Math.ceil(pick.length * 45 / 60)) + ' মিনিট।</p>' +
      '<button class="btn" id="go">' + icon('trophy') + 'শুরু করুন</button></div></div>';
    app.querySelector('#go').onclick = function () {
      Prep.runExam(app, pick, 0, pick.length * 45, {
        title: 'চেকপয়েন্ট ' + bn(ui + 1), mode: 'practice', noHistory: true, againHref: '#/path', againLabel: 'পথে ফিরুন',
        onDone: function (r) {
          var cp = store.get('path_cp', {}), key = b.exam.id + ':' + ui;
          cp[key] = Math.max(cp[key] || 0, r.pct); store.set('path_cp', cp);
          if (r.pct >= 60) { UI.confetti(); U.toast('চেকপয়েন্ট পার হলো! পরের ইউনিট খুলে গেছে'); }
        }
      });
    };
  }

  /* ---------- প্রথমবার চালু (৩ ধাপ, এড়িয়ে যাওয়া যায়) ---------- */
  function onboard(app, fromHome) {
    var p = Track.profile(), st = { step: 1, exam: p.exam, tech: p.tech, date: p.date, goal: p.goal || 20 };
    app.innerHTML = '<div class="onb" id="onb"></div>';
    var root = app.querySelector('#onb');
    function draw() {
      var h = '<div class="onb-steps">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= st.step ? 'on' : '') + '"></i>'; }).join('') + '</div>';
      if (st.step === 1) {
        var g = EXAMS.list.filter(function (e) { return e.kind === 'general'; }), dp = EXAMS.list.filter(function (e) { return e.kind === 'diploma'; });
        h += UI.say(fromHome ? 'আসসালামু আলাইকুম! আমি দোয়েল, আপনার পড়ার সঙ্গী। বই-গাইড ছাড়াই পুরো প্রস্তুতি এখানেই হবে। শুরুতে বলুন — কোন পদের জন্য প্রস্তুতি নিচ্ছেন?' : 'কোন পদের জন্য প্রস্তুতি নিচ্ছেন?') +
          '<div class="pick-group">সাধারণ পদ</div><div class="picks">' + g.map(pickExam).join('') + '</div>' +
          '<div class="pick-group">ডিপ্লোমা (টেকনিক্যাল + নন-টেকনিক্যাল)</div><div class="picks">' + dp.map(pickExam).join('') + '</div>' +
          (st.exam && EXAMS.get(st.exam) && EXAMS.get(st.exam).techs ? '<div class="pick-group">আপনার টেকনোলজি</div><div class="picks two">' + EXAMS.get(st.exam).techs.map(function (t) {
            var m = Packs.meta(t) || { name: t, emoji: '' };
            return '<button class="pick' + (st.tech === t ? ' on' : '') + '" data-tech="' + t + '"><span class="em">' + esc(m.emoji) + '</span><span><b>' + esc(m.name.replace('ডিপ্লোমা: ', '')) + '</b>' + (m.ready ? '' : '<small>টেকনিক্যাল পাঠ প্রস্তুত হচ্ছে</small>') + '</span></button>';
          }).join('') + '</div>' : '') +
          '<div class="picks" style="margin-top:8px"><button class="pick' + (st.exam === null && st.touched ? ' on' : '') + '" data-exam=""><span class="em">📚</span><span><b>এখনো ঠিক করিনি</b><small>সব বিষয় থেকে সাধারণ প্রস্তুতি</small></span></button></div>';
      } else if (st.step === 2) {
        var now = Date.now(), iso = function (d) { var x = new Date(now + d * 86400000); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
        h += UI.say('পরীক্ষা কবে হতে পারে? তারিখ জানা থাকলে প্রতিদিন কতটুকু পড়তে হবে, আমি হিসাব করে দেব। নিশ্চিত না হলে আনুমানিক একটা বেছে নিন — পরে বদলানো যাবে।') +
          '<div class="picks two">' + [[30, '১ মাস পর'], [60, '২ মাস পর'], [90, '৩ মাস পর'], [180, '৬ মাস পর']].map(function (x) {
            var v = iso(x[0]);
            return '<button class="pick' + (st.date === v ? ' on' : '') + '" data-date="' + v + '"><span class="em">🗓️</span><span><b>' + x[1] + '</b><small>' + U.fmtDate(v + 'T00:00:00+06:00') + '</small></span></button>';
          }).join('') + '</div>' +
          '<div class="card" style="margin-top:10px"><label class="small"><b>নির্দিষ্ট তারিখ</b></label><input class="input" type="date" id="dt" value="' + (st.date || '') + '" min="' + iso(1) + '"></div>' +
          '<div class="picks" style="margin-top:8px"><button class="pick' + (st.date === null && st.touched2 ? ' on' : '') + '" data-date=""><span class="em">🤷</span><span><b>এখনো জানি না</b><small>বিজ্ঞপ্তি এলে তারিখ বসিয়ে নেব</small></span></button></div>';
      } else {
        h += UI.say('দিনে কতক্ষণ পড়বেন? অল্প হলেও প্রতিদিন পড়াটাই আসল — ২০ মিনিট নিয়মিত পড়লে তিন মাসে পুরো পাঠ্যক্রম কয়েকবার ঘুরে আসবে।') +
          '<div class="picks two">' + [[10, '১০ মিনিট', 'হালকা'], [20, '২০ মিনিট', 'নিয়মিত'], [30, '৩০ মিনিট', 'সিরিয়াস'], [60, '৬০ মিনিট', 'কঠোর']].map(function (x) {
            return '<button class="pick' + (st.goal === x[0] ? ' on' : '') + '" data-goal="' + x[0] + '"><span class="em">' + (x[0] >= 60 ? '🔥' : x[0] >= 30 ? '💪' : x[0] >= 20 ? '📖' : '🌱') + '</span><span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></button>';
          }).join('') + '</div>';
      }
      h += '<div class="row" style="margin-top:16px">' + (st.step > 1 ? '<button class="btn ghost" id="back">' + icon('left') + 'আগের ধাপ</button>' : (fromHome ? '<button class="btn ghost" id="skip">এখন নয়</button>' : '')) +
        '<span class="spacer"></span><button class="btn" id="nx">' + (st.step < 3 ? 'পরের ধাপ' + icon('right') : icon('check') + 'শুরু করি') + '</button></div>';
      root.innerHTML = h;
    }
    function pickExam(e) {
      var em = { g20: '🛡️', typist: '⌨️', accounts: '🧮', health: '🩺', teacher: '🏫', operator: '🖥️', g10: '🏛️', sae: '🛠️' }[e.id] || '📘';
      return '<button class="pick' + (st.exam === e.id ? ' on' : '') + '" data-exam="' + e.id + '"><span class="em">' + em + '</span><span><b>' + esc(e.name) + '</b><small>' + bn(e.grade) + ' গ্রেড · ' + e.stages.map(function (s) { return esc(s.name) + (s.marks ? ' ' + bn(s.marks) : ''); }).join(', ') + '</small></span></button>';
    }
    root.onclick = function (ev) {
      var b = ev.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-exam')) { st.exam = b.getAttribute('data-exam') || null; st.touched = true; var ex = st.exam && EXAMS.get(st.exam); if (!ex || !ex.techs) st.tech = null; else if (ex.techs.indexOf(st.tech) === -1) st.tech = null; draw(); return; }
      if (b.hasAttribute('data-tech')) { st.tech = b.getAttribute('data-tech'); draw(); return; }
      if (b.hasAttribute('data-date')) { st.date = b.getAttribute('data-date') || null; st.touched2 = true; draw(); return; }
      if (b.hasAttribute('data-goal')) { st.goal = +b.getAttribute('data-goal'); draw(); return; }
      if (b.id === 'skip') { Track.profile({ skipped: true }); Hubs.home(app); return; }
      if (b.id === 'back') { st.step--; draw(); return; }
      if (b.id === 'nx') {
        if (st.step === 1) { var ex2 = st.exam && EXAMS.get(st.exam); if (ex2 && ex2.techs && !st.tech) { U.toast('আপনার টেকনোলজি বাছাই করুন'); return; } }
        if (st.step === 2) { var dv = root.querySelector('#dt').value; if (dv) st.date = dv; }
        if (st.step < 3) { st.step++; draw(); window.scrollTo(0, 0); return; }
        Track.profile({ exam: st.exam, tech: st.tech, track: st.tech || 'general', date: st.date, goal: st.goal, onboarded: true, skipped: false });
        UI.confetti();
        U.toast(st.exam ? 'আপনার শেখার পথ তৈরি হয়েছে!' : 'চলুন শুরু করি!');
        location.hash = st.exam ? '#/path' : '#/learn';
      }
    };
    root.addEventListener('change', function (ev) { if (ev.target.id === 'dt' && ev.target.value) { st.date = ev.target.value; } });
    draw();
  }

  /* ---------- পরীক্ষার কাঠামো ও উৎস ---------- */
  function examInfo(app, id) {
    var list = id ? [EXAMS.get(id)].filter(Boolean) : EXAMS.list;
    var LBL = { current: 'বিধিমালা অনুযায়ী (উৎসসহ)', example: 'একটি সাম্প্রতিক নিয়োগের উদাহরণ', typical: 'প্রচলিত ধারা — বিজ্ঞপ্তিতে মিলিয়ে নিন' };
    app.innerHTML = '<div class="breadcrumb"><a href="#/path">আমার পথ</a> › পরীক্ষার কাঠামো</div><h1>পরীক্ষার কাঠামো ও মানবণ্টন</h1>' +
      '<p class="lead">প্রতিটি তথ্যের পাশে তার অবস্থা ও উৎস দেওয়া আছে। নিয়োগ বিজ্ঞপ্তি বা প্রবেশপত্রে দেওয়া মানবণ্টনই চূড়ান্ত।</p>' +
      list.map(function (e) {
        var rule = e.rule && EXAMS.rules[e.rule];
        return '<div class="card"><h2 style="margin-bottom:4px">' + esc(e.name) + '</h2><div class="row small"><span class="chip">' + bn(e.grade) + ' গ্রেড</span><span class="chip ' + (e.status === 'current' ? '' : e.status === 'example' ? 'gold' : 'gray') + '">' + LBL[e.status] + '</span><span class="muted">সর্বশেষ যাচাই: ' + U.fmtDate(e.checked + 'T00:00:00+06:00') + '</span></div>' +
          H.tbl(['ধাপ', 'নম্বর', 'বিস্তারিত'], e.stages.map(function (s) { return [esc(s.name), s.marks ? bn(s.marks) : '—', (s.min ? 'সময় ' + bn(s.min) + ' মিনিট। ' : '') + (s.neg ? 'প্রতি ভুলে ' + bn(s.neg) + ' কর্তন। ' : '') + (s.parts ? s.parts.map(function (x) { return esc(x[0]) + ' ' + bn(x[1]); }).join(', ') : '') + (s.note ? esc(s.note) : '')]; })) +
          (e.note ? '<p class="small">' + esc(e.note) + '</p>' : '') +
          (rule ? '<div class="box key"><div class="t">' + icon('info') + 'প্রস্তাবিত পরিবর্তন</div><p class="small" style="margin:0">' + esc(EXAMS.proposedNote) + ' প্রস্তাব: ' + esc(rule.prop) + '।</p></div>' : '') +
          '<p class="small muted" style="margin-bottom:0">উৎস: ' + e.src.map(function (s) { return '<a href="' + s[1] + '" target="_blank" rel="noopener">' + esc(s[0]) + '</a>'; }).join(' · ') + '</p></div>';
      }).join('');
  }

  window.Path = { build: build, current: current, next: next, progress: progress, render: render, checkpoint: checkpoint, checkpointSubjects: checkpointSubjects, onboard: onboard, examInfo: examInfo };
})();
