/* ===================== প্রস্তুতি: পাঠ, অনুশীলনী, মডেল টেস্ট, পুনরাবৃত্তি, টাইপিং ===================== */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;

  /* ---------- রেজিস্ট্রি ---------- */
  function subjects() { return window.PREP || []; }
  function subject(id) { return subjects().find(function (s) { return s.id === id; }); }
  function findLesson(lid) {
    var out = null;
    subjects().forEach(function (s) { s.lessons.forEach(function (l, i) { if (l.id === lid) out = { s: s, l: l, i: i }; }); });
    return out;
  }
  // প্রশ্নব্যাংক থাকলে প্রতিটি বিষয়ের পূর্ণ প্রশ্নব্যাংক (১০০০–৬০০০ প্রশ্ন) (পাঠের অনুশীলনীসহ); না থাকলে কেবল পাঠের অনুশীলনী
  function allQuestions(sids) {
    if (window.QB) return QB.all(sids || subjects().map(function (s) { return s.id; }));
    return lessonQuestions(sids);
  }
  // প্যাক না নামিয়েই manifest থেকে প্রশ্নসংখ্যা
  function bankSize(sid) { var m = window.Packs && Packs.meta(sid); return m ? m.bank : (window.QB ? QB.TARGET : lessonQuestions([sid]).length); }
  function lessonQuestions(sids) {
    var qs = [];
    subjects().forEach(function (s) {
      if (sids && sids.indexOf(s.id) === -1) return;
      s.lessons.forEach(function (l) { (l.quiz || []).forEach(function (q, i) { qs.push(Object.assign({ id: l.id + ':' + i, lesson: l.id, subject: s.id }, q)); }); });
    });
    return qs;
  }
  function allCards() {
    var cs = [];
    subjects().forEach(function (s) {
      s.lessons.forEach(function (l) { (l.flash || []).forEach(function (c, i) { cs.push({ id: l.id + '#' + i, f: c[0], b: c[1], lesson: l.id, subject: s.id, lt: l.title }); }); });
    });
    return cs;
  }
  function glyph(s, sm) { return '<span class="glyph' + (sm ? ' sm' : '') + '" style="background:' + s.color + '" aria-hidden="true">' + s.emoji + '</span>'; }

  /* ---------- অগ্রগতি ---------- */
  function done() { return store.get('lesson_done', {}); }
  function markDone(lid) { var d = done(), first = !d[lid]; d[lid] = Date.now(); store.set('lesson_done', d); activity(); if (first && window.Track) Track.lessonDone(lid); }
  function best() { return store.get('quiz_best', {}); }
  function setBest(lid, pct) { var b = best(); if (!(lid in b) || pct > b[lid]) { b[lid] = pct; store.set('quiz_best', b); } }
  function subjectProgress(s) {
    var d = done(), n = s.lessons.filter(function (l) { return d[l.id]; }).length;
    return { n: n, total: s.lessons.length, pct: s.lessons.length ? Math.round(n / s.lessons.length * 100) : 0 };
  }
  function activity() {
    var k = U.dayNumber(Date.now());
    if (store.get('activity', []).indexOf(k) !== -1) return;
    if (window.Track) Track.onActive();
    var a = store.get('activity', []);
    if (a.indexOf(k) === -1) { a.push(k); store.set('activity', a.slice(-400)); }
    if (window.Track) Track.afterActive();
  }
  function streak() {
    var a = store.get('activity', []), set = {}; a.forEach(function (x) { set[x] = 1; });
    var k = U.dayNumber(Date.now()), n = 0;
    if (!set[k]) k--;
    while (set[k]) { n++; k--; }
    return n;
  }
  function nextLesson() {
    var d = done(), out = null;
    subjects().some(function (s) { return s.lessons.some(function (l) { if (!d[l.id]) { out = { s: s, l: l }; return true; } }); });
    return out;
  }

  /* ---------- পাতা: প্রস্তুতির প্রথম পাতা ---------- */
  function renderHome(app) {
    var ss = subjects();
    var totalL = 0, doneL = 0, d = done();
    ss.forEach(function (s) { totalL += s.lessons.length; doneL += s.lessons.filter(function (l) { return d[l.id]; }).length; });
    var nl = nextLesson();
    var due = SRS.dueCount();
    app.innerHTML =
      '<h1>পূর্ণাঙ্গ প্রস্তুতি</h1>' +
      '<p class="lead">১০ থেকে ২০ গ্রেডের নিয়োগ পরীক্ষার প্রচলিত পাঠ্যক্রম এখানে বিষয় ও অধ্যায় ধরে সাজানো। প্রতিটি পাঠে মূল ধারণার ব্যাখ্যা, ছক ও চিত্র, দৃষ্টান্ত, স্মরণসূত্র এবং অনুশীলনী রয়েছে; পড়া শেষ হলে প্রশ্নগুলো বৈজ্ঞানিক বিরতি-পদ্ধতিতে বারবার ফিরে আসবে, যাতে শেখা বিষয় দীর্ঘমেয়াদি স্মৃতিতে স্থায়ী হয়।</p>' +
      '<div class="stats">' +
      '<div class="stat g"><b>' + bn(doneL) + '/' + bn(totalL) + '</b><span>পাঠ সম্পন্ন</span></div>' +
      '<div class="stat y"><b>' + bn(streak()) + ' দিন</b><span>টানা অধ্যয়ন</span></div>' +
      '<a class="stat r" href="#/revise"><b>' + bn(due) + '</b><span>আজ পুনরাবৃত্তির কার্ড</span></a>' +
      '<a class="stat b" href="#/bank"><b>' + bn(ss.reduce(function (a, s) { return a + bankSize(s.id); }, 0)) + '</b><span>প্রশ্নব্যাংকে প্রশ্ন</span></a>' +
      '</div>' +
      '<div class="grid cols-3" style="margin-top:14px">' +
      (nl ? '<a class="card tool-card" href="#/learn/' + nl.l.id + '"><span class="ic">' + icon('book') + '</span><span><b>পরের পাঠ: ' + esc(nl.l.title) + '</b><span>' + esc(nl.s.name) + '</span></span></a>' : '') +
      '<a class="card tool-card" href="#/daily"><span class="ic">' + icon('cal') + '</span><span><b>আজকের অনুশীলনী</b><span>প্রতিদিন নতুন ১৫টি প্রশ্ন, সব বিষয় থেকে</span></span></a>' +
      '<a class="card tool-card" href="#/plan"><span class="ic">' + icon('plan') + '</span><span><b>পড়ার পরিকল্পনা</b><span>পরীক্ষার তারিখ দিলে দিনভিত্তিক সূচি তৈরি হবে</span></span></a>' +
      '</div>' +
      '<div class="section-title"><h2>বিষয়সমূহ</h2></div>' +
      '<div class="grid cols-3">' + ss.map(function (s) {
        var p = subjectProgress(s);
        return '<a class="card subject-card" href="#/prep/' + s.id + '"><div class="row">' + glyph(s) + '<div style="flex:1;min-width:0"><h3>' + esc(s.name) + '</h3><div class="muted small">' + esc(s.desc) + '</div></div></div>' +
          '<div class="row small muted"><span>' + bn(s.lessons.length) + 'টি পাঠ · ' + bn(bankSize(s.id)) + 'টি প্রশ্ন</span><span class="spacer"></span><b>' + bn(p.pct) + '%</b></div>' +
          '<div class="progress"><i style="width:' + p.pct + '%"></i></div></a>';
      }).join('') + '</div>' +
      '<div class="section-title"><h2>অনুশীলনের উপকরণ</h2></div>' +
      '<div class="grid cols-3">' +
      tool('#/tricks', 'brain', 'মনে রাখার কৌশল', 'গবেষণায় প্রমাণিত পড়ার পদ্ধতি ও প্রতিটি বিষয়ের স্মরণসূত্র') +
      tool('#/bank', 'grid', 'প্রশ্নব্যাংক', 'প্রতিটি বিষয়ে হাজার হাজার ব্যাখ্যাসহ প্রশ্ন; অধ্যায় ধরে পড়া ও অনুশীলন') +
      tool('#/past', 'pdf', 'বিগত ও মডেল প্রশ্নপত্র', 'পদভিত্তিক পূর্ণ প্রশ্নপত্র; যাচাইকৃত বিগত প্রশ্নপত্র যুক্ত করার সুবিধা') +
      tool('#/exam', 'test', 'মডেল টেস্ট', 'নির্ধারিত সময়, নেতিবাচক নম্বর ও পদভিত্তিক প্রশ্নবিন্যাসসহ পূর্ণাঙ্গ পরীক্ষা') +
      tool('#/revise', 'cards', 'ফ্ল্যাশকার্ডে পুনরাবৃত্তি', 'ভুলে যাওয়ার ঠিক আগমুহূর্তে বিষয়টি আবার সামনে আসে') +
      tool('#/daily', 'cal', 'আজকের অনুশীলনী', 'প্রতিদিন সব বিষয় মিলিয়ে নতুন ১৫টি প্রশ্ন') +
      tool('#/typing', 'key', 'টাইপিং পরীক্ষা', 'কম্পিউটারভিত্তিক পদের ব্যবহারিক পরীক্ষার প্রস্তুতি') +
      '</div>' + studyMethod();
  }
  function tool(href, ic, t, d) { return '<a class="card tool-card" href="' + href + '"><span class="ic">' + icon(ic) + '</span><span><b>' + t + '</b><span>' + d + '</span></span></a>'; }
  function studyMethod() {
    return '<div class="card" style="margin-top:16px"><h2>যে পদ্ধতিতে পড়লে শেখা স্থায়ী হয়</h2>' +
      '<p>শিক্ষা-মনোবিজ্ঞানের গবেষণায় বারবার প্রমাণিত হয়েছে যে কেবল একটানা পড়ে যাওয়া বা দাগ টানা স্মৃতিকে খুব কমই দৃঢ় করে। এর তুলনায় দুটি অভ্যাস অনেক বেশি কার্যকর: পড়ার পর বই বন্ধ রেখে নিজে উত্তর মনে করার চেষ্টা (সক্রিয় স্মরণ বা Retrieval Practice) এবং দিন কয়েকের বিরতি দিয়ে একই বিষয় ফিরে দেখা (বিরতিপূর্ণ পুনরাবৃত্তি বা Spaced Repetition)। এই ওয়েবসাইটের প্রতিটি অংশ সেই নীতিকে ভিত্তি করেই সাজানো।</p>' +
      H.fig('<svg viewBox="0 0 640 170" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans Bengali, sans-serif">' +
        [['১. বুঝে পড়া', 'চিত্র ও দৃষ্টান্তসহ পাঠ', '#00704a'], ['২. নিজে স্মরণ', 'উত্তর না দেখে অনুশীলনী', '#2563eb'], ['৩. বিরতিতে পুনরাবৃত্তি', '১ → ৩ → ৭ → ১৪ → ৩০ দিন', '#7c3aed'], ['৪. মডেল টেস্ট', 'সময় ধরে পূর্ণ পরীক্ষা', '#e8344a']].map(function (x, i) {
          var X = 10 + i * 158;
          return '<rect x="' + X + '" y="30" width="140" height="95" rx="16" fill="' + x[2] + '" opacity=".12"/><rect x="' + X + '" y="30" width="140" height="95" rx="16" fill="none" stroke="' + x[2] + '" stroke-width="2"/>' +
            '<text x="' + (X + 70) + '" y="70" text-anchor="middle" font-size="15" font-weight="700" fill="' + x[2] + '">' + x[0] + '</text><text x="' + (X + 70) + '" y="98" text-anchor="middle" font-size="12" fill="currentColor">' + x[1] + '</text>' +
            (i < 3 ? '<path d="M' + (X + 142) + ' 77 l12 0 m-5 -5 l5 5 l-5 5" stroke="#999" stroke-width="2" fill="none"/>' : '');
        }).join('') + '<text x="320" y="155" text-anchor="middle" font-size="12" fill="#888">চারটি ধাপের চক্র: প্রতিটি আবর্তনে স্মৃতি আগের চেয়ে দীর্ঘস্থায়ী হয়</text></svg>') +
      '<ul><li><b>অল্প, কিন্তু প্রতিদিন।</b> দিনে একটি পাঠ এবং বিশ-পঁচিশটি পুনরাবৃত্তি-কার্ড — এই নিয়মে তিন মাসে পুরো পাঠ্যক্রম কয়েকবার আবর্তিত হয়।</li>' +
      '<li><b>পড়ার পরপরই অনুশীলনী।</b> উত্তর মনে করতে যে মানসিক পরিশ্রম হয়, সেটিই স্মৃতিকে পোক্ত করে; ভুল হলে ক্ষতি নেই, বরং সেটিই শেখার সুযোগ।</li>' +
      '<li><b>ভুলকে লিপিবদ্ধ রাখুন।</b> অনুশীলনী বা মডেল টেস্টে ভুল হওয়া প্রতিটি প্রশ্ন স্বয়ংক্রিয়ভাবে পুনরাবৃত্তির তালিকায় যুক্ত হয়।</li>' +
      '<li><b>স্মরণসূত্র উচ্চারণ করে পড়ুন।</b> ছন্দ, সংক্ষিপ্ত সংকেত ও মানসচিত্র তথ্যকে অর্থবহ কাঠামোয় বেঁধে দেয়, ফলে মনে রাখা সহজ হয়।</li></ul></div>';
  }

  /* ---------- পাতা: বিষয় ---------- */
  function renderSubject(app, sid) {
    var s = subject(sid);
    if (!s) { app.innerHTML = '<div class="empty card">বিষয়টি পাওয়া যায়নি। <a href="#/prep">প্রস্তুতির পাতায় ফিরুন</a></div>'; return; }
    var d = done(), b = best(), p = subjectProgress(s);
    app.innerHTML = '<div class="breadcrumb"><a href="#/prep">প্রস্তুতি</a> › ' + esc(s.name) + '</div>' +
      '<div class="row">' + glyph(s) + '<div><h1 style="margin:0">' + esc(s.name) + '</h1><div class="muted">' + esc(s.desc) + '</div></div></div>' +
      (s.about ? '<p class="intro" style="margin-top:14px">' + s.about + '</p>' : '') +
      '<div class="card" style="margin:14px 0"><div class="row small"><span>অগ্রগতি: ' + bn(p.n) + '/' + bn(p.total) + ' পাঠ</span><span class="spacer"></span><a class="btn sm soft" href="#/exam?s=' + s.id + '">এই বিষয়ে মডেল টেস্ট</a><a class="btn sm ghost" href="#/revise?s=' + s.id + '">ফ্ল্যাশকার্ড</a></div><div class="progress" style="margin-top:8px"><i style="width:' + p.pct + '%"></i></div></div>' +
      (window.Tricks && Tricks.count(s.id) ? '<a class="card tool-card" href="#/tricks/' + s.id + '" style="margin-bottom:14px"><span class="ic">' + icon('brain') + '</span><span><b>এই বিষয় মনে রাখার ' + bn(Tricks.count(s.id)) + 'টি কৌশল</b><span>স্মরণসূত্র, ছক ও শিক্ষকদের পরীক্ষিত পদ্ধতি — পাঠ শুরুর আগে একবার দেখে নিন</span></span></a>' : '') +
      '<div class="card lesson-list" style="padding:0;overflow:hidden">' + s.lessons.map(function (l, i) {
        return '<a href="#/learn/' + l.id + '" class="' + (d[l.id] ? 'done' : '') + '"><span class="num">' + (d[l.id] ? '✓' : bn(i + 1)) + '</span><span style="flex:1;min-width:0"><b>' + esc(l.title) + '</b><br><span class="muted small">' + esc(l.summary || '') + '</span></span>' +
          (l.id in b ? '<span class="chip ' + (b[l.id] >= 80 ? '' : b[l.id] >= 50 ? 'gold' : 'red') + '">' + bn(b[l.id]) + '%</span>' : '') + icon('right') + '</a>';
      }).join('') + '</div>';
  }

  /* ---------- পাতা: পাঠ ---------- */
  function renderLesson(app, lid) {
    var f = findLesson(lid);
    if (!f) { app.innerHTML = '<div class="empty card">পাঠটি পাওয়া যায়নি। <a href="#/prep">প্রস্তুতির পাতায় ফিরুন</a></div>'; return; }
    var s = f.s, l = f.l, prev = s.lessons[f.i - 1], next = s.lessons[f.i + 1];
    var words = (l.html || '').replace(/<[^>]+>/g, ' ').split(/\s+/).length;
    var isDone = !!done()[l.id];
    var intro = l.intro || (window.PREP_INTRO && window.PREP_INTRO[l.id]);
    app.innerHTML = '<div class="lesson"><div class="breadcrumb"><a href="#/prep">প্রস্তুতি</a> › <a href="#/prep/' + s.id + '">' + esc(s.name) + '</a> › পাঠ ' + bn(f.i + 1) + '</div>' +
      '<h1>' + esc(l.title) + '</h1>' +
      '<div class="row small muted" style="margin-bottom:10px"><span>' + icon('clock') + ' পড়তে আনুমানিক ' + bn(Math.max(4, Math.round(words / 110))) + ' মিনিট</span>' +
      '<span>· ' + bn((l.quiz || []).length) + 'টি প্রশ্ন</span><span>· ' + bn((l.flash || []).length) + 'টি ফ্ল্যাশকার্ড</span><span class="spacer"></span>' +
      '<button class="btn ghost sm" data-fs="-1" title="অক্ষর ছোট করুন">অ−</button><button class="btn ghost sm" data-fs="1" title="অক্ষর বড় করুন">অ+</button></div>' +
      '<article class="card lesson-body">' + (intro ? '<p class="intro">' + intro + '</p>' : '') + l.html + '</article>' +
      ((l.flash || []).length ? '<div class="card"><h2 style="margin-bottom:6px">এই পাঠের মূল তথ্য</h2><p class="muted small" style="margin-top:0">প্রশ্নটি পড়ে আগে নিজে উত্তর ভাবুন, তারপর চাপ দিয়ে মিলিয়ে নিন।</p><div class="grid cols-2" id="mini"></div></div>' : '') +
      ((l.quiz || []).length ? '<div class="card"><h2>অনুশীলনী</h2><p class="muted small" style="margin-top:0">প্রতিটি উত্তরের পর ব্যাখ্যা দেখানো হবে। ৬০ শতাংশ বা তার বেশি পেলে পাঠটি সম্পন্ন হিসেবে গণ্য হবে।</p><div id="quiz"></div></div>' : '') +
      (window.Tricks && Tricks.count(s.id) ? '<a class="card tool-card" href="#/tricks/' + s.id + '"><span class="ic">' + icon('brain') + '</span><span><b>' + esc(s.name) + ': মনে রাখার কৌশল</b><span>এই বিষয়ের স্মরণসূত্র ও ছক এক জায়গায়</span></span></a>' : '') +
      '<div class="lesson-nav">' +
      (prev ? '<a class="btn ghost" href="#/learn/' + prev.id + '">' + icon('left') + esc(prev.title) + '</a>' : '<span></span>') +
      '<button class="btn ' + (isDone ? 'ghost' : '') + '" id="doneBtn">' + icon('check') + (isDone ? 'পাঠ সম্পন্ন' : 'পাঠ সম্পন্ন হিসেবে চিহ্নিত করুন') + '</button>' +
      (next ? '<a class="btn ghost" href="#/learn/' + next.id + '">' + esc(next.title) + icon('right') + '</a>' : '<a class="btn ghost" href="#/prep/' + s.id + '">বিষয়ের সূচিপত্র</a>') +
      '</div></div>';
    app.querySelectorAll('[data-fs]').forEach(function (b) { b.onclick = function () { Prep.fontStep(+b.getAttribute('data-fs')); }; });
    var mini = app.querySelector('#mini');
    if (mini) {
      mini.innerHTML = l.flash.map(function (c, i) { return '<button class="opt" data-i="' + i + '" style="display:block"><b>' + c[0] + '</b><div class="muted small ans hide" style="margin-top:6px">' + c[1] + '</div></button>'; }).join('');
      mini.addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (b) b.querySelector('.ans').classList.toggle('hide'); });
    }
    var qz = app.querySelector('#quiz');
    if (qz) Quiz.practice(qz, l.quiz.map(function (q, i) { return Object.assign({ id: l.id + ':' + i, lesson: l.id, subject: s.id }, q); }), function (pct) {
      setBest(l.id, pct);
      if (pct >= 60 && !done()[l.id]) { markDone(l.id); var b = app.querySelector('#doneBtn'); if (b) { b.className = 'btn ghost'; b.innerHTML = icon('check') + 'পাঠ সম্পন্ন'; } }
      SRS.introduceLesson(l.id);
    });
    app.querySelector('#doneBtn').onclick = function () {
      markDone(l.id); SRS.introduceLesson(l.id);
      this.className = 'btn ghost'; this.innerHTML = icon('check') + 'পাঠ সম্পন্ন';
      U.toast('পাঠটি সম্পন্ন হলো; এর ফ্ল্যাশকার্ডগুলো পুনরাবৃত্তির তালিকায় যুক্ত হয়েছে');
    };
  }

  /* ---------- অনুশীলনী ---------- */
  var Quiz = {
    practice: function (root, qs, onFinish) {
      var answered = 0, correct = 0, lastT = Date.now();
      var order = qs.map(function (q) { return { q: q, opts: shuffleOpts(q) }; });
      root.innerHTML = order.map(function (o, i) {
        return '<div class="quiz-q" data-i="' + i + '"><div class="qtext">' + bn(i + 1) + '. ' + o.q.q + '</div><div class="opts two">' +
          o.opts.map(function (op, k) { return '<button class="opt" data-k="' + k + '"><span class="l">' + U.LETTERS[k] + '</span><span>' + op.t + '</span></button>'; }).join('') + '</div></div>';
      }).join('') + '<div id="qres"></div>';
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.opt'); if (!b || b.disabled) return;
        var box = b.closest('.quiz-q'), i = +box.getAttribute('data-i'), o = order[i], k = +b.getAttribute('data-k');
        var ok = o.opts[k].right;
        box.querySelectorAll('.opt').forEach(function (x, j) { x.disabled = true; if (o.opts[j].right) x.classList.add('right'); });
        if (!ok) b.classList.add('wrong');
        var now = Date.now();
        if (window.Track) Track.record(o.q, ok, { pick: o.opts[k].i, ms: now - lastT, mode: 'lesson' }); else if (!ok) SRS.addWrong(o.q);
        lastT = now;
        answered++; if (ok) correct++;
        var ex = document.createElement('div');
        ex.className = 'explain' + (ok ? '' : ' bad');
        ex.innerHTML = (ok ? '<b>সঠিক।</b> ' : '<b>সঠিক উত্তর: ' + o.q.o[o.q.a] + '।</b> ') + (o.q.e || '') + (window.Support ? ' ' + Support.keep(o.q) : '');
        box.appendChild(ex);
        if (answered === order.length) {
          var pct = Math.round(correct / order.length * 100);
          root.querySelector('#qres').innerHTML = '<div class="box ' + (pct >= 80 ? 'ex' : pct >= 50 ? 'key' : 'warn') + '"><div class="t">ফলাফল: ' + bn(correct) + '/' + bn(order.length) + ' (' + bn(pct) + '%)</div>' +
            (pct >= 80 ? 'আপনার ধারণা স্পষ্ট; পরের পাঠে এগিয়ে যেতে পারেন।' : pct >= 50 ? 'মোটামুটি ভালো। ভুল প্রশ্নগুলো পুনরাবৃত্তির তালিকায় রাখা হয়েছে; কাল সেগুলো আবার দেখে নিন।' : 'পাঠটি আরেকবার মনোযোগ দিয়ে পড়ুন, বিশেষত ছক ও স্মরণসূত্র অংশ। ভুলগুলো পুনরাবৃত্তির তালিকায় রাখা হয়েছে।') +
            ' <button class="btn sm ghost" id="retry">আবার অনুশীলন</button></div>';
          root.querySelector('#retry').onclick = function () { var n = root.cloneNode(false); root.parentNode.replaceChild(n, root); Quiz.practice(n, U.shuffle(qs), onFinish); };
          onFinish && onFinish(pct);
        }
      });
    }
  };
  function shuffleOpts(q) { return U.shuffle(q.o.map(function (t, i) { return { t: t, right: i === q.a, i: i }; })); }

  /* ---------- মডেল টেস্ট ২.০ ----------
   * পদের পরীক্ষার কাঠামো (data/exams.js) অনুযায়ী বিষয়ভিত্তিক প্রশ্নসংখ্যা, সময় ও নেতিবাচক নম্বর।
   * ডিপ্লোমায় টেকনিক্যাল অংশের অনুপাত বদলানো যায় (প্রতিষ্ঠানভেদে আলাদা হয়)। */
  function examPlan(e, tech, ratio) {
    var d = e.model.dist, keys = Object.keys(d), N = keys.reduce(function (x, k) { return x + d[k]; }, 0), out = {};
    var hasT = '$tech' in d, non = keys.filter(function (k) { return k !== '$tech'; }), nonSum = non.reduce(function (x, k) { return x + d[k]; }, 0);
    var techN = hasT ? Math.round(N * (ratio != null ? ratio : d.$tech / N * 100) / 100) : 0;
    non.forEach(function (k) { out[k] = hasT ? Math.round(d[k] / nonSum * (N - techN)) : d[k]; });
    if (hasT) out[tech || e.techs[0]] = techN;
    // গোল করার বাড়তি/ঘাটতি সবচেয়ে বড় নন-টেকনিক্যাল বিষয়ে, যাতে টেকনিক্যাল অংশের অনুপাত ঠিক থাকে
    var sum = Object.keys(out).reduce(function (x, k) { return x + out[k]; }, 0), big = non.slice().sort(function (x, y) { return out[y] - out[x]; })[0];
    out[big] += N - sum;
    return { dist: out, n: N, time: e.model.time, neg: e.model.neg || 0 };
  }
  function pickByDist(dist) {
    var seen = store.get('bank_seen', {}), picked = [], short = 0;
    Object.keys(dist).forEach(function (sid) {
      var pool = U.shuffle(allQuestions([sid])).map(function (q, i) { return { q: q, r: seen[q.id] === undefined ? 0 : seen[q.id] ? 2 : 1, i: i }; })
        .sort(function (x, y) { return x.r - y.r || x.i - y.i; }).map(function (x) { return x.q; });
      var take = pool.slice(0, dist[sid]); short += dist[sid] - take.length; [].push.apply(picked, take);
    });
    return { qs: picked, short: short };
  }
  function renderExam(app, params) {
    params = params || {};
    var ss = subjects(), prof = window.Track ? Track.profile() : {}, target = prof.exam && EXAMS.get(prof.exam);
    var pre = params.s ? [params.s] : ss.map(function (s) { return s.id; });
    var hist = store.get('exam_history', []), ratio = +(store.get('tech_ratio', 0)) || null;
    function ready(sid) { var m = Packs.meta(sid); return m && m.ready && m.bank; }
    function planCard(e, isTarget) {
      var tech = e.techs ? (prof.exam === e.id && prof.tech) || e.techs[0] : null, P = examPlan(e, tech, e.techs ? ratio : null);
      var miss = Object.keys(P.dist).filter(function (k) { return !ready(k); });
      return '<div class="card exam-plan' + (isTarget ? ' target' : '') + '" data-e="' + e.id + '"><div class="row"><b style="flex:1;min-width:0">' + esc(e.name) + '</b>' + (isTarget ? '<span class="chip">আপনার লক্ষ্য</span>' : '') + '</div>' +
        '<div class="small muted" style="margin:4px 0 8px">' + bn(P.n) + 'টি প্রশ্ন · ' + bn(P.time) + ' মিনিট · ' + (P.neg ? 'প্রতি ভুলে ' + bn(P.neg) + ' কর্তন' : 'কর্তন নেই') + ' · ' + ({ current: 'বিধিমালা অনুযায়ী', example: 'সাম্প্রতিক উদাহরণ', typical: 'প্রচলিত ধারা' }[e.status] || '') + '</div>' +
        '<div class="dist">' + Object.keys(P.dist).map(function (k) { var m = Packs.meta(k); return '<span class="chip ' + (miss.indexOf(k) !== -1 ? 'gray' : '') + '">' + esc(m ? m.name.replace('ডিপ্লোমা: ', '') : k) + ' ' + bn(P.dist[k]) + '</span>'; }).join('') + '</div>' +
        (e.techs ? '<div class="row small" style="margin-top:8px"><label>টেকনিক্যাল অংশ:</label><select class="input" data-ratio style="width:auto;padding:6px 10px">' + [[0, 'বিধি/উদাহরণ অনুযায়ী (' + bn(e.model.techShare || 40) + '%)'], [40, '৪০%'], [50, '৫০%'], [60, '৬০%'], [70, '৭০%']].map(function (r) { return '<option value="' + r[0] + '"' + ((ratio || 0) === r[0] ? ' selected' : '') + '>' + r[1] + '</option>'; }).join('') + '</select></div>' : '') +
        (miss.length ? '<p class="small" style="margin:8px 0 0;color:var(--gold-ink)">' + icon('info') + ' ' + esc(miss.map(function (k) { var m = Packs.meta(k); return m ? m.name : k; }).join(', ')) + ' অংশের প্রশ্ন প্রস্তুত হচ্ছে; আপাতত বাকি অংশ দিয়ে পরীক্ষা হবে, সময়ও সেই অনুপাতে কমবে।</p>' : '') +
        '<button class="btn block" data-go style="margin-top:10px">' + icon('test') + 'পূর্ণ মডেল টেস্ট শুরু করুন</button></div>';
    }
    var others = EXAMS.list.filter(function (e) { return e.model && (!target || e.id !== target.id); });
    var last = hist.slice(-10), prev = hist.length > 1 ? hist[hist.length - 2] : null, lastH = hist[hist.length - 1];
    app.innerHTML = '<div class="hub-head"><div><h1>মডেল টেস্ট</h1><p>আসল পরীক্ষার মতো: পদের নম্বর-বণ্টন অনুযায়ী প্রশ্ন, নির্ধারিত সময় আর নেতিবাচক নম্বর। শেষে বিষয়ভিত্তিক বিশ্লেষণ, সময়ের হিসাব ও প্রতিটি প্রশ্নের ব্যাখ্যা।</p></div></div>' +
      (target && target.model ? planCard(target, true) : '<div class="card">' + UI.say('লক্ষ্য-পদ বাছাই করলে সেই পরীক্ষার আসল কাঠামোয় মডেল টেস্ট সাজিয়ে দেব।') + '<a class="btn ghost" href="#/start">' + icon('target') + 'লক্ষ্য-পদ বাছাই করুন</a></div>') +
      (last.length ? '<div class="card"><div class="row"><h3 style="margin:0">আগের ফলাফল</h3><span class="spacer"></span>' + (prev ? '<span class="chip ' + (lastH.pct >= prev.pct ? '' : 'red') + '">' + (lastH.pct >= prev.pct ? '▲ ' : '▼ ') + bn(Math.abs(lastH.pct - prev.pct)) + '% আগেরটির তুলনায়</span>' : '') + '</div>' +
        '<div class="trend" role="img" aria-label="শেষ ' + bn(last.length) + 'টি মডেল টেস্টের ফলাফল">' + last.map(function (h) { return '<div title="' + U.fmtDate(h.t) + ' · ' + esc(h.title || '') + ': ' + bn(h.pct) + '%"><i style="height:' + Math.max(4, h.pct) + '%;background:' + (h.pct >= 60 ? 'var(--brand)' : h.pct >= 40 ? 'var(--gold)' : 'var(--accent)') + '"></i><span>' + bn(h.pct) + '</span></div>'; }).join('') + '</div>' +
        '<details style="margin-top:8px"><summary class="small">বিস্তারিত তালিকা</summary>' + H.tbl(['তারিখ', 'পরীক্ষা', 'সঠিক/ভুল', 'প্রাপ্ত নম্বর'], hist.slice(-10).reverse().map(function (h) { return [U.fmtDate(h.t), esc(h.title || 'মডেল টেস্ট'), bn(h.c) + '/' + bn(h.w), '<b>' + bn(h.score) + '</b>/' + bn(h.n) + ' (' + bn(h.pct) + '%)']; })) + '</details></div>' : '') +
      '<div class="section-title"><h2>বিষয়ভিত্তিক সেকশনাল টেস্ট</h2></div><div class="card"><p class="small muted" style="margin-top:0">একটি বিষয়ের ২০টি প্রশ্ন, ১৫ মিনিট — দুর্বল বিষয় আলাদা করে ঝালাই করতে।</p><div class="row" id="secs">' + ss.filter(function (s) { return ready(s.id); }).map(function (s) { return '<button class="mini-chip" data-sec="' + s.id + '">' + esc(s.emoji) + ' ' + esc(s.name) + '</button>'; }).join('') + '</div></div>' +
      '<div class="section-title"><h2>অন্যান্য পদের মডেল টেস্ট</h2></div><div class="grid cols-2">' + others.map(function (e) { return planCard(e, false); }).join('') + '</div>' +
      '<div class="section-title"><h2>নিজের মতো সাজান</h2></div><div class="card"><div class="grid cols-3" id="subs">' + ss.filter(function (s) { return ready(s.id); }).map(function (s) {
        return '<label class="opt" style="align-items:center"><input type="checkbox" value="' + s.id + '"' + (pre.indexOf(s.id) !== -1 ? ' checked' : '') + '> ' + glyph(s, true) + ' <span>' + esc(s.name) + ' <span class="muted small">(' + bn(bankSize(s.id)) + ')</span></span></label>';
      }).join('') + '</div>' +
      '<div class="grid cols-3" style="margin-top:14px"><div><label class="small"><b>প্রশ্নসংখ্যা</b></label><select class="input" id="n"><option value="20">২০টি (১৪ মিনিট)</option><option value="50" selected>৫০টি (৩৫ মিনিট)</option><option value="70">৭০টি (৪৯ মিনিট)</option><option value="100">১০০টি (৭০ মিনিট)</option></select></div>' +
      '<div><label class="small"><b>নেতিবাচক নম্বর</b></label><select class="input" id="neg"><option value="0.25">প্রতি ভুলে ০.২৫ কর্তন</option><option value="0">কর্তন নেই</option><option value="0.5">প্রতি ভুলে ০.৫০ কর্তন</option></select></div>' +
      '<div style="display:flex;align-items:flex-end"><button class="btn block" id="start">' + icon('test') + 'পরীক্ষা শুরু করুন</button></div></div></div>';
    function loading() { app.innerHTML = '<div class="card center muted" style="padding:40px 16px"><div class="spinner"></div>প্রশ্ন সাজানো হচ্ছে…</div>'; window.scrollTo(0, 0); }
    function fail() { U.toast('প্রশ্ন নামানো যায়নি; ইন্টারনেট সংযোগ দেখুন'); renderExam(app, params); }
    function startPlan(e) {
      var tech = e.techs ? (prof.exam === e.id && prof.tech) || e.techs[0] : null, P = examPlan(e, tech, e.techs ? ratio : null), dist = {};
      Object.keys(P.dist).forEach(function (k) { if (ready(k) && P.dist[k] > 0) dist[k] = P.dist[k]; });
      if (!Object.keys(dist).length) return U.toast('এই পরীক্ষার প্রশ্ন এখনো প্রস্তুত হয়নি');
      loading();
      Packs.ensure(Object.keys(dist)).then(function () {
        var r = pickByDist(dist), n = r.qs.length, sec = Math.round(P.time * 60 * n / P.n);
        runExam(app, U.shuffle(r.qs), P.neg, sec, { title: esc(e.short || e.name), key: e.id, mode: 'exam' });
      }).catch(fail);
    }
    function begin(sids, n, neg, title, sec) {
      loading();
      Packs.ensure(sids).then(function () {
        var seen = store.get('bank_seen', {});
        var pool = U.shuffle(allQuestions(sids)).map(function (q, i) { return { q: q, r: seen[q.id] === undefined ? 0 : seen[q.id] ? 2 : 1, i: i }; })
          .sort(function (a, b) { return a.r - b.r || a.i - b.i; }).map(function (x) { return x.q; });
        var by = {}; pool.forEach(function (q) { (by[q.subject] = by[q.subject] || []).push(q); });
        var picked = [], keys = Object.keys(by), lim = Math.min(n, pool.length);
        while (picked.length < lim) keys.forEach(function (k) { if (by[k].length && picked.length < lim) picked.push(by[k].shift()); });
        runExam(app, U.shuffle(picked), neg, sec || Math.round(picked.length * 0.7) * 60, { title: title || 'মডেল টেস্ট', mode: 'exam' });
      }).catch(fail);
    }
    app.onchange = function (ev) {
      if (!ev.target.hasAttribute('data-ratio')) return;
      store.set('tech_ratio', +ev.target.value || 0); ratio = +ev.target.value || null;
      var card = ev.target.closest('.exam-plan'), e = EXAMS.get(card.getAttribute('data-e')), tmp = document.createElement('div');
      tmp.innerHTML = planCard(e, card.classList.contains('target')); card.replaceWith(tmp.firstChild);
    };
    app.onclick = function (ev) {
      var g = ev.target.closest('[data-go]'); if (g) { startPlan(EXAMS.get(g.closest('.exam-plan').getAttribute('data-e'))); return; }
      var sc = ev.target.closest('[data-sec]'); if (sc) { var s = subject(sc.getAttribute('data-sec')); begin([s.id], 20, 0.5, esc(s.name) + ': সেকশনাল টেস্ট', 15 * 60); return; }
      if (ev.target.closest('#start')) {
        var sids = [].slice.call(app.querySelectorAll('#subs input:checked')).map(function (x) { return x.value; });
        if (!sids.length) return U.toast('অন্তত একটি বিষয় বাছাই করুন');
        begin(sids, +app.querySelector('#n').value, +app.querySelector('#neg').value);
      }
    };
  }

  function runExam(app, qs, neg, seconds, opts) {
    opts = opts || {};
    var ans = {}, cur = 0, end = Date.now() + seconds * 1000, finished = false, spent = [], shownAt = Date.now(), shownI = 0;
    function tickSpent() { var now = Date.now(); spent[shownI] = (spent[shownI] || 0) + (now - shownAt); shownAt = now; shownI = cur; }
    var order = qs.map(function (q) { return { q: q, opts: shuffleOpts(q) }; });
    app.innerHTML = '<div class="lesson"><div class="quiz-top card" style="position:sticky;top:64px;z-index:5"><b>' + (opts.title || 'মডেল টেস্ট') + '</b><span class="muted small" id="prog"></span><span class="spacer"></span><span class="timer" id="timer"></span><button class="btn sm red" id="submit">উত্তরপত্র জমা দিন</button></div>' +
      '<div class="card" id="qbox"></div><div class="card"><div class="row"><span class="small muted" style="flex:1">' + (store.get('omr', false) ? 'OMR-এর মতো বৃত্ত ভরাট করেও উত্তর দেওয়া যায়:' : 'প্রশ্ন নম্বরে চাপ দিয়ে সরাসরি যেতে পারেন:') + '</span><button class="btn sm ghost" id="omrT">' + (store.get('omr', false) ? 'নম্বর-তালিকা' : 'OMR শিট') + '</button></div><div class="qnav" id="qnav"></div></div></div>';
    var qbox = app.querySelector('#qbox'), qnav = app.querySelector('#qnav');
    function draw() {
      tickSpent();
      var o = order[cur];
      qbox.innerHTML = '<div class="quiz-q"><div class="muted small">প্রশ্ন ' + bn(cur + 1) + '/' + bn(order.length) + '</div><div class="qtext">' + o.q.q + '</div><div class="opts">' +
        o.opts.map(function (op, k) { return '<button class="opt ' + (ans[cur] === k ? 'sel' : '') + '" data-k="' + k + '"><span class="l">' + U.LETTERS[k] + '</span><span>' + op.t + '</span></button>'; }).join('') +
        '</div></div><div class="row" style="justify-content:space-between;margin-top:10px"><button class="btn ghost sm" id="pv"' + (cur ? '' : ' disabled') + '>' + icon('left') + 'আগের</button>' +
        (ans[cur] != null ? '<button class="btn ghost sm" id="clr">উত্তর মুছুন</button>' : '') +
        '<button class="btn sm" id="nx">' + (cur < order.length - 1 ? 'পরের' + icon('right') : 'শেষ — জমা দিন') + '</button></div>';
      var omr = store.get('omr', false);
      qnav.className = omr ? 'omr' : 'qnav';
      qnav.innerHTML = omr ? order.map(function (_, i) { return '<div class="omr-row' + (i === cur ? ' cur' : '') + '"><button class="n" data-i="' + i + '">' + bn(i + 1) + '</button>' + [0, 1, 2, 3].map(function (k) { return '<button class="b' + (ans[i] === k ? ' on' : '') + '" data-i="' + i + '" data-k="' + k + '" aria-label="প্রশ্ন ' + bn(i + 1) + ', বিকল্প ' + U.LETTERS[k] + '">' + U.LETTERS[k] + '</button>'; }).join('') + '</div>'; }).join('')
        : order.map(function (_, i) { return '<button data-i="' + i + '" class="' + (ans[i] != null ? 'ans ' : '') + (i === cur ? 'cur' : '') + '">' + bn(i + 1) + '</button>'; }).join('');
      app.querySelector('#prog').textContent = '· উত্তর দেওয়া হয়েছে ' + bn(Object.keys(ans).length) + '/' + bn(order.length);
    }
    qbox.addEventListener('click', function (e) {
      var b = e.target.closest('.opt');
      if (b) { ans[cur] = +b.getAttribute('data-k'); draw(); setTimeout(function () { if (cur < order.length - 1) { cur++; draw(); } }, 220); return; }
      if (e.target.closest('#pv')) { cur--; draw(); }
      if (e.target.closest('#clr')) { delete ans[cur]; draw(); }
      if (e.target.closest('#nx')) { if (cur < order.length - 1) { cur++; draw(); } else submit(); }
    });
    qnav.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var i = +b.getAttribute('data-i');
      if (b.hasAttribute('data-k')) { var k = +b.getAttribute('data-k'); if (ans[i] === k) delete ans[i]; else ans[i] = k; cur = i; draw(); return; }
      cur = i; draw();
    });
    app.querySelector('#omrT').onclick = function () { store.set('omr', !store.get('omr', false)); this.textContent = store.get('omr', false) ? 'নম্বর-তালিকা' : 'OMR শিট'; this.previousSibling.textContent = store.get('omr', false) ? 'OMR-এর মতো বৃত্ত ভরাট করেও উত্তর দেওয়া যায়:' : 'প্রশ্ন নম্বরে চাপ দিয়ে সরাসরি যেতে পারেন:'; draw(); };
    app.querySelector('#submit').onclick = function () { submit(); };
    var timerEl = app.querySelector('#timer');
    var tick = function () {
      if (!timerEl.isConnected) return clearInterval(tm);
      var s = Math.max(0, Math.round((end - Date.now()) / 1000));
      timerEl.textContent = bn(Math.floor(s / 60)) + ':' + bn(String(s % 60).padStart(2, '0'));
      timerEl.classList.toggle('low', s < 120);
      if (s <= 0) { clearInterval(tm); U.toast('নির্ধারিত সময় শেষ; উত্তরপত্র জমা নেওয়া হলো'); submit(true); }
    };
    var tm = setInterval(tick, 500);
    tick();
    function submit(force) {
      if (finished) return;
      var left = order.length - Object.keys(ans).length;
      if (!force && left) {
        UI.sheet('<h3>' + bn(left) + 'টি প্রশ্নের উত্তর দেওয়া হয়নি</h3><p class="muted">তবুও উত্তরপত্র জমা দেবেন? জমা দেওয়ার পর আর বদলানো যাবে না।</p><div class="row"><span class="spacer"></span><button class="btn ghost" data-close>ফিরে যাই</button><button class="btn red" id="yes">জমা দিন</button></div>',
          function (el, close) { el.querySelector('#yes').onclick = function () { close(); submit(true); }; });
        return;
      }
      finished = true; clearInterval(tm); tickSpent();
      var c = 0, w = 0, items = [];
      order.forEach(function (o, i) {
        if (ans[i] == null) return;
        var ok = o.opts[ans[i]].right;
        items.push({ q: o.q, ok: ok, pick: o.opts[ans[i]].i, ms: spent[i] || 0 });
        if (ok) c++; else w++;
      });
      var mode = opts.mode || (opts.noHistory ? 'practice' : 'exam');
      if (window.Track) Track.recordMany(items, mode);
      else { var seen = store.get('bank_seen', {}); items.forEach(function (x) { seen[x.q.id] = x.ok ? 1 : 0; if (!x.ok) SRS.addWrong(x.q); }); store.set('bank_seen', seen); }
      var score = Math.max(0, c - w * neg), pct = Math.round(score / order.length * 100);
      if (!opts.noHistory) { var h = store.get('exam_history', []); h.push({ t: Date.now(), n: order.length, c: c, w: w, score: +score.toFixed(2), pct: pct, title: String(opts.title || '').replace(/<[^>]+>/g, ''), k: opts.key || null }); store.set('exam_history', h.slice(-50)); }
      opts.onDone && opts.onDone({ c: c, w: w, n: order.length, pct: pct });
      if (window.Track) Track.examDone({ n: order.length, c: c, w: w, pct: pct, mode: mode });
      activity();
      // সময়ের হিসাব: গড় সময় ও সবচেয়ে বেশি সময় নেওয়া প্রশ্ন
      var totalMs = spent.reduce(function (a, x) { return a + (x || 0); }, 0), avg = Math.round(totalMs / order.length / 1000);
      var slow = order.map(function (o, i) { return { i: i, ms: spent[i] || 0 }; }).filter(function (x) { return x.ms > 60000; }).sort(function (a, b) { return b.ms - a.ms; });
      var bySub = {};
      order.forEach(function (o, i) { var s = o.q.subject; bySub[s] = bySub[s] || { c: 0, t: 0 }; bySub[s].t++; if (ans[i] != null && o.opts[ans[i]].right) bySub[s].c++; });
      var R = 60, C = 2 * Math.PI * R;
      var weak = Object.keys(bySub).filter(function (k) { return bySub[k].c / bySub[k].t < 0.5; }).map(function (k) { return subject(k); }).filter(Boolean);
      app.innerHTML = '<div class="lesson"><div class="card center"><h1>ফলাফল</h1>' +
        '<svg class="score-ring" viewBox="0 0 150 150"><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="var(--line)" stroke-width="14"/><circle cx="75" cy="75" r="' + R + '" fill="none" stroke="' + (pct >= 60 ? 'var(--brand)' : pct >= 40 ? 'var(--gold)' : 'var(--accent)') + '" stroke-width="14" stroke-linecap="round" stroke-dasharray="' + (C * pct / 100) + ' ' + C + '" transform="rotate(-90 75 75)"/><text x="75" y="82" text-anchor="middle" font-size="28" font-weight="700" fill="currentColor">' + bn(pct) + '%</text></svg>' +
        '<div class="stats"><div class="stat g"><b>' + bn(c) + '</b><span>সঠিক</span></div><div class="stat r"><b>' + bn(w) + '</b><span>ভুল</span></div><div class="stat"><b>' + bn(order.length - c - w) + '</b><span>উত্তর দেননি</span></div><div class="stat b"><b>' + bn(+score.toFixed(2)) + '</b><span>প্রাপ্ত নম্বর (' + bn(order.length) + '-এর মধ্যে)</span></div></div>' +
        '<p>' + (pct >= 70 ? 'প্রস্তুতি সন্তোষজনক। নিয়মিত মডেল টেস্ট দিয়ে এই মান ধরে রাখুন।' : pct >= 50 ? 'ভিত্তি তৈরি হয়েছে, তবে দুর্বল বিষয়গুলোতে আরও সময় দেওয়া প্রয়োজন।' : 'দুর্বল বিষয়ের পাঠগুলো আবার পড়ুন; ভুল প্রশ্নগুলো পুনরাবৃত্তির তালিকায় যুক্ত হয়েছে।') +
        (weak.length ? ' বিশেষ মনোযোগ দিন: <b>' + weak.map(function (s) { return '<a href="#/prep/' + s.id + '">' + esc(s.name) + '</a>'; }).join(', ') + '</b>।' : '') + '</p>' +
        '<div class="row" style="justify-content:center"><a class="btn" href="' + (opts.againHref || '#/exam') + '" id="again">' + (opts.againLabel || 'আরেকটি মডেল টেস্ট') + '</a><a class="btn ghost" href="#/revise">ভুলগুলো পুনরাবৃত্তি করুন</a></div></div>' +
        '<div class="card"><h3>সময়ের হিসাব</h3><p class="small" style="margin:0">প্রতি প্রশ্নে গড়ে <b>' + bn(avg) + ' সেকেন্ড</b> লেগেছে' + (slow.length ? '; ' + bn(slow.length) + 'টি প্রশ্নে এক মিনিটের বেশি (প্রশ্ন নম্বর ' + slow.slice(0, 8).map(function (x) { return bn(x.i + 1); }).join(', ') + ')। কঠিন প্রশ্নে আটকে না থেকে পরে ফিরে আসার অভ্যাস করুন।' : '। কোনো প্রশ্নে এক মিনিটের বেশি আটকে থাকেননি — চমৎকার।') + '</p></div>' +
        '<div class="card"><h3>বিষয়ভিত্তিক বিশ্লেষণ</h3>' + Object.keys(bySub).map(function (k) {
          var s = subject(k), p = Math.round(bySub[k].c / bySub[k].t * 100);
          return '<div style="margin:8px 0"><div class="row small"><span>' + esc(s ? s.name : k) + '</span><span class="spacer"></span><b>' + bn(bySub[k].c) + '/' + bn(bySub[k].t) + '</b></div><div class="progress"><i style="width:' + p + '%;' + (p < 50 ? 'background:var(--accent)' : '') + '"></i></div></div>';
        }).join('') + '</div>' +
        '<div class="card"><h3>উত্তরপত্র পর্যালোচনা</h3>' + order.map(function (o, i) {
          var a = ans[i], ok = a != null && o.opts[a].right;
          return '<div class="quiz-q"><div class="qtext">' + bn(i + 1) + '. ' + o.q.q + ' ' + (a == null ? '<span class="chip gray">উত্তর দেননি</span>' : ok ? '<span class="chip">সঠিক</span>' : '<span class="chip red">ভুল</span>') + '</div><div class="opts two">' +
            o.opts.map(function (op, k) { return '<div class="opt ' + (op.right ? 'right' : k === a ? 'wrong' : '') + '"><span class="l">' + U.LETTERS[k] + '</span><span>' + op.t + '</span></div>'; }).join('') +
            '</div>' + '<div class="explain">' + (o.q.e || '') + (o.q.lesson ? ' <a class="small" href="#/learn/' + o.q.lesson + '">সংশ্লিষ্ট পাঠ</a>' : '') + (window.Support ? ' ' + Support.keep(o.q) : '') + '</div>' + '</div>';
        }).join('') + '</div></div>';
      var ag = app.querySelector('#again');
      // একই ঠিকানায় ফিরে গেলে hashchange ঘটে না, তাই সরাসরি পাতাটি আবার আঁকা হয়
      if (ag) ag.onclick = function (e) {
        if (opts.again) { e.preventDefault(); opts.again(); }
        else if (location.hash === ag.getAttribute('href')) { e.preventDefault(); window.dispatchEvent(new HashChangeEvent('hashchange')); }
      };
      window.scrollTo(0, 0);
    }
    draw();
  }

  /* ---------- আজকের অনুশীলনী (প্রতিদিন নির্দিষ্ট ১৫টি প্রশ্ন) ---------- */
  function seeded(seed) { return function () { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }; }
  function renderDaily(app) {
    var day = U.dayNumber(Date.now()), rnd = seeded(day * 7919 + 17);
    var pool = allQuestions(), picked = [], used = {};
    var by = {}; pool.forEach(function (q) { (by[q.subject] = by[q.subject] || []).push(q); });
    var keys = Object.keys(by);
    while (picked.length < Math.min(15, pool.length)) {
      var arr = by[keys[picked.length % keys.length]];
      var q = arr[Math.floor(rnd() * arr.length)];
      if (!used[q.id]) { used[q.id] = 1; picked.push(q); }
    }
    var log = store.get('daily_log', {});
    var today = log[day];
    app.innerHTML = '<h1>আজকের অনুশীলনী</h1><p class="lead">' + U.fmtDate(Date.now(), true) + ' — সব বিষয় মিলিয়ে ১৫টি প্রশ্ন, সময় ১০ মিনিট। প্রতিদিন নতুন প্রশ্ন আসে; নিয়মিত অংশ নিলে পুরো পাঠ্যক্রম ধীরে ধীরে বারবার ঘুরে আসবে।</p>' +
      (today ? '<div class="notice-strip green">' + icon('check') + '<span>আজকের অনুশীলনী সম্পন্ন: ' + bn(today.c) + '/' + bn(today.n) + ' সঠিক। চাইলে আবার দিতে পারেন।</span></div>' : '') +
      '<div class="card center"><button class="btn" id="go">' + icon('test') + 'শুরু করুন</button></div>' +
      '<div class="card"><h3>গত সাত দিনের হিসাব</h3><div class="grid cols-4">' + [6, 5, 4, 3, 2, 1, 0].map(function (k) {
        var r = log[day - k];
        return '<div class="stat ' + (r ? 'g' : '') + '"><b>' + (r ? bn(r.c) + '/' + bn(r.n) : '—') + '</b><span>' + U.fmtDate(Date.now() - k * 86400000) + '</span></div>';
      }).join('') + '</div></div>';
    app.querySelector('#go').onclick = function () {
      runExam(app, picked, 0, 600, { title: 'আজকের অনুশীলনী', noHistory: true, mode: 'daily', againHref: '#/daily', againLabel: 'অনুশীলনীর পাতায় ফিরুন', onDone: function (r) { var L = store.get('daily_log', {}); L[day] = { c: r.c, n: r.n }; store.set('daily_log', L); } });
    };
  }

  /* ---------- বিরতিপূর্ণ পুনরাবৃত্তি (লাইটনার পদ্ধতি) ---------- */
  var INTERVALS = [0, 1, 3, 7, 14, 30];
  // কার্ডের আইডি থেকে বিষয়: “w:qb:<বিষয়>:…” (প্রশ্নব্যাংক), “w:<পাঠ>:…” বা “<পাঠ>#…” (পাঠ)
  function subjectOf(id) {
    if (id.indexOf('t:') === 0) { var ts = id.split(':')[1]; return ts === 'general' ? null : ts; }
    var raw = id.indexOf('w:') === 0 ? id.slice(2) : id;
    if (raw.indexOf('qb:') === 0) return raw.split(':')[1];
    var f = findLesson(raw.split(/[:#]/)[0]);
    return f ? f.s.id : null;
  }
  var SRS = {
    data: function () { return store.get('srs', {}); },
    save: function (d) { store.set('srs', d); },
    today: function () { return U.dayNumber(Date.now()); },
    introduceLesson: function (lid) {
      var d = SRS.data(), t = SRS.today();
      allCards().forEach(function (c) { if (c.lesson === lid && !d[c.id]) d[c.id] = { b: 1, due: t }; });
      SRS.save(d);
    },
    addWrong: function (q) {
      var w = store.get('wrong_q', {});
      w[q.id] = { q: q.q, a: q.o[q.a], e: q.e || '', lesson: q.lesson, subject: q.subject };
      store.set('wrong_q', w);
      var d = SRS.data(); d['w:' + q.id] = { b: 1, due: SRS.today() }; SRS.save(d);
    },
    card: function (id) {
      if (id.indexOf('t:') === 0) {
        var tr = window.Tricks && Tricks.find(id);
        return tr && tr.it.q ? { id: id, f: esc(tr.it.q[0]), b: '<b>' + esc(tr.it.q[1]) + '</b>', lt: 'মনে রাখার কৌশল · ' + esc(tr.it.t), subject: tr.sid === 'general' ? null : tr.sid, href: '#/tricks' + (tr.sid === 'general' ? '' : '/' + tr.sid) } : null;
      }
      if (id.indexOf('w:') === 0) {
        var w = store.get('wrong_q', {})[id.slice(2)];
        return w ? { id: id, f: w.q, b: '<b>' + w.a + '</b>' + (w.e ? '<div class="small muted" style="margin-top:8px">' + w.e + '</div>' : ''), lesson: w.lesson, subject: w.subject || subjectOf(id), lt: 'আগে ভুল হওয়া প্রশ্ন', wrong: true } : null;
      }
      return allCards().find(function (c) { return c.id === id; }) || null;
    },
    due: function (sid) {
      var d = SRS.data(), t = SRS.today(), out = [];
      Object.keys(d).forEach(function (id) {
        if (d[id].due > t) return;
        if (sid && subjectOf(id) !== sid) return;
        out.push(id);
      });
      return out;
    },
    dueCount: function () { return SRS.due().length; },
    grade: function (id, g) {
      var d = SRS.data(), c = d[id] || { b: 1 }, t = SRS.today();
      if (g === 0) c.b = 1; else if (g === 2) c.b = Math.min(5, c.b + 1);
      c.due = t + (g === 0 ? 0 : INTERVALS[c.b]);
      if (g === 1) c.due = t + Math.max(1, Math.floor(INTERVALS[c.b] / 2));
      d[id] = c; SRS.save(d); activity(); if (window.Track) Track.cardReviewed();
    },
    boxes: function () { var d = SRS.data(), b = [0, 0, 0, 0, 0, 0]; Object.keys(d).forEach(function (k) { b[d[k].b]++; }); return b; }
  };

  function renderRevise(app, params) {
    var sid = params && params.s;
    var d = SRS.data();
    if (!Object.keys(d).length) {
      app.innerHTML = '<h1>ফ্ল্যাশকার্ডে পুনরাবৃত্তি</h1>' +
        '<div class="empty card">' + icon('cards') + '<p>পুনরাবৃত্তির তালিকা এখনো খালি। কোনো পাঠ পড়ে “পাঠ সম্পন্ন” চিহ্নিত করলে বা অনুশীলনী দিলে কার্ড স্বয়ংক্রিয়ভাবে যুক্ত হবে।</p>' +
        '<button class="btn" id="addAll">সব বিষয়ের কার্ড একসঙ্গে যুক্ত করুন</button></div>' + leitnerExplain();
      app.querySelector('#addAll').onclick = function () { subjects().forEach(function (s) { s.lessons.forEach(function (l) { SRS.introduceLesson(l.id); }); }); renderRevise(app, params); };
      return;
    }
    var queue = U.shuffle(SRS.due(sid)), idx = 0, seen = 0;
    var boxes = SRS.boxes();
    var subs = subjects();
    app.innerHTML = '<h1>ফ্ল্যাশকার্ডে পুনরাবৃত্তি</h1>' +
      '<div class="row" style="margin-bottom:8px"><select class="input" id="sf" style="width:auto"><option value="">সব বিষয়</option>' + subs.map(function (s) { return '<option value="' + s.id + '"' + (sid === s.id ? ' selected' : '') + '>' + esc(s.name) + '</option>'; }).join('') + '</select>' +
      '<span class="spacer"></span><button class="btn ghost sm" id="addAll">সব কার্ড যুক্ত করুন</button></div>' +
      '<div class="leitner">' + ['আজ', '১ দিন', '৩ দিন', '৭ দিন', '১৪ দিন', '৩০ দিন'].map(function (l, i) {
        return '<div><b>' + bn(i === 0 ? queue.length : boxes[i]) + '</b><span>' + (i === 0 ? 'আজ বাকি' : 'স্তর ' + bn(i) + ' (' + l + ')') + '</span></div>';
      }).join('') + '</div><div id="fc"></div>' + leitnerExplain();
    app.querySelector('#sf').onchange = function () { location.hash = '#/revise' + (this.value ? '?s=' + this.value : ''); };
    app.querySelector('#addAll').onclick = function () { subs.forEach(function (s) { if (!sid || s.id === sid) s.lessons.forEach(function (l) { SRS.introduceLesson(l.id); }); }); U.toast('সব কার্ড যুক্ত হয়েছে'); renderRevise(app, params); };
    var fc = app.querySelector('#fc');
    function show() {
      while (idx < queue.length && !SRS.card(queue[idx])) idx++;
      if (idx >= queue.length) {
        fc.innerHTML = '<div class="empty card">' + icon('check') + '<h2>আজকের পুনরাবৃত্তি সম্পন্ন</h2><p>' + (seen ? bn(seen) + 'টি কার্ড পুনরাবৃত্তি করেছেন। ' : '') + 'নির্ধারিত দিনে কার্ডগুলো আবার ফিরে আসবে।</p><div class="row" style="justify-content:center"><a class="btn" href="#/prep">নতুন পাঠ পড়ুন</a><a class="btn ghost" href="#/daily">আজকের অনুশীলনী</a></div></div>';
        return;
      }
      var c = SRS.card(queue[idx]);
      fc.innerHTML = '<div class="muted small center" style="margin-bottom:8px">কার্ড ' + bn(idx + 1) + '/' + bn(queue.length) + '</div>' +
        '<div class="flash-wrap"><div class="flash" id="card" tabindex="0" role="button" aria-label="কার্ড উল্টান"><div class="face front"><small>' + esc(c.lt || '') + '</small><div>' + c.f + '</div><div class="muted small" style="margin-top:14px;font-weight:500">উত্তর মনে করে তারপর চাপ দিন</div></div>' +
        '<div class="face back"><small>উত্তর</small><div>' + c.b + '</div></div></div></div>' +
        '<div class="flash-actions hide" id="acts"><button class="btn red" data-g="0">আবার<small>মনে পড়েনি</small></button><button class="btn soft" data-g="1">কঠিন<small>কষ্ট করে মনে পড়ল</small></button><button class="btn" data-g="2">জানি<small>সহজেই মনে পড়ল</small></button></div>' +
        '<p class="center small">' + (c.href ? '<a href="' + c.href + '">কৌশলটি আবার পড়ুন</a>' : c.lesson ? '<a href="#/learn/' + c.lesson + '">সংশ্লিষ্ট পাঠ দেখুন</a>' : subject(c.subject) ? '<a href="#/prep/' + c.subject + '">এই বিষয়ের পাঠগুলো দেখুন</a>' : '') + '</p>';
      var card = fc.querySelector('#card');
      var flip = function () { card.classList.add('flip'); fc.querySelector('#acts').classList.remove('hide'); };
      card.onclick = flip;
      card.onkeydown = function (e) { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); flip(); } };
      fc.querySelector('#acts').onclick = function (e) {
        var b = e.target.closest('[data-g]'); if (!b) return;
        var g = +b.getAttribute('data-g');
        SRS.grade(queue[idx], g); seen++;
        if (g === 0) queue.push(queue[idx]);
        idx++; show();
      };
    }
    show();
  }
  function leitnerExplain() {
    return '<div class="card" style="margin-top:16px"><h3>এই পদ্ধতি কেন কার্যকর</h3>' +
      H.fig('<svg viewBox="0 0 620 200" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans Bengali, sans-serif"><line x1="40" y1="170" x2="600" y2="170" stroke="#999"/><line x1="40" y1="20" x2="40" y2="170" stroke="#999"/>' +
        '<text x="20" y="30" font-size="11" fill="#888" transform="rotate(-90 20 30)" text-anchor="end">স্মৃতিতে ধরে রাখা</text><text x="600" y="190" font-size="11" fill="#888" text-anchor="end">সময় (দিন)</text>' +
        '<path d="M40 30 C 80 120, 120 150, 600 165" stroke="#e8344a" stroke-width="2.5" fill="none" stroke-dasharray="6 4"/>' +
        '<path d="M40 30 C 60 70, 80 85, 100 90 L100 30 C 140 70, 170 80, 200 82 L200 30 C 260 60, 300 66, 340 68 L340 30 C 420 50, 480 54, 600 56" stroke="#00704a" stroke-width="2.5" fill="none"/>' +
        '<text x="470" y="150" font-size="12" fill="#e8344a">পুনরাবৃত্তি না করলে দ্রুত বিস্মৃতি</text><text x="380" y="45" font-size="12" fill="#00704a">বিরতিতে পুনরাবৃত্তি করলে স্মৃতি দৃঢ় হয়</text>' +
        ['১', '৩', '৭'].map(function (t, i) { return '<text x="' + [100, 200, 340][i] + '" y="185" font-size="11" text-anchor="middle" fill="#888">' + t + '</text>'; }).join('') + '</svg>', 'হেরমান এবিংহাউসের বিস্মৃতি-রেখা: প্রতিটি পুনরাবৃত্তির পর বিস্মরণের গতি কমে আসে') +
      '<p class="small">প্রতিটি কার্ড একটি স্তরে থাকে। সঠিক উত্তর দিলে কার্ডটি পরের স্তরে ওঠে এবং আরও দীর্ঘ বিরতির পর (১, ৩, ৭, ১৪, ৩০ দিন) ফিরে আসে; ভুলে গেলে আবার প্রথম স্তরে নামে। ফলে যা ইতিমধ্যে আয়ত্তে আছে তাতে সময় নষ্ট হয় না, আর যা কঠিন তা বেশি বার সামনে আসে। জার্মান মনোবিজ্ঞানী সেবাস্টিয়ান লাইটনার এই পদ্ধতির প্রবর্তক।</p></div>';
  }

  /* ---------- টাইপিং পরীক্ষা ---------- */
  var PASSAGES = {
    bn: [
      'বাংলাদেশ একটি নদীমাতৃক দেশ। এ দেশের মানুষ পরিশ্রমী ও অতিথিপরায়ণ। সরকারি দপ্তরে দক্ষতার সঙ্গে দায়িত্ব পালনের জন্য কম্পিউটারে দ্রুত ও নির্ভুলভাবে লিখতে পারা অত্যন্ত জরুরি। নিয়মিত অনুশীলন করলে যে কেউ গতি বাড়াতে পারেন।',
      'একুশে ফেব্রুয়ারি আমাদের মাতৃভাষা দিবস। ভাষার জন্য জীবন উৎসর্গের এমন দৃষ্টান্ত পৃথিবীতে বিরল। ইউনেস্কো দিনটিকে আন্তর্জাতিক মাতৃভাষা দিবস হিসেবে ঘোষণা করেছে, তাই এখন সারা বিশ্বে দিনটি মর্যাদার সঙ্গে পালিত হয়।',
      'অফিস সহকারী পদের ব্যবহারিক পরীক্ষায় সাধারণত নির্দিষ্ট সময়ের মধ্যে একটি অনুচ্ছেদ টাইপ করতে দেওয়া হয়। এতে গতি ও নির্ভুলতা দুটিই বিবেচিত হয়। তাই তাড়াহুড়া না করে শুদ্ধ বানানে লেখার অভ্যাস গড়ে তোলাই বুদ্ধিমানের কাজ।',
      'সুশাসন প্রতিষ্ঠার জন্য সরকারি কর্মচারীদের সততা, নিষ্ঠা ও জবাবদিহি অপরিহার্য। জনগণের সেবা নিশ্চিত করাই প্রজাতন্ত্রের কর্মচারীর প্রধান দায়িত্ব। সময়মতো দপ্তরে উপস্থিতি, নথির সুষ্ঠু সংরক্ষণ এবং সেবাপ্রার্থীর প্রতি সৌজন্য এই দায়িত্বেরই অংশ।'
    ],
    en: [
      'Bangladesh is a land of rivers and green fields. The people of this country are hardworking and hospitable. Fast and accurate typing is an essential skill for every office assistant in a government office.',
      'Practice makes a man perfect. If you practise typing for only twenty minutes every day, your speed and accuracy will improve within a few weeks. Keep your fingers on the home row and do not look at the keyboard.',
      'The Liberation War of Bangladesh began on the twenty sixth of March in nineteen seventy one. After nine months of struggle, the country achieved victory on the sixteenth of December. We remember our martyrs with deep respect.',
      'A government employee should be honest, punctual and responsible. Every citizen has the right to receive public services without delay. Proper record keeping and polite behaviour help to build public trust in the administration.'
    ]
  };
  function renderTyping(app) {
    var lang = store.get('type_lang', 'bn'), idx = 0, start = null, timer = null, DURATION = 120;
    var hist = store.get('type_hist', []);
    app.innerHTML = '<h1>টাইপিং পরীক্ষা</h1>' +
      '<p class="lead">অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক পদে সাধারণত প্রতি মিনিটে বাংলায় অন্তত ২০ ও ইংরেজিতে ২০ শব্দ এবং সাঁটমুদ্রাক্ষরিক ও কম্পিউটার অপারেটর পদে এর চেয়ে বেশি গতি চাওয়া হয়। নির্দিষ্ট পদের শর্ত বিজ্ঞপ্তিতে দেখে নিন।</p>' +
      '<div class="card"><div class="row"><div class="seg" id="lang"><button data-v="bn" class="' + (lang === 'bn' ? 'on' : '') + '">বাংলা</button><button data-v="en" class="' + (lang === 'en' ? 'on' : '') + '">English</button></div>' +
      '<button class="btn ghost sm" id="nextP">অন্য অনুচ্ছেদ</button><span class="spacer"></span><span class="timer" id="tt">২:০০</span></div>' +
      '<div class="type-target" id="target" style="margin-top:12px"></div>' +
      '<textarea class="type-input" id="inp" style="margin-top:12px" placeholder="এখানে লেখা শুরু করলেই সময় গণনা শুরু হবে" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off"></textarea>' +
      '<div class="stats" id="tstats"></div>' +
      '<p class="muted small">বাংলা লেখার জন্য কম্পিউটারে অভ্র বা বিজয় কিবোর্ড ইউনিকোড পদ্ধতিতে চালু রাখুন; মুঠোফোনে বাংলা কিবোর্ড ব্যবহার করুন।</p></div>' +
      '<div class="card"><h3>গতি বাড়ানোর পরীক্ষিত কৌশল</h3><ul><li>আঙুল সবসময় <b>হোম রো</b>-তে রাখুন: বাঁ হাত <span class="kbd">A</span><span class="kbd">S</span><span class="kbd">D</span><span class="kbd">F</span>, ডান হাত <span class="kbd">J</span><span class="kbd">K</span><span class="kbd">L</span><span class="kbd">;</span>। F ও J বোতামে ছোট উঁচু দাগ থাকে, যা না দেখেই আঙুলের অবস্থান বুঝতে সাহায্য করে।</li><li>কিবোর্ডের দিকে না তাকিয়ে লেখার অভ্যাস করুন; প্রথম দিকে গতি কম হলেও কয়েক সপ্তাহে তা দ্রুত বাড়ে।</li><li>আগে নির্ভুলতা, তারপর গতি। বেশি ভুল হলে মোট নম্বর কমে যায়।</li><li>প্রতিদিন অন্তত বিশ মিনিট অনুশীলন করুন এবং নিচের তালিকায় নিজের অগ্রগতি লক্ষ করুন।</li></ul>' +
      (hist.length ? '<h3>আপনার পূর্ববর্তী ফলাফল</h3>' + H.tbl(['তারিখ', 'ভাষা', 'গতি (শব্দ/মিনিট)', 'নির্ভুলতা'], hist.slice(-8).reverse().map(function (h) { return [U.fmtDate(h.t), h.l === 'bn' ? 'বাংলা' : 'ইংরেজি', bn(h.wpm), bn(h.acc) + '%']; })) : '') + '</div>';
    var target = app.querySelector('#target'), inp = app.querySelector('#inp'), tt = app.querySelector('#tt'), st = app.querySelector('#tstats');
    function text() { return PASSAGES[lang][idx % PASSAGES[lang].length]; }
    function reset() { clearInterval(timer); start = null; inp.value = ''; inp.disabled = false; tt.textContent = '২:০০'; paint(); stats(); }
    function paint() {
      var t = Array.from(text()), v = Array.from(inp.value);
      target.innerHTML = t.map(function (ch, i) {
        var cls = i < v.length ? (v[i] === ch ? 'ok' : 'bad') : i === v.length ? 'cur' : '';
        return '<span class="' + cls + '">' + esc(ch) + '</span>';
      }).join('');
    }
    function calc() {
      var t = text(), v = inp.value;
      var mins = start ? Math.max((Date.now() - start) / 60000, 0.25) : 0;
      var tw = t.split(/\s+/), vw = v.trim().split(/\s+/).filter(Boolean);
      var correctWords = vw.filter(function (w, i) { return w === tw[i]; }).length;
      var ta = Array.from(t), va = Array.from(v), ok = 0;
      va.forEach(function (c, i) { if (c === ta[i]) ok++; });
      return { wpm: mins ? Math.round(correctWords / mins) : 0, gross: mins ? Math.round(vw.length / mins) : 0, acc: va.length ? Math.round(ok / va.length * 100) : 100, words: vw.length };
    }
    function stats() {
      var c = calc();
      st.innerHTML = '<div class="stat g"><b>' + bn(c.wpm) + '</b><span>শুদ্ধ শব্দ/মিনিট</span></div><div class="stat b"><b>' + bn(c.gross) + '</b><span>মোট শব্দ/মিনিট</span></div><div class="stat y"><b>' + bn(c.acc) + '%</b><span>নির্ভুলতা</span></div><div class="stat"><b>' + bn(c.words) + '</b><span>লেখা শব্দ</span></div>';
    }
    function finish() {
      clearInterval(timer); inp.disabled = true;
      var c = calc();
      hist.push({ t: Date.now(), l: lang, wpm: c.wpm, acc: c.acc }); store.set('type_hist', hist.slice(-30)); activity();
      U.toast(c.wpm >= 20 ? 'আপনার গতি প্রতি মিনিটে ' + bn(c.wpm) + ' শব্দ — প্রচলিত ন্যূনতম মান অর্জিত হয়েছে' : 'গতি প্রতি মিনিটে ' + bn(c.wpm) + ' শব্দ; লক্ষ্য অন্তত ২০ — অনুশীলন চালিয়ে যান');
    }
    inp.addEventListener('input', function () {
      if (!start) {
        start = Date.now();
        timer = setInterval(function () {
          if (!inp.isConnected) return clearInterval(timer);
          var s = Math.max(0, DURATION - Math.floor((Date.now() - start) / 1000));
          tt.textContent = bn(Math.floor(s / 60)) + ':' + bn(String(s % 60).padStart(2, '0'));
          stats();
          if (s <= 0) finish();
        }, 500);
      }
      paint(); stats();
      if (Array.from(inp.value).length >= Array.from(text()).length) finish();
    });
    inp.addEventListener('paste', function (e) { e.preventDefault(); U.toast('এখানে পেস্ট করা যাবে না; নিজে লিখুন'); });
    app.querySelector('#lang').onclick = function (e) { var b = e.target.closest('button'); if (!b) return; lang = b.getAttribute('data-v'); store.set('type_lang', lang); this.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); }); idx = 0; reset(); };
    app.querySelector('#nextP').onclick = function () { idx++; reset(); };
    reset();
  }

  /* ---------- পাঠ্যসূচিতে অনুসন্ধান ---------- */
  function searchLessons(q) {
    var nq = GradeGuess.norm(q);
    if (nq.length < 2) return [];
    var hits = [];
    subjects().forEach(function (s) {
      s.lessons.forEach(function (l) {
        var text = (l.title + ' ' + (l.summary || '') + ' ' + (l.html || '')).replace(/<[^>]+>/g, ' ');
        var score = 0;
        if (GradeGuess.norm(l.title).indexOf(nq) !== -1) score += 10;
        var nt = GradeGuess.norm(text);
        var pos = nt.indexOf(nq);
        if (pos !== -1) score += 3;
        var qhit = (l.quiz || []).filter(function (x) { return GradeGuess.norm(x.q + ' ' + x.o.join(' ')).indexOf(nq) !== -1; });
        score += qhit.length;
        if (score) {
          var raw = text.replace(/\s+/g, ' ');
          var i = raw.toLowerCase().indexOf(q.toLowerCase());
          var snip = i !== -1 ? raw.slice(Math.max(0, i - 60), i + 120) : (l.summary || '');
          hits.push({ s: s, l: l, score: score, snip: snip, q: qhit.slice(0, 2) });
        }
      });
    });
    return hits.sort(function (a, b) { return b.score - a.score; }).slice(0, 30);
  }

  function fontStep(d) {
    var v = Math.min(140, Math.max(85, parseInt(localStorage.getItem('ck_fsize') || '100', 10) + d * 5));
    localStorage.setItem('ck_fsize', v);
    document.documentElement.style.fontSize = (v / 100 * 17) + 'px';
  }

  window.Prep = {
    renderHome: renderHome, renderSubject: renderSubject, renderLesson: renderLesson, renderExam: renderExam, renderDaily: renderDaily,
    renderRevise: renderRevise, renderTyping: renderTyping, subjectOf: subjectOf, allCards: allCards, subjects: subjects, subject: subject, SRS: SRS, streak: streak, done: done, allQuestions: allQuestions,
    runExam: runExam, examPlan: examPlan, bankSize: bankSize, activity: activity, Quiz: Quiz, setBest: setBest, markDone: markDone, best: best,
    studyMethod: studyMethod, searchLessons: searchLessons, glyph: glyph, nextLesson: nextLesson, fontStep: fontStep, findLesson: findLesson
  };
})();
