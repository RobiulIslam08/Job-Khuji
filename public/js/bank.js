/* ===================== প্রশ্নব্যাংক: প্রতিটি বিষয়ে ১০০০–৬০০০ প্রশ্ন ===================== */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;
  var PER = 20;

  function seen() { return store.get('bank_seen', {}); }
  function marks() { return store.get('bank_mark', {}); }
  function setSeen(id, ok) { var s = seen(); s[id] = ok ? 1 : 0; store.set('bank_seen', s); Prep.activity(); }
  function toggleMark(id) { var m = marks(); if (m[id]) delete m[id]; else m[id] = 1; store.set('bank_mark', m); return !!m[id]; }

  // প্রশ্নব্যাংক না খুলেই (দ্রুত) আইডি থেকে বিষয়ভিত্তিক হিসাব
  function subjectOfQ(id) {
    if (id.indexOf('qb:') === 0) return id.split(':')[1];
    var f = Prep.findLesson(id.split(':')[0]);
    return f ? f.s.id : null;
  }
  function tally() {
    var s = seen(), m = marks(), out = {};
    function get(k) { return out[k] = out[k] || { done: 0, right: 0, marked: 0 }; }
    Object.keys(s).forEach(function (id) { var k = subjectOfQ(id); if (!k) return; var o = get(k); o.done++; if (s[id]) o.right++; });
    Object.keys(m).forEach(function (id) { var k = subjectOfQ(id); if (k) get(k).marked++; });
    return out;
  }

  /* ---------- প্রথম পাতা ---------- */
  function renderHome(app, q) {
    if (q && q.q) return renderSearch(app, q.q);
    var ss = Prep.subjects(), t = tally(), tot = { done: 0, right: 0, marked: 0 }, N = 0;
    ss.forEach(function (s) { N += Prep.bankSize(s.id); var x = t[s.id]; if (x) { tot.done += x.done; tot.right += x.right; tot.marked += x.marked; } });
    app.innerHTML = '<h1>প্রশ্নব্যাংক</h1>' +
      '<p class="lead">নিয়োগ পরীক্ষায় যেসব তথ্য ও দক্ষতা বারবার যাচাই করা হয়, তার ভিত্তিতে প্রতিটি বিষয়ে এক হাজারটি করে প্রশ্ন অধ্যায় ধরে সাজানো। পড়ার মতো করে উত্তরসহ দেখা যায়, আবার উত্তর লুকিয়ে নিজেকে যাচাইও করা যায়; ভুল হওয়া প্রশ্ন নিজে থেকেই পুনরাবৃত্তির তালিকায় ওঠে।</p>' +
      '<div class="stats">' +
      '<div class="stat g"><b>' + bn(N) + '</b><span>মোট প্রশ্ন</span></div>' +
      '<div class="stat b"><b>' + bn(tot.done) + '</b><span>অনুশীলন করেছেন</span></div>' +
      '<div class="stat y"><b>' + (tot.done ? bn(Math.round(tot.right / tot.done * 100)) + '%' : '—') + '</b><span>সঠিক উত্তরের হার</span></div>' +
      '<div class="stat r"><b>' + bn(tot.marked) + '</b><span>চিহ্নিত প্রশ্ন</span></div></div>' +
      '<form class="search plain" id="bs" style="margin-top:14px"><input type="search" id="bq" placeholder="প্রশ্নব্যাংকে খুঁজুন, যেমন: বায়ুর চাপ, Affidavit, সমাস" aria-label="প্রশ্নব্যাংকে খুঁজুন"><button class="btn">' + icon('search') + '<span>খুঁজুন</span></button></form>' +
      '<div class="section-title"><h2>বিষয়সমূহ</h2></div>' +
      '<div class="grid cols-3">' + ss.map(function (s) {
        var x = t[s.id] || { done: 0, right: 0, marked: 0 }, n = Prep.bankSize(s.id), pct = n ? Math.round(x.right / n * 100) : 0;
        return '<a class="card subject-card" href="#/bank/' + s.id + '"><div class="row">' + Prep.glyph(s) + '<div style="flex:1;min-width:0"><h3>' + esc(s.name) + '</h3><div class="muted small">' + bn(n) + 'টি প্রশ্ন</div></div></div>' +
          '<div class="row small muted"><span>অনুশীলিত ' + bn(x.done) + ' · সঠিক ' + bn(x.right) + (x.marked ? ' · চিহ্নিত ' + bn(x.marked) : '') + '</span><span class="spacer"></span><b>' + bn(pct) + '%</b></div>' +
          '<div class="progress"><i style="width:' + pct + '%"></i></div></a>';
      }).join('') + '</div>' +
      '<div class="grid cols-3" style="margin-top:14px">' +
      tool('#/exam', 'test', 'সব বিষয় মিলিয়ে মডেল টেস্ট', 'প্রশ্নব্যাংক থেকে পদভিত্তিক প্রশ্নবিন্যাস; আগে না-দেখা প্রশ্ন অগ্রাধিকার পায়') +
      tool('#/past', 'pdf', 'বিগত ও মডেল প্রশ্নপত্র', 'পদ অনুযায়ী পূর্ণাঙ্গ প্রশ্নপত্রে অনুশীলন') +
      tool('#/revise', 'cards', 'ভুল প্রশ্নের পুনরাবৃত্তি', 'ভুল হওয়া প্রতিটি প্রশ্ন বিরতি দিয়ে আবার আসে') +
      '</div>' +
      '<div class="card" style="margin-top:16px"><h3>প্রশ্নগুলো কীভাবে তৈরি</h3>' +
      '<ul class="small"><li><b>পাঠের অনুশীলনী:</b> প্রতিটি পাঠের শেষে থাকা ব্যাখ্যাসহ প্রশ্ন।</li>' +
      '<li><b>যাচাইকৃত তথ্যছক:</b> সমার্থক ও বিপরীত শব্দ, বাগধারা, লেখক–গ্রন্থ, জেলা–বিভাগ, দেশ–রাজধানী–মুদ্রা, সংস্থার সদর দপ্তর, মৌলের প্রতীক, প্রশাসনিক পরিভাষা প্রভৃতি ছক থেকে দুই দিকেই প্রশ্ন; ভুল বিকল্প আসে একই ছকের অন্য সারি থেকে, তাই বিকল্পগুলো সমজাতীয় ও বিভ্রান্তিকর।</li>' +
      '<li><b>হিসাব করে তৈরি প্রশ্ন:</b> শতকরা, লাভ-ক্ষতি, সুদ, অনুপাত, গড়, সময় ও কাজ, ক্ষেত্রফল, তাপমাত্রা রূপান্তর, ওহমের সূত্র, সংখ্যাপদ্ধতি — মান হিসাব করে উত্তর নির্ধারিত, তাই উত্তর নির্ভুল।</li>' +
      '<li><b>নিয়মভিত্তিক প্রশ্ন:</b> বানান, কাল অনুযায়ী অনুবাদ, Right form of verb, সংখ্যা ও বর্ণ সিরিজ, সংকেত, দিক ও সম্পর্ক নির্ণয়।</li></ul>' +
      '<p class="small muted" style="margin:0">পরিবর্তনশীল তথ্য (পদাধিকারীর নাম, সাম্প্রতিক পরিসংখ্যান) পরীক্ষার আগে দাপ্তরিক উৎসে মিলিয়ে নিন। কোনো প্রশ্নে ত্রুটি চোখে পড়লে জানালে সংশোধন করা হবে।</p></div>';
    app.querySelector('#bs').onsubmit = function (e) { e.preventDefault(); var v = app.querySelector('#bq').value.trim(); if (v) location.hash = '#/bank?q=' + encodeURIComponent(v); };
  }
  function tool(h, ic, t, d) { return '<a class="card tool-card" href="' + h + '"><span class="ic">' + icon(ic) + '</span><span><b>' + t + '</b><span>' + d + '</span></span></a>'; }

  /* ---------- অনুসন্ধান ---------- */
  function plain(s) { return String(s).replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>'); }
  function search(text, limit) {
    var nq = GradeGuess.norm(text), raw = text.toLowerCase();
    if (nq.length < 2) return [];
    var hits = [];
    Prep.subjects().forEach(function (s) {
      Prep.allQuestions([s.id]).forEach(function (q) {
        if (q._n === undefined) { q._p = plain(q.q + ' ' + q.o.join(' ') + ' ' + (q.e || '')); q._n = GradeGuess.norm(q._p); }
        if (q._n.indexOf(nq) !== -1 || q._p.toLowerCase().indexOf(raw) !== -1) hits.push(q);
      });
    });
    return limit ? hits.slice(0, limit) : hits;
  }
  function renderSearch(app, text) {
    app.innerHTML = '<div class="row small"><a href="#/bank">' + icon('left') + 'প্রশ্নব্যাংক</a></div><h1>প্রশ্নব্যাংকে অনুসন্ধান</h1>' +
      '<form class="search plain" id="bs"><input type="search" id="bq" value="' + esc(text) + '" aria-label="প্রশ্নব্যাংকে খুঁজুন"><button class="btn">' + icon('search') + '<span>খুঁজুন</span></button></form><div id="res" style="margin-top:14px"><div class="card muted">খোঁজা হচ্ছে…</div></div>';
    app.querySelector('#bs').onsubmit = function (e) { e.preventDefault(); var v = app.querySelector('#bq').value.trim(); if (v) location.hash = '#/bank?q=' + encodeURIComponent(v); };
    setTimeout(function () {
      var all = search(text), list = all.slice(0, 60), res = app.querySelector('#res');
      if (!res) return;
      res.innerHTML = all.length ? '<p class="muted small">' + bn(all.length) + 'টি প্রশ্ন পাওয়া গেছে' + (all.length > 60 ? '; প্রথম ৬০টি দেখানো হলো' : '') + '।</p>' +
        '<div class="card">' + list.map(function (q, i) { return qCard(q, i + 1, true, true); }).join('') + '</div>'
        : '<div class="empty card">' + icon('search') + '<p>“' + esc(text) + '” লিখে কোনো প্রশ্ন পাওয়া যায়নি। বানান বদলে বা ছোট শব্দে চেষ্টা করুন।</p></div>';
      bindList(res, list);
    }, 30);
  }

  /* ---------- একটি প্রশ্নের কার্ড ---------- */
  function qCard(q, num, show, withSubject) {
    var s = seen(), m = marks(), st = q.id in s ? (s[q.id] ? '<span class="chip">আগে সঠিক</span>' : '<span class="chip red">আগে ভুল</span>') : '';
    var sub = withSubject ? Prep.subject(q.subject) : null;
    return '<div class="quiz-q bq" data-id="' + q.id + '"><div class="row" style="align-items:flex-start;flex-wrap:nowrap"><div class="qtext" style="flex:1">' + bn(num) + '. ' + q.q + '</div>' +
      '<button class="icon-btn mark' + (m[q.id] ? ' on' : '') + '" data-mark title="পরে দেখার জন্য চিহ্নিত করুন" aria-label="চিহ্নিত করুন" aria-pressed="' + (m[q.id] ? 'true' : 'false') + '">' + icon('bookmark') + '</button></div>' +
      '<div class="opts two">' + q.o.map(function (t, k) {
        return '<button class="opt' + (show && k === q.a ? ' right' : '') + '" data-k="' + k + '"' + (show ? ' disabled' : '') + '><span class="l">' + U.LETTERS[k] + '</span><span>' + t + '</span></button>';
      }).join('') + '</div>' +
      '<div class="explain' + (show && q.e ? '' : ' hide') + '">' + (q.e || '') + '</div>' +
      '<div class="row small muted" style="margin-top:6px">' + (sub ? '<a class="chip gray" href="#/bank/' + sub.id + '">' + esc(sub.name) + '</a>' : '') + '<span class="chip gray">' + esc(q.t) + '</span>' + st +
      (q.lesson ? '<a href="#/learn/' + q.lesson + '">সংশ্লিষ্ট পাঠ</a>' : '') + (window.Support ? '<span class="spacer"></span>' + Support.keep(q) : '') + '</div></div>';
  }
  function bindList(root, list) {
    var by = {}; list.forEach(function (q) { by[q.id] = q; });
    root.addEventListener('click', function (e) {
      var card = e.target.closest('.bq'); if (!card) return;
      var q = by[card.getAttribute('data-id')]; if (!q) return;
      if (e.target.closest('[data-mark]')) {
        var on = toggleMark(q.id), b = card.querySelector('[data-mark]');
        b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
        U.toast(on ? 'প্রশ্নটি চিহ্নিত হলো' : 'চিহ্ন তুলে নেওয়া হলো');
        return;
      }
      var o = e.target.closest('.opt'); if (!o || o.disabled) return;
      var k = +o.getAttribute('data-k'), ok = k === q.a;
      card.querySelectorAll('.opt').forEach(function (x, j) { x.disabled = true; if (j === q.a) x.classList.add('right'); });
      if (!ok) o.classList.add('wrong');
      if (window.Track) Track.record(q, ok, { pick: k, mode: 'bank' }); else { if (!ok) Prep.SRS.addWrong(q); setSeen(q.id, ok); }
      var ex = card.querySelector('.explain');
      if (q.e) { ex.classList.remove('hide'); ex.classList.toggle('bad', !ok); }
    });
  }

  /* ---------- বিষয়ের পাতা ---------- */
  function renderSubject(app, sid, q) {
    var s = Prep.subject(sid);
    if (!s) { app.innerHTML = '<div class="empty card">বিষয়টি পাওয়া যায়নি। <a href="#/bank">প্রশ্নব্যাংকে ফিরুন</a></div>'; return; }
    q = q || {};
    var all = Prep.allQuestions([sid]);
    var topics = window.QB ? QB.topics(sid) : [];
    var ti = q.t != null && q.t !== '' ? +q.t : -1;
    var f = q.f || 'all';
    var show = store.get('bank_show', true);
    var sn = seen(), mk = marks();
    var base = ti >= 0 && topics[ti] ? all.filter(function (x) { return x.t === topics[ti].t; }) : all;
    var list = base.filter(function (x) {
      if (f === 'new') return !(x.id in sn);
      if (f === 'wrong') return x.id in sn && !sn[x.id];
      if (f === 'mark') return !!mk[x.id];
      return true;
    });
    var pages = Math.max(1, Math.ceil(list.length / PER)), p = Math.min(pages, Math.max(1, +q.p || 1));
    var slice = list.slice((p - 1) * PER, p * PER);
    var cnt = { done: 0, right: 0, marked: 0 };
    all.forEach(function (x) { if (x.id in sn) { cnt.done++; if (sn[x.id]) cnt.right++; } if (mk[x.id]) cnt.marked++; });
    function link(o) {
      var t = 'ti' in o ? o.ti : ti, ff = o.f || f, pp = o.p || 1, parts = [];
      if (t >= 0) parts.push('t=' + t);
      if (ff !== 'all') parts.push('f=' + ff);
      if (pp > 1) parts.push('p=' + pp);
      return '#/bank/' + sid + (parts.length ? '?' + parts.join('&') : '');
    }
    app.innerHTML = '<div class="row small"><a href="#/bank">' + icon('left') + 'প্রশ্নব্যাংক</a></div>' +
      '<div class="row" style="margin:6px 0 4px">' + Prep.glyph(s) + '<div><h1 style="margin:0">' + esc(s.name) + '</h1><div class="muted small">' + bn(all.length) + 'টি প্রশ্ন · ' + bn(topics.length) + 'টি অধ্যায়/ধারা</div></div></div>' +
      '<div class="stats"><div class="stat b"><b>' + bn(cnt.done) + '</b><span>অনুশীলিত</span></div><div class="stat g"><b>' + bn(cnt.right) + '</b><span>সঠিক</span></div>' +
      '<div class="stat r"><b>' + bn(cnt.done - cnt.right) + '</b><span>ভুল</span></div><div class="stat y"><b>' + bn(all.length - cnt.done) + '</b><span>এখনো দেখেননি</span></div></div>' +
      '<div class="card" style="margin-top:14px"><h3 style="margin-top:0">সময় ধরে অনুশীলন</h3><div class="grid cols-4">' +
      '<div><label class="small"><b>প্রশ্নসংখ্যা</b></label><select class="input" id="pn"><option value="10">১০টি</option><option value="20" selected>২০টি</option><option value="50">৫০টি</option><option value="100">১০০টি</option></select></div>' +
      '<div><label class="small"><b>কোন প্রশ্ন</b></label><select class="input" id="pf"><option value="smart">না-দেখা ও ভুলগুলো আগে</option><option value="all">যেকোনো</option><option value="wrong">শুধু ভুল হওয়া</option><option value="mark">শুধু চিহ্নিত</option></select></div>' +
      '<div><label class="small"><b>নেতিবাচক নম্বর</b></label><select class="input" id="pneg"><option value="0">কর্তন নেই</option><option value="0.25">প্রতি ভুলে ০.২৫</option><option value="0.5">প্রতি ভুলে ০.৫০</option></select></div>' +
      '<div style="display:flex;align-items:flex-end"><button class="btn block" id="go">' + icon('test') + 'শুরু করুন</button></div></div>' +
      '<p class="small muted" style="margin:8px 0 0">' + (ti >= 0 && topics[ti] ? 'কেবল “' + esc(topics[ti].t) + '” অধ্যায় থেকে প্রশ্ন আসবে। ' : '') + 'প্রতি প্রশ্নে ৩৬ সেকেন্ড সময়।</p></div>' +
      '<div class="card"><h3 style="margin-top:0">অধ্যায়/ধারা</h3><div class="seg" id="tp"><a class="chipbtn' + (ti < 0 ? ' on' : '') + '" href="' + link({ ti: -1 }) + '">সব (' + bn(all.length) + ')</a>' +
      topics.map(function (t, i) { return '<a class="chipbtn' + (i === ti ? ' on' : '') + '" href="' + link({ ti: i }) + '">' + esc(t.t) + ' (' + bn(t.n) + ')</a>'; }).join('') + '</div></div>' +
      '<div class="row" style="margin:14px 0 8px"><div class="seg">' + [['all', 'সব'], ['new', 'না-দেখা'], ['wrong', 'ভুল হওয়া'], ['mark', 'চিহ্নিত']].map(function (x) {
        return '<a class="chipbtn' + (f === x[0] ? ' on' : '') + '" href="' + link({ f: x[0] }) + '">' + x[1] + '</a>';
      }).join('') + '</div><span class="spacer"></span><label class="small row" style="gap:6px;cursor:pointer"><input type="checkbox" id="sh"' + (show ? ' checked' : '') + '> উত্তর দেখান</label></div>' +
      (show ? '' : '<p class="small muted">উত্তর লুকানো আছে: বিকল্পে চাপ দিলে সঠিক উত্তর ও ব্যাখ্যা দেখা যাবে, ফলাফলও সংরক্ষিত হবে।</p>') +
      (slice.length ? '<div class="card" id="ql">' + slice.map(function (x, i) { return qCard(x, (p - 1) * PER + i + 1, show); }).join('') + '</div>' +
        pager(p, pages, function (n) { return link({ p: n }); })
        : '<div class="empty card">' + icon('check') + '<p>' + (f === 'wrong' ? 'এখানে কোনো ভুল হওয়া প্রশ্ন নেই।' : f === 'mark' ? 'এখনো কোনো প্রশ্ন চিহ্নিত করেননি; প্রশ্নের পাশের চিহ্নে চাপ দিয়ে রাখতে পারেন।' : f === 'new' ? 'এই অংশের সব প্রশ্ন অন্তত একবার অনুশীলন করেছেন।' : 'কোনো প্রশ্ন নেই।') + '</p></div>');
    var ql = app.querySelector('#ql'); if (ql) bindList(ql, slice);
    app.querySelector('#sh').onchange = function () { store.set('bank_show', this.checked); renderSubject(app, sid, q); };
    var pg = app.querySelector('#pg'); if (pg) pg.onchange = function () { location.hash = link({ p: +this.value }); };
    app.querySelector('#go').onclick = function () {
      var n = +app.querySelector('#pn').value, mode = app.querySelector('#pf').value, neg = +app.querySelector('#pneg').value;
      var s2 = seen(), m2 = marks(), pool = U.shuffle(base);
      if (mode === 'wrong') pool = pool.filter(function (x) { return x.id in s2 && !s2[x.id]; });
      else if (mode === 'mark') pool = pool.filter(function (x) { return m2[x.id]; });
      else if (mode === 'smart') pool = pool.map(function (x, i) { return { q: x, r: !(x.id in s2) ? 0 : s2[x.id] ? 2 : 1, i: i }; }).sort(function (a, b) { return a.r - b.r || a.i - b.i; }).map(function (x) { return x.q; });
      if (!pool.length) return U.toast(mode === 'wrong' ? 'ভুল হওয়া কোনো প্রশ্ন নেই' : 'চিহ্নিত কোনো প্রশ্ন নেই');
      var picked = pool.slice(0, n);
      Prep.runExam(app, U.shuffle(picked), neg, Math.max(60, Math.round(picked.length * 36)), {
        title: esc(s.name) + ' — অনুশীলন', noHistory: true, againLabel: 'আবার অনুশীলন', again: function () { renderSubject(app, sid, q); }
      });
    };
  }
  function pager(p, pages, href) {
    if (pages <= 1) return '';
    var opts = '';
    for (var i = 1; i <= pages; i++) opts += '<option value="' + i + '"' + (i === p ? ' selected' : '') + '>পাতা ' + bn(i) + '</option>';
    return '<div class="row" style="justify-content:center;margin-top:12px">' +
      (p > 1 ? '<a class="btn ghost sm" href="' + href(p - 1) + '">' + icon('left') + 'আগের</a>' : '<span class="btn ghost sm" aria-disabled="true" style="opacity:.45">' + icon('left') + 'আগের</span>') +
      '<select class="input" id="pg" style="width:auto" aria-label="পাতা বাছাই">' + opts + '</select><span class="muted small">/ ' + bn(pages) + '</span>' +
      (p < pages ? '<a class="btn ghost sm" href="' + href(p + 1) + '">পরের' + icon('right') + '</a>' : '<span class="btn ghost sm" aria-disabled="true" style="opacity:.45">পরের' + icon('right') + '</span>') + '</div>';
  }

  window.Bank = { renderHome: renderHome, renderSubject: renderSubject, search: search, qCard: qCard, bindList: bindList, tally: tally };
})();
