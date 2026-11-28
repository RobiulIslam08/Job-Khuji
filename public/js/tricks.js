/* ===================== মনে রাখার কৌশল: পাতা ===================== */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon;
  var T = window.TRICKS || { general: [], subjects: {} };

  function list(sid) { return sid ? (T.subjects[sid] || []) : T.general; }
  function count(sid) { return list(sid).length; }
  function total() { var n = T.general.length; Object.keys(T.subjects).forEach(function (k) { n += T.subjects[k].length; }); return n; }
  // ফ্ল্যাশকার্ডের আইডি: t:<বিষয় বা general>:<কৌশলের id>
  function cardId(sid, it) { return 't:' + (sid || 'general') + ':' + it.id; }
  function find(id) {
    var p = id.split(':'), sid = p[1], arr = sid === 'general' ? T.general : T.subjects[sid];
    var it = arr && arr.find(function (x) { return x.id === p[2]; });
    return it ? { sid: sid, it: it } : null;
  }

  function card(it, i, sid) {
    return '<article class="card trick" id="tr-' + it.id + '"><div class="trick-h"><span class="num">' + bn(i + 1) + '</span><h3>' + esc(it.t) + '</h3></div>' +
      (it.src ? '<div class="trick-src">' + icon('award') + '<span>' + esc(it.src) + '</span></div>' : '') +
      '<div class="lesson-body">' + it.b + '</div>' +
      '<div class="row trick-foot">' +
      (it.q ? '<button class="btn soft sm" data-chk="' + i + '">' + icon('brain') + 'নিজেকে যাচাই করুন</button>' : '') +
      (it.site ? '<a class="btn ghost sm" href="' + it.site[0] + '">' + esc(it.site[1]) + icon('right') + '</a>' : '') +
      '</div>' +
      (it.q ? '<div class="trick-q hide" data-q="' + i + '"><b>' + esc(it.q[0]) + '</b><p class="muted small" style="margin:6px 0">উত্তর মনে মনে বলে তারপর দেখুন।</p><button class="btn ghost sm" data-ans="' + i + '">উত্তর দেখুন</button><div class="explain hide">' + esc(it.q[1]) + '</div></div>' : '') +
      '</article>';
  }
  function bind(root, arr, sid) {
    root.addEventListener('click', function (e) {
      var c = e.target.closest('[data-chk]');
      if (c) { var box = root.querySelector('[data-q="' + c.getAttribute('data-chk') + '"]'); box.classList.toggle('hide'); return; }
      var a = e.target.closest('[data-ans]');
      if (a) { a.parentNode.querySelector('.explain').classList.remove('hide'); a.remove(); Prep.activity(); }
    });
    var add = root.querySelector('#addCards');
    if (add) add.onclick = function () {
      var d = Prep.SRS.data(), t = Prep.SRS.today(), n = 0;
      arr.forEach(function (it) { if (!it.q) return; var id = cardId(sid, it); if (!d[id]) { d[id] = { b: 1, due: t }; n++; } });
      Prep.SRS.save(d);
      U.toast(n ? bn(n) + 'টি কৌশল পুনরাবৃত্তির তালিকায় যুক্ত হলো' : 'এই কৌশলগুলো আগেই তালিকায় আছে');
    };
  }

  /* ---------- সব কৌশলের প্রথম পাতা ---------- */
  function renderHome(app) {
    var ss = Prep.subjects();
    app.innerHTML = '<h1>মনে রাখার কৌশল</h1>' +
      '<p class="lead">ভালো শিক্ষক কেবল পড়ান না, কীভাবে পড়লে মনে থাকে সেটিও শেখান। এখানে দুই ধরনের কৌশল সাজানো: প্রথমে সব বিষয়ে প্রযোজ্য পদ্ধতি — যেগুলো শিক্ষা-মনোবিজ্ঞানের গবেষণায় বারবার যাচাই হয়েছে এবং বিশ্বখ্যাত শিক্ষকেরা ব্যবহার করে এসেছেন — তারপর প্রতিটি বিষয়ের নিজস্ব স্মরণসূত্র, ছক ও ছোট ছোট কৌশল।</p>' +
      '<div class="stats"><div class="stat g"><b>' + bn(total()) + '</b><span>মোট কৌশল</span></div><div class="stat b"><b>' + bn(T.general.length) + '</b><span>সব বিষয়ের পদ্ধতি</span></div>' +
      '<div class="stat y"><b>' + bn(Object.keys(T.subjects).length) + '</b><span>বিষয়ভিত্তিক সংকলন</span></div><a class="stat r" href="#/revise"><b>' + bn(Prep.SRS.dueCount()) + '</b><span>আজ পুনরাবৃত্তির কার্ড</span></a></div>' +
      '<div class="section-title"><h2>বিষয় অনুযায়ী কৌশল</h2></div>' +
      '<div class="grid cols-3">' + ss.filter(function (s) { return count(s.id); }).map(function (s) {
        return '<a class="card subject-card" href="#/tricks/' + s.id + '"><div class="row">' + Prep.glyph(s) + '<div style="flex:1;min-width:0"><h3>' + esc(s.name) + '</h3><div class="muted small">' + bn(count(s.id)) + 'টি কৌশল ও স্মরণসূত্র</div></div>' + icon('right') + '</div></a>';
      }).join('') + '</div>' +
      '<div class="box key" style="margin-top:18px"><div class="t">' + icon('award') + 'কোন কৌশল কতটা কার্যকর</div>' +
      '<p style="margin:4px 0">২০১৩ সালে মনোবিজ্ঞানী জন ডানলস্কি ও সহকর্মীরা শত শত গবেষণা পর্যালোচনা করে দশটি জনপ্রিয় পড়ার কৌশলের কার্যকারিতা যাচাই করেন। সর্বোচ্চ মান পায় মাত্র দুটি: <b>নিজেকে পরীক্ষা করা</b> ও <b>বিরতি দিয়ে পুনরাবৃত্তি</b>। মাঝারি মান পায় “কেন” প্রশ্ন করে পড়া, নিজেকে ব্যাখ্যা করা ও মিশ্র অনুশীলন। অথচ সবচেয়ে প্রচলিত অভ্যাস — বারবার পড়া আর দাগ টানা — কম কার্যকর বলে চিহ্নিত হয়।</p>' +
      '<p style="margin:4px 0 0">তাই এই ওয়েবসাইটের মূল কাঠামো ওই দুই কৌশলের ওপর দাঁড়ানো; স্মরণসূত্র ও ছবি তালিকা মনে রাখার সহায়ক মাত্র।</p></div>' +
      '<div class="card" style="margin-top:12px"><h3 style="margin-top:0">একটি আদর্শ পড়ার দিন</h3>' +
      H.tbl(['সময়', 'কাজ', 'কৌশল'], [
        ['প্রথম ২৫ মিনিট', 'আগের দিনের পড়া ও ফ্ল্যাশকার্ড', 'বিরতিপূর্ণ পুনরাবৃত্তি'],
        ['পরের ২ × ২৫ মিনিট', 'একটি নতুন পাঠ: চোখ বুলানো, প্রশ্ন বানানো, পড়া', 'SQ3R, পোমোডোরো'],
        ['পাঠ শেষে ১০ মিনিট', 'বই বন্ধ করে যা মনে আছে লেখা; তারপর অনুশীলনী', 'সক্রিয় স্মরণ'],
        ['২৫ মিনিট', 'প্রশ্নব্যাংক বা মডেল টেস্ট — কয়েকটি বিষয় মিশিয়ে', 'মিশ্র অনুশীলন'],
        ['শেষ ১০ মিনিট', 'ভুলগুলো খাতায় তোলা; কাউকে একটি বিষয় বুঝিয়ে বলা', 'ভুলের খাতা, অন্যকে শেখানো']
      ]) + '<p class="small muted" style="margin:6px 0 0">মোট আড়াই ঘণ্টার কম। প্রতিদিন নিয়মিত থাকাই আসল শক্তি; এক দিনে ছয় ঘণ্টা পড়ে পরের তিন দিন বিরতির চেয়ে এটি অনেক বেশি ফলপ্রসূ।</p></div>' +
      '<div class="section-title"><h2>সব বিষয়ে প্রযোজ্য পদ্ধতি</h2><button class="btn ghost sm" id="addCards">' + icon('cards') + 'প্রশ্নগুলো ফ্ল্যাশকার্ডে যুক্ত করুন</button></div>' +
      '<div id="tl">' + T.general.map(function (it, i) { return card(it, i, null); }).join('') + '</div>';
    bind(app, T.general, null);
  }

  /* ---------- একটি বিষয়ের কৌশল ---------- */
  function renderSubject(app, sid) {
    var s = Prep.subject(sid), arr = list(sid);
    if (!s || !arr.length) { app.innerHTML = '<div class="empty card">এই বিষয়ের কৌশল পাওয়া যায়নি। <a href="#/tricks">সব কৌশল</a></div>'; return; }
    app.innerHTML = '<div class="breadcrumb"><a href="#/tricks">মনে রাখার কৌশল</a> › ' + esc(s.name) + '</div>' +
      '<div class="row">' + Prep.glyph(s) + '<div><h1 style="margin:0">' + esc(s.name) + ': মনে রাখার কৌশল</h1><div class="muted">' + bn(arr.length) + 'টি স্মরণসূত্র, ছক ও পরীক্ষিত কৌশল</div></div></div>' +
      '<div class="card" style="margin:14px 0"><div class="row small"><span>প্রতিটি কৌশলের নিচে “নিজেকে যাচাই করুন” — পড়ার পরপরই নিজেকে প্রশ্ন করলে সূত্রটি দ্বিগুণ দৃঢ় হয়।</span><span class="spacer"></span>' +
      '<button class="btn sm" id="addCards">' + icon('cards') + 'ফ্ল্যাশকার্ডে যুক্ত করুন</button><a class="btn sm ghost" href="#/prep/' + sid + '">পাঠসমূহ</a><a class="btn sm ghost" href="#/bank/' + sid + '">প্রশ্নব্যাংক</a></div></div>' +
      '<nav class="card trick-toc"><b>সূচি</b><ol>' + arr.map(function (it) { return '<li><a href="#/tricks/' + sid + '" data-go="tr-' + it.id + '">' + esc(it.t) + '</a></li>'; }).join('') + '</ol></nav>' +
      arr.map(function (it, i) { return card(it, i, sid); }).join('') +
      '<div class="card center" style="margin-top:12px"><p style="margin-top:0">সব বিষয়ে প্রযোজ্য পদ্ধতিগুলো — সক্রিয় স্মরণ, বিরতিপূর্ণ পুনরাবৃত্তি, স্মৃতিপ্রাসাদ, ফাইনম্যান কৌশল — একসঙ্গে দেখুন।</p><a class="btn" href="#/tricks">সব বিষয়ের পদ্ধতি</a></div>';
    app.querySelector('.trick-toc').addEventListener('click', function (e) {
      var a = e.target.closest('[data-go]'); if (!a) return;
      e.preventDefault();
      var el = document.getElementById(a.getAttribute('data-go'));
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior: 'smooth' });
    });
    bind(app, arr, sid);
  }

  // প্রথম পাতার জন্য প্রতিদিন একটি কৌশল (দিন অনুযায়ী পালাক্রমে)
  function ofTheDay() {
    var all = T.general.map(function (it) { return { sid: null, it: it }; });
    Object.keys(T.subjects).forEach(function (k) { T.subjects[k].forEach(function (it) { all.push({ sid: k, it: it }); }); });
    if (!all.length) return null;
    var x = all[(U.dayNumber(Date.now()) * 7) % all.length];
    return { t: x.it.t, sid: x.sid, href: x.sid ? '#/tricks/' + x.sid : '#/tricks', q: x.it.q };
  }

  // খোঁজার জন্য সরল লেখা
  function search(text) {
    var nq = GradeGuess.norm(text); if (nq.length < 2) return [];
    var out = [];
    function test(sid, it) { var p = (it.t + ' ' + it.b).replace(/<[^>]+>/g, ' '); if (GradeGuess.norm(p).indexOf(nq) !== -1) out.push({ sid: sid, it: it }); }
    T.general.forEach(function (it) { test(null, it); });
    Object.keys(T.subjects).forEach(function (k) { T.subjects[k].forEach(function (it) { test(k, it); }); });
    return out;
  }

  window.Tricks = { renderHome: renderHome, renderSubject: renderSubject, count: count, total: total, find: find, cardId: cardId, ofTheDay: ofTheDay, search: search };
})();
