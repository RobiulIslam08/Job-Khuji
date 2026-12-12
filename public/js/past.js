/* ===================== বিগত ও মডেল প্রশ্নপত্র ===================== */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;

  /* ---------- পদভিত্তিক মডেল প্রশ্নপত্র (প্রশ্নব্যাংক থেকে, নির্দিষ্ট বীজে) ---------- */
  // মানবণ্টন প্রচলিত ধারার আদলে; প্রকৃত পরীক্ষার মানবণ্টন বিজ্ঞপ্তি বা প্রবেশপত্রে দেখে নিন
  var POSTS = [
    { id: 'g20', name: 'অফিস সহায়ক, নিরাপত্তা প্রহরী ও সমমান', grade: '১৭–২০', time: 40, dist: { bangla: 12, english: 12, math: 12, bangladesh: 8, international: 6 } },
    { id: 'typist', name: 'অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক', grade: '১৬', time: 55, dist: { bangla: 15, english: 15, math: 15, bangladesh: 10, international: 5, ict: 10 } },
    { id: 'accounts', name: 'হিসাব সহকারী, ক্যাশিয়ার ও সমমান', grade: '১৪–১৬', time: 55, dist: { bangla: 15, english: 15, math: 20, bangladesh: 8, international: 7, ict: 5 } },
    { id: 'health', name: 'স্বাস্থ্য সহকারী, পরিবার কল্যাণ সহকারী ও সমমান', grade: '১৬', time: 55, dist: { bangla: 15, english: 15, math: 10, bangladesh: 10, international: 5, science: 15 } },
    { id: 'teacher', name: 'সরকারি প্রাথমিক বিদ্যালয়ের সহকারী শিক্ষক', grade: '১৩', time: 60, dist: { bangla: 20, english: 20, math: 20, bangladesh: 10, international: 5, science: 5 } },
    { id: 'operator', name: 'কম্পিউটার অপারেটর ও ডাটা এন্ট্রি অপারেটর', grade: '১৩–১৬', time: 60, dist: { bangla: 15, english: 15, math: 15, bangladesh: 5, international: 5, ict: 25 } },
    { id: 'g10', name: 'উপ-সহকারী কর্মকর্তা, পরিদর্শক ও ১০ম গ্রেডের সমমান পদ', grade: '১০', time: 70, dist: { bangla: 15, english: 20, math: 15, mental: 10, bangladesh: 15, international: 10, ict: 5, science: 10 } }
  ];
  var SETS = 10;
  var perms = {};
  function post(pid) { return POSTS.find(function (p) { return p.id === pid; }); }
  function total(p) { return Object.keys(p.dist).reduce(function (a, k) { return a + p.dist[k]; }, 0); }
  function perm(pid, sid) {
    var k = pid + ':' + sid;
    if (!perms[k]) {
      var r = QB.rng('model:' + k), a = Prep.allQuestions([sid]).slice();
      for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
      perms[k] = a;
    }
    return perms[k];
  }
  // একই পদের দশটি সেটে কোনো প্রশ্ন পুনরাবৃত্ত হয় না
  function modelPaper(pid, k) {
    var p = post(pid); if (!p || !window.QB || k < 1 || k > SETS) return null;
    var qs = [];
    Object.keys(p.dist).forEach(function (sid) {
      if (!Prep.subject(sid)) return;
      var a = perm(pid, sid), n = p.dist[sid];
      for (var i = 0; i < n; i++) qs.push(a[((k - 1) * n + i) % a.length]);
    });
    return { id: 'm-' + pid + '-' + k, model: true, title: p.name + ' — মডেল প্রশ্নপত্র, সেট ' + bn(k), post: p.name, grade: p.grade, time: p.time, dist: p.dist, items: qs, pid: pid, set: k };
  }
  // মডেল প্রশ্নপত্রের id (m-<পদ>-<সেট>) থেকে যেসব বিষয়ের প্যাক লাগবে
  function paperSubjects(id) { var m = /^m-(.+)-(\d+)$/.exec(id || ''), p = m && post(m[1]); return p ? Object.keys(p.dist) : []; }
  function distText(dist) {
    return Object.keys(dist).map(function (sid) { var s = Prep.subject(sid); return (s ? s.name : sid) + ' ' + bn(dist[sid]); }).join(' · ');
  }

  /* ---------- সংগৃহীত (যাচাইকৃত) প্রশ্নপত্র ---------- */
  var indexP = null;
  function loadIndex() {
    if (!indexP) indexP = fetch('past/index.json', { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { return (d && d.papers) || []; }).catch(function () { indexP = null; return []; });
    return indexP;
  }
  function locals() { return store.get('past_local', []); }
  function saveLocal(p) { var a = locals().filter(function (x) { return x.id !== p.id; }); a.unshift(p); store.set('past_local', a); }
  function removeLocal(id) { store.set('past_local', locals().filter(function (x) { return x.id !== id; })); }
  function scores() { return store.get('past_scores', {}); }

  function subjectId(name) {
    if (!name) return 'বিবিধ';
    var n = GradeGuess.norm(name);
    var s = Prep.subjects().find(function (x) { return x.id === name || GradeGuess.norm(x.name) === n || GradeGuess.norm(x.name).indexOf(n) === 0; });
    return s ? s.id : name;
  }
  // ব্যবহারকারীর দেওয়া লেখা পাতায় বসানোর আগে নিরাপদ করা
  function toItems(paper) {
    return (paper.questions || []).map(function (q, i) {
      var sid = subjectId(q.subject), s = Prep.subject(sid);
      return { id: 'pp:' + paper.id + ':' + i, q: esc(q.q), o: q.o.map(esc), a: q.a, e: esc(q.e || ''), t: s ? s.name : (q.subject || 'প্রশ্নপত্র'), subject: sid, src: 'past' };
    });
  }
  function getPaper(id) {
    if (id.indexOf('m-') === 0) {
      var m = id.match(/^m-(.+)-(\d+)$/);
      return Promise.resolve(m ? modelPaper(m[1], +m[2]) : null);
    }
    var l = locals().find(function (x) { return x.id === id; });
    if (l) return Promise.resolve(Object.assign({ local: true, items: toItems(l) }, l));
    return loadIndex().then(function (list) {
      var e = list.find(function (x) { return x.id === id; });
      if (!e) return null;
      return fetch(e.file || ('past/' + id + '.json'), { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (p) { return Object.assign({}, e, p, { items: toItems(p) }); });
    }).catch(function () { return null; });
  }

  /* ---------- তালিকা ---------- */
  function render(app, path, q) {
    if (path[1] === 'view' && path[2]) return renderPaper(app, path[2], q || {});
    q = q || {};
    var tab = q.tab || 'model';
    app.innerHTML = '<h1>বিগত ও মডেল প্রশ্নপত্র</h1>' +
      '<p class="lead">পূর্ণাঙ্গ প্রশ্নপত্রে, নির্ধারিত সময়ে, পরীক্ষার মতো করে নিজেকে যাচাই করুন। প্রতিটি প্রশ্নপত্র শেষে বিষয়ভিত্তিক বিশ্লেষণ ও উত্তরপত্র পাবেন; ভুলগুলো পুনরাবৃত্তির তালিকায় উঠে যাবে।</p>' +
      '<div class="box key"><div class="t">' + icon('info') + 'বিগত প্রশ্নপত্র নিয়ে আমাদের নীতি</div>' +
      '<p style="margin:4px 0">ইন্টারনেটে “বিগত সালের প্রশ্ন” নামে যা ছড়িয়ে আছে, তার বড় অংশ পরীক্ষার্থীদের স্মৃতি থেকে লেখা, অসম্পূর্ণ, কিংবা ভুল উত্তরসহ প্রকাশিত; অনেক সংকলন আবার প্রকাশনা প্রতিষ্ঠানের স্বত্বাধীন। তাই এখানে কোনো ওয়েবসাইট থেকে প্রশ্ন নির্বিচারে তুলে আনা হয় না। যে প্রশ্নপত্রের উৎস নির্দিষ্ট করে বলা যায় — নিয়োগকারী প্রতিষ্ঠানের প্রকাশিত প্রশ্ন বা উত্তরমালা, কিংবা পরীক্ষার্থীর হাতে থাকা মূল প্রশ্নপত্র — এবং উত্তর মিলিয়ে দেখা হয়েছে, কেবল সেটিই “বিগত প্রশ্নপত্র” হিসেবে যুক্ত হয়।</p>' +
      '<p style="margin:4px 0 0">মডেল প্রশ্নপত্রগুলো প্রশ্নব্যাংক থেকে পদের প্রচলিত মানবণ্টন অনুসারে সাজানো। এগুলো প্রকৃত পরীক্ষার প্রশ্ন নয়, এবং সেভাবেই চিহ্নিত।</p></div>' +
      '<div class="tabs" id="tabs">' + [['model', 'মডেল প্রশ্নপত্র', POSTS.length * SETS], ['past', 'সংগৃহীত বিগত প্রশ্নপত্র', null], ['add', 'প্রশ্নপত্র যুক্ত করুন', -1]].map(function (t) {
        return '<button data-tab="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + (t[2] === -1 ? '' : ' <span class="chip gray" id="cnt-' + t[0] + '">' + (t[2] == null ? '…' : bn(t[2])) + '</span>') + '</button>';
      }).join('') + '</div><div id="pane"></div>';
    app.querySelector('#tabs').onclick = function (e) { var b = e.target.closest('[data-tab]'); if (b) location.hash = '#/past?tab=' + b.getAttribute('data-tab'); };
    var pane = app.querySelector('#pane');
    loadIndex().then(function (list) { var c = app.querySelector('#cnt-past'); if (c) c.textContent = bn(list.length + locals().length); });
    if (tab === 'past') renderPastList(pane, q);
    else if (tab === 'add') renderImport(pane);
    else renderModelList(pane);
  }

  function renderModelList(pane) {
    var sc = scores();
    pane.innerHTML = POSTS.map(function (p) {
      return '<div class="card"><div class="row" style="align-items:flex-start"><div style="flex:1;min-width:220px"><h3 style="margin:0">' + esc(p.name) + '</h3>' +
        '<div class="muted small">' + p.grade + ' গ্রেড · ' + bn(total(p)) + 'টি প্রশ্ন · ' + bn(p.time) + ' মিনিট</div>' +
        '<div class="small" style="margin-top:4px">' + distText(p.dist) + '</div></div><span class="chip purple">মডেল</span></div>' +
        '<div class="seg" style="margin-top:12px">' + Array.from({ length: SETS }, function (_, i) {
          var id = 'm-' + p.id + '-' + (i + 1), s = sc[id];
          return '<a class="chipbtn' + (s ? ' done' : '') + '" href="#/past/view/' + id + '">সেট ' + bn(i + 1) + (s ? ' · ' + bn(s.pct) + '%' : '') + '</a>';
        }).join('') + '</div></div>';
    }).join('') +
      '<p class="small muted">একই পদের দশটি সেটে কোনো প্রশ্ন দ্বিতীয়বার আসে না; ফলে দশটি সেট শেষ করলে সংশ্লিষ্ট বিষয়গুলোর উল্লেখযোগ্য অংশ একবার করে অনুশীলন হয়ে যায়।</p>';
  }

  function renderPastList(pane, q) {
    pane.innerHTML = '<div class="card muted">প্রশ্নপত্রের তালিকা আনা হচ্ছে…</div>';
    loadIndex().then(function (remote) {
      var loc = locals().map(function (x) { return Object.assign({ local: true, n: (x.questions || []).length }, x); });
      var all = loc.concat(remote);
      if (!all.length) {
        pane.innerHTML = '<div class="empty card">' + icon('pdf') + '<h3>এখনো কোনো যাচাইকৃত বিগত প্রশ্নপত্র যুক্ত হয়নি</h3>' +
          '<p>উৎস উল্লেখ করে যাচাই করা প্রশ্নপত্র যুক্ত হলে এখানে প্রতিষ্ঠান, পদ ও সাল অনুযায়ী দেখা যাবে। আপনার কাছে মূল প্রশ্নপত্র থাকলে নিজেই যুক্ত করে অনুশীলন করতে পারেন।</p>' +
          '<div class="row" style="justify-content:center"><a class="btn" href="#/past?tab=add">' + icon('pen') + 'প্রশ্নপত্র যুক্ত করুন</a><a class="btn ghost" href="#/past?tab=model">মডেল প্রশ্নপত্রে অনুশীলন</a></div></div>';
        return;
      }
      var years = {}; all.forEach(function (p) { var y = String(p.date || '').slice(0, 4); if (/^\d{4}$/.test(y)) years[y] = 1; });
      pane.innerHTML = '<div class="card"><div class="grid cols-3"><input class="input" id="pq" type="search" placeholder="প্রতিষ্ঠান বা পদের নাম" value="' + esc(q.q || '') + '">' +
        '<select class="input" id="py"><option value="">সব সাল</option>' + Object.keys(years).sort().reverse().map(function (y) { return '<option value="' + y + '">' + bn(y) + '</option>'; }).join('') + '</select></div></div>' +
        '<div class="card" id="plist"></div>';
      var sc = scores();
      function draw() {
        var t = GradeGuess.norm(pane.querySelector('#pq').value), y = pane.querySelector('#py').value;
        var list = all.filter(function (p) {
          if (y && String(p.date || '').slice(0, 4) !== y) return false;
          return !t || GradeGuess.norm([p.title, p.org, p.post].join(' ')).indexOf(t) !== -1;
        });
        pane.querySelector('#plist').innerHTML = list.length ? list.map(function (p) {
          var s = sc[p.id];
          return '<div class="paper-row"><span class="glyph sm" style="background:var(--blue)">' + icon('pdf') + '</span><div class="t"><b>' + esc(p.title) + '</b>' +
            '<span class="muted small">' + esc(p.org || '') + (p.post ? ' · ' + esc(p.post) : '') + (p.grade ? ' · ' + bn(p.grade) + ' গ্রেড' : '') + (p.date ? ' · ' + bn(p.date) : '') + ' · ' + bn(p.n || (p.questions || []).length) + 'টি প্রশ্ন</span>' +
            '<div class="row small" style="margin-top:4px">' + (p.local ? '<span class="chip gold">এই ডিভাইসে যুক্ত</span>' : '<span class="chip">যাচাইকৃত</span>') + (s ? '<span class="chip blue">আপনার ফল ' + bn(s.pct) + '%</span>' : '') + '</div></div>' +
            '<a class="btn sm" href="#/past/view/' + encodeURIComponent(p.id) + '">খুলুন</a>' + (p.local ? '<button class="btn ghost sm" data-del="' + esc(p.id) + '" title="এই ডিভাইস থেকে মুছুন">' + icon('x') + '</button>' : '') + '</div>';
        }).join('') : '<div class="empty">মেলে এমন প্রশ্নপত্র নেই।</div>';
      }
      pane.querySelector('#pq').oninput = draw;
      pane.querySelector('#py').onchange = draw;
      pane.querySelector('#plist').onclick = function (e) {
        var b = e.target.closest('[data-del]'); if (!b) return;
        if (!confirm('এই প্রশ্নপত্রটি এই ডিভাইস থেকে মুছে ফেলবেন? পরে ফিরিয়ে আনা যাবে না।')) return;
        removeLocal(b.getAttribute('data-del'));
        all = all.filter(function (x) { return x.id !== b.getAttribute('data-del'); });
        draw(); U.toast('প্রশ্নপত্রটি মুছে ফেলা হয়েছে');
      };
      draw();
    });
  }

  /* ---------- প্রশ্নপত্র যুক্ত করা ---------- */
  var SAMPLE = '# বিষয়: বাংলা\n' +
    'প্রশ্ন লিখুন | প্রথম বিকল্প | দ্বিতীয় বিকল্প | তৃতীয় বিকল্প | চতুর্থ বিকল্প | খ | ব্যাখ্যা (ইচ্ছা হলে)\n' +
    '# বিষয়: গণিত\n' +
    '১২-এর ২৫% কত? | ২ | ৩ | ৪ | ৬ | খ';
  function renderImport(pane) {
    var f = store.get('past_draft', {});
    pane.innerHTML = '<div class="card"><h3 style="margin-top:0">প্রশ্নপত্রের পরিচিতি</h3><div class="grid cols-3">' +
      field('title', 'শিরোনাম *', 'যেমন: অফিস সহকারী পদের লিখিত (MCQ) পরীক্ষা', f) +
      field('org', 'নিয়োগকারী প্রতিষ্ঠান *', 'যেমন: … অধিদপ্তর', f) +
      field('post', 'পদের নাম *', 'যেমন: অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক', f) +
      field('grade', 'গ্রেড', 'যেমন: ১৬', f) +
      field('date', 'পরীক্ষার তারিখ বা সাল *', 'যেমন: ২০২৩-০৫-১২', f) +
      field('time', 'সময় (মিনিট)', 'যেমন: ৭০', f) + '</div>' +
      '<div style="margin-top:10px">' + field('source', 'উৎস *', 'যেমন: প্রতিষ্ঠানের ওয়েবসাইটে প্রকাশিত উত্তরমালা (ঠিকানাসহ), বা পরীক্ষার্থীর কাছে থাকা মূল প্রশ্নপত্র', f) + '</div></div>' +
      '<div class="card"><h3 style="margin-top:0">প্রশ্ন</h3>' +
      '<p class="small">প্রতি লাইনে একটি প্রশ্ন। ঘরগুলো <b>|</b> চিহ্ন দিয়ে আলাদা করুন (এক্সেল বা গুগল শিট থেকে সরাসরি কপি করলে ট্যাবও চলবে): <span class="kbd">প্রশ্ন | ক | খ | গ | ঘ | সঠিক উত্তর | ব্যাখ্যা</span>। সঠিক উত্তর লিখুন ক/খ/গ/ঘ, a–d বা ১–৪ দিয়ে। বিষয় বদলাতে আলাদা লাইনে লিখুন <span class="kbd"># বিষয়: ইংরেজি</span>।</p>' +
      '<textarea class="input import-area" id="qt" spellcheck="false" placeholder="' + esc(SAMPLE) + '">' + esc(f.text || '') + '</textarea>' +
      '<div class="row" style="margin-top:10px"><button class="btn" id="chk">' + icon('check') + 'যাচাই করুন</button><span class="muted small">লেখা স্বয়ংক্রিয়ভাবে খসড়া হিসেবে থাকে।</span></div><div id="pv"></div></div>' +
      '<div class="card"><h3 style="margin-top:0">সবার জন্য প্রকাশ করতে চাইলে</h3><p class="small">“এই ডিভাইসে সংরক্ষণ” করলে প্রশ্নপত্রটি কেবল আপনার ব্রাউজারে থাকবে। ওয়েবসাইটের সব ব্যবহারকারীর জন্য যুক্ত করতে “JSON ফাইল নামান” চাপুন এবং ফাইলটি সার্ভারের <span class="kbd">public/past/</span> ফোল্ডারে রেখে <span class="kbd">node scripts/add-past-paper.js public/past/&lt;ফাইল&gt;.json</span> চালান; অথবা লেখা ফাইল থেকে সরাসরি <span class="kbd">node scripts/add-past-paper.js প্রশ্নপত্র.txt</span>। প্রকাশের আগে উৎস ও প্রতিটি উত্তর দ্বিতীয় কেউ মিলিয়ে দেখলে ভালো।</p></div>';
    var ta = pane.querySelector('#qt');
    function meta() {
      var m = {}; ['title', 'org', 'post', 'grade', 'date', 'time', 'source'].forEach(function (k) { m[k] = pane.querySelector('#f-' + k).value.trim(); });
      return m;
    }
    function draft() { var d = meta(); d.text = ta.value; store.set('past_draft', d); }
    pane.addEventListener('input', draft);
    pane.querySelector('#chk').onclick = function () {
      draft();
      var r = PastParse.parse(ta.value), m = meta();
      Object.keys(r.meta).forEach(function (k) { if (!m[k] && r.meta[k] != null) m[k] = String(r.meta[k]); });
      var paper = { title: m.title, org: m.org, post: m.post, grade: PastParse.parse('# grade: ' + m.grade).meta.grade || '', date: PastParse.parse('# date: ' + m.date).meta.date || '', time: PastParse.parse('# time: ' + m.time).meta.time || Math.max(10, r.questions.length), source: m.source, questions: r.questions };
      paper.id = PastParse.makeId(paper);
      var miss = PastParse.check(paper);
      var pv = pane.querySelector('#pv');
      pv.innerHTML = '<div class="notice-strip ' + (r.errors.length || miss.length ? '' : 'green') + '" style="margin-top:12px">' + icon(r.errors.length || miss.length ? 'info' : 'check') + '<div>' +
        '<b>' + bn(r.questions.length) + 'টি প্রশ্ন ঠিকভাবে পড়া গেছে।</b>' +
        (r.errors.length ? '<div>' + bn(r.errors.length) + 'টি লাইনে সমস্যা:</div><ul class="small" style="margin:4px 0">' + r.errors.slice(0, 12).map(function (x) { return '<li>লাইন ' + bn(x.line) + ': ' + esc(x.msg) + '</li>'; }).join('') + '</ul>' : '') +
        (miss.length ? '<div>যা এখনো দেওয়া হয়নি: ' + miss.join(', ') + '</div>' : '') + '</div></div>' +
        (r.questions.length ? '<h4>প্রথম কয়েকটি প্রশ্ন যেমন দেখাবে</h4><div class="card">' + toItems({ id: paper.id, questions: r.questions.slice(0, 5) }).map(function (x, i) { return Bank.qCard(x, i + 1, true); }).join('') + '</div>' : '') +
        (r.errors.length && r.questions.length ? '<p class="small muted">সমস্যাযুক্ত লাইনগুলো ঠিক করে আবার যাচাই করলে সংরক্ষণের সুযোগ আসবে, যাতে কোনো প্রশ্ন বাদ না পড়ে।</p>' : '') +
        (!miss.length && !r.errors.length && r.questions.length ? '<label class="row small" style="margin:12px 0;gap:8px;cursor:pointer"><input type="checkbox" id="ok"> আমি উৎসের সঙ্গে প্রশ্ন ও প্রতিটি উত্তর মিলিয়ে দেখেছি</label>' +
          '<div class="row"><button class="btn" id="save" disabled>' + icon('bookmark') + 'এই ডিভাইসে সংরক্ষণ</button><button class="btn ghost" id="dl" disabled>' + icon('pdf') + 'JSON ফাইল নামান</button></div>' : '');
      var ok = pv.querySelector('#ok');
      if (!ok) return;
      ok.onchange = function () { pv.querySelector('#save').disabled = pv.querySelector('#dl').disabled = !ok.checked; };
      pv.querySelector('#save').onclick = function () {
        paper.addedAt = Date.now();
        saveLocal(paper);
        store.set('past_draft', {});
        U.toast('প্রশ্নপত্রটি সংরক্ষিত হয়েছে');
        location.hash = '#/past/view/' + encodeURIComponent(paper.id);
      };
      pv.querySelector('#dl').onclick = function () {
        var out = Object.assign({}, paper); delete out.addedAt;
        var a = document.createElement('a');
        a.href = URL.createObjectURL(new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' }));
        a.download = paper.id + '.json';
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 2000);
      };
    };
  }
  function field(k, label, ph, f) {
    return '<div><label class="small" for="f-' + k + '"><b>' + label + '</b></label><input class="input" id="f-' + k + '" placeholder="' + esc(ph) + '" value="' + esc(f[k] || '') + '"></div>';
  }

  /* ---------- একটি প্রশ্নপত্র ---------- */
  function renderPaper(app, id, q) {
    id = decodeURIComponent(id);
    app.innerHTML = '<div class="card muted">প্রশ্নপত্র খোলা হচ্ছে…</div>';
    getPaper(id).then(function (p) {
      if (!p) { app.innerHTML = '<div class="empty card">' + icon('pdf') + '<p>প্রশ্নপত্রটি পাওয়া যায়নি।</p><a class="btn" href="#/past">সব প্রশ্নপত্র</a></div>'; return; }
      var show = !!q.ans, items = p.items, s = scores()[p.id];
      var back = p.model ? '#/past?tab=model' : '#/past?tab=past';
      document.title = p.title + ' — চাকরি খুঁজি';
      app.innerHTML = '<div class="row small no-print"><a href="' + back + '">' + icon('left') + 'সব প্রশ্নপত্র</a></div>' +
        '<div class="card" style="margin-top:8px"><div class="row">' + (p.model ? '<span class="chip purple">মডেল প্রশ্নপত্র — প্রকৃত পরীক্ষার প্রশ্ন নয়</span>' : p.local ? '<span class="chip gold">এই ডিভাইসে যুক্ত প্রশ্নপত্র</span>' : '<span class="chip">যাচাইকৃত বিগত প্রশ্নপত্র</span>') +
        (s ? '<span class="chip blue">সর্বশেষ ফল: ' + bn(s.c) + '/' + bn(s.n) + ' (' + bn(s.pct) + '%)</span>' : '') + '</div>' +
        '<h1 style="margin:10px 0 4px">' + esc(p.title) + '</h1><dl class="paper-meta">' +
        (p.org ? '<dt>প্রতিষ্ঠান</dt><dd>' + esc(p.org) + '</dd>' : '') +
        (p.post && !p.model ? '<dt>পদ</dt><dd>' + esc(p.post) + '</dd>' : '') +
        (p.grade ? '<dt>গ্রেড</dt><dd>' + bn(p.grade) + '</dd>' : '') +
        (p.date ? '<dt>পরীক্ষা</dt><dd>' + bn(p.date) + '</dd>' : '') +
        '<dt>প্রশ্ন ও সময়</dt><dd>' + bn(items.length) + 'টি প্রশ্ন · ' + bn(p.time || items.length) + ' মিনিট</dd>' +
        (p.dist ? '<dt>মানবণ্টন</dt><dd>' + distText(p.dist) + '</dd>' : '') +
        (p.source ? '<dt>উৎস</dt><dd>' + linkify(p.source) + '</dd>' : '') + '</dl>' +
        '<div class="row no-print" style="margin-top:14px"><select class="input" id="neg" style="width:auto" aria-label="নেতিবাচক নম্বর"><option value="0.25">প্রতি ভুলে ০.২৫ কর্তন</option><option value="0">কর্তন নেই</option><option value="0.5">প্রতি ভুলে ০.৫০ কর্তন</option></select>' +
        '<button class="btn" id="start">' + icon('test') + 'পরীক্ষা শুরু করুন</button>' +
        '<a class="btn ghost" href="#/past/view/' + encodeURIComponent(p.id) + (show ? '' : '?ans=1') + '">' + (show ? 'উত্তর লুকান' : 'উত্তরসহ দেখুন') + '</a>' +
        '<button class="btn ghost" id="print">মুদ্রণ</button></div></div>' +
        '<div class="card" id="ql">' + items.map(function (x, i) { return Bank.qCard(x, i + 1, show); }).join('') + '</div>';
      Bank.bindList(app.querySelector('#ql'), items);
      app.querySelector('#print').onclick = function () { window.print(); };
      app.querySelector('#start').onclick = function () {
        Prep.runExam(app, items, +app.querySelector('#neg').value, (p.time || items.length) * 60, {
          title: esc(p.title), againLabel: 'প্রশ্নপত্রে ফিরুন',
          again: function () { var h = '#/past/view/' + encodeURIComponent(p.id); if (location.hash !== h) location.hash = h; else renderPaper(app, p.id, {}); },
          onDone: function (r) { var S = scores(); S[p.id] = { c: r.c, w: r.w, n: r.n, pct: r.pct, t: Date.now() }; store.set('past_scores', S); }
        });
      };
    });
  }
  function linkify(s) {
    var m = String(s).match(/https?:\/\/[^\s]+/);
    if (!m) return esc(s);
    var i = s.indexOf(m[0]);
    return esc(s.slice(0, i)) + '<a href="' + esc(m[0]) + '" target="_blank" rel="noopener nofollow">' + esc(m[0]) + '</a>' + esc(s.slice(i + m[0].length));
  }

  window.Past = { render: render, POSTS: POSTS, modelPaper: modelPaper, loadIndex: loadIndex, paperSubjects: paperSubjects };
})();
