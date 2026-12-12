/* ===================== রিভিশন: ভুলের খাতা, নোট ও হাইলাইট, এক পাতার সারসংক্ষেপ, শেষ মুহূর্তের মোড ===================== */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;
  function sname(sid) { var m = sid && Packs.meta(sid); return m ? m.name : 'সাধারণ'; }
  function scolor(sid) { var m = sid && Packs.meta(sid); return m ? m.color : 'var(--muted)'; }
  function ltitle(lid) {
    if (!lid) return '';
    var sid = Packs.lessonSubject(lid), m = sid && Packs.meta(sid), l = m && m.lessons.find(function (x) { return x.id === lid; });
    return l ? l.title : '';
  }
  function nl(s) { return esc(s).replace(/\n/g, '<br>'); }
  function chips(name, list, cur) {
    return '<div class="track-tabs" data-f="' + name + '">' + list.map(function (x) { return '<button class="' + (String(cur) === String(x[0]) ? 'on' : '') + '" data-v="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>';
  }
  function go(base, q) { var s = Object.keys(q).filter(function (k) { return q[k] !== '' && q[k] != null; }).map(function (k) { return k + '=' + encodeURIComponent(q[k]); }).join('&'); location.hash = base + (s ? '?' + s : ''); }

  /* =============== ভুলের খাতা =============== */
  function mistakeList() { var M = Track.mistakes(); return Object.keys(M).map(function (id) { return Object.assign({ id: id }, M[id]); }); }
  function asQuestion(m) { return m.o && m.o.length ? { id: m.id, q: m.q, o: m.o, a: m.a, e: m.e, subject: m.subject, lesson: m.lesson, t: m.t } : null; }
  function retestSet(list, n) {
    return list.filter(function (m) { return !m.done && m.o; })
      .sort(function (a, b) { return (b.n - a.n) || ((a.l || 0) - (b.l || 0)); })
      .slice(0, n).map(asQuestion).filter(Boolean);
  }
  function renderMistakes(app, q) {
    q = q || {};
    var st = q.st || 'open', sid = q.s || '', why = q.w || '', all = mistakeList();
    var open = all.filter(function (m) { return !m.done; }), solved = all.length - open.length;
    var t0 = U.dayNumber(Date.now()), newToday = open.filter(function (m) { return U.dayNumber(m.f || 0) === t0; }).length;
    var list = all.filter(function (m) {
      if (st === 'open' && m.done) return false; if (st === 'done' && !m.done) return false;
      if (sid && m.subject !== sid) return false; if (why && (m.why || '') !== (why === 'none' ? '' : why)) return false;
      return true;
    }).sort(function (a, b) { return st === 'done' ? (b.done - a.done) : ((b.l || 0) - (a.l || 0)); });
    var subs = {}; all.forEach(function (m) { if (m.subject) subs[m.subject] = (subs[m.subject] || 0) + (m.done ? 0 : 1); });
    var whyCnt = {}; open.forEach(function (m) { if (m.why) whyCnt[m.why] = (whyCnt[m.why] || 0) + 1; });
    var top = Object.keys(whyCnt).sort(function (a, b) { return whyCnt[b] - whyCnt[a]; })[0];
    var ADV = { unknown: 'বেশির ভাগ ভুল “জানতাম না” — নতুন পাঠ পড়ায় বেশি সময় দিন।', forgot: 'বেশির ভাগ ভুল “ভুলে গিয়েছিলাম” — প্রতিদিনের রিভিশন-কার্ড বাদ দেবেন না।', careless: 'বেশির ভাগ ভুল “অসাবধানতা” — প্রশ্নের “না”, “নয়”, “ভুল কোনটি” শব্দগুলো দাগিয়ে পড়ুন।', confused: 'বেশির ভাগ ভুল “দুটো গুলিয়েছি” — মিলিয়ে পড়ার জন্য পাঠের তুলনামূলক ছক ব্যবহার করুন।' };
    var page = +(q.p || 1), PER = 25;
    app.innerHTML = '<div class="hub-head"><div><h1>ভুলের খাতা</h1><p>প্রতিটি ভুল নিজে থেকেই এখানে জমা হয়। আলাদা দিনে ৩ বার সঠিক হলে ভুলটি “শোধরানো” হিসেবে চিহ্নিত হয়।</p></div></div>' +
      '<div class="kpis"><div class="kpi"><b>' + bn(open.length) + '</b><span>শোধরানো বাকি</span></div><div class="kpi"><b>' + bn(solved) + '</b><span>শোধরানো হয়েছে</span></div><div class="kpi"><b>' + bn(newToday) + '</b><span>আজকের নতুন ভুল</span></div></div>' +
      (open.length ? '<div class="card goal-card" style="margin-top:12px"><div style="flex:1"><h3 style="margin:0 0 4px">শুধু ভুলগুলো দিয়ে পরীক্ষা</h3><p class="small muted" style="margin:0">যেগুলো সবচেয়ে বেশিবার ভুল হয়েছে, আগে সেগুলো। ' + (top ? ADV[top] : 'ভুলের কারণ বাছাই করলে কোথায় দুর্বলতা, তা বোঝা সহজ হবে।') + '</p></div><button class="btn" id="retest">' + icon('repeat') + bn(Math.min(20, retestSet(open, 20).length)) + 'টি প্রশ্ন</button></div>' : '') +
      chips('st', [['open', 'শোধরানো বাকি'], ['done', 'শোধরানো'], ['all', 'সব']], st) +
      '<div class="row" style="margin:6px 0 12px"><select class="input" id="fs" style="width:auto"><option value="">সব বিষয়</option>' + Object.keys(subs).map(function (k) { return '<option value="' + k + '"' + (k === sid ? ' selected' : '') + '>' + esc(sname(k)) + ' (' + bn(subs[k]) + ')</option>'; }).join('') + '</select>' +
      '<select class="input" id="fw" style="width:auto"><option value="">সব কারণ</option>' + Object.keys(Track.WHY).map(function (k) { return '<option value="' + k + '"' + (k === why ? ' selected' : '') + '>' + Track.WHY[k] + '</option>'; }).join('') + '<option value="none"' + (why === 'none' ? ' selected' : '') + '>কারণ বাছাই হয়নি</option></select></div>' +
      (list.length ? list.slice(0, page * PER).map(item).join('') + (list.length > page * PER ? '<div class="center"><button class="btn ghost" id="more">আরও দেখুন (' + bn(list.length - page * PER) + ')</button></div>' : '')
        : '<div class="empty card">' + UI.doyel() + '<p>' + (all.length ? 'এই ছাঁকনিতে কোনো ভুল নেই।' : 'এখনো কোনো ভুল জমা হয়নি। অনুশীলনী বা মডেল টেস্ট দিলে ভুলগুলো এখানে আসবে — ভুল থেকেই সবচেয়ে বেশি শেখা হয়!') + '</p><a class="btn" href="#/practice">অনুশীলন শুরু করুন</a></div>');

    function item(m) {
      var opts = m.o ? '<div class="opts two">' + m.o.map(function (t, k) { return '<div class="opt ' + (k === m.a ? 'right' : k === m.my ? 'wrong' : '') + '"><span class="l">' + U.LETTERS[k] + '</span><span>' + t + '</span></div>'; }).join('') + '</div>'
        : '<div class="explain"><b>সঠিক উত্তর:</b> ' + m.ans + '</div>';
      var dots = '<span class="okdots" title="আলাদা দিনে সঠিক: ' + bn(m.ok || 0) + '/৩">' + [0, 1, 2].map(function (i) { return '<i class="' + (i < (m.ok || 0) ? 'on' : '') + '"></i>'; }).join('') + '</span>';
      return '<div class="card mk" data-id="' + esc(m.id) + '" style="border-left:4px solid ' + scolor(m.subject) + '">' +
        '<div class="row small muted"><span>' + esc(sname(m.subject)) + (m.t ? ' · ' + esc(m.t) : '') + '</span><span class="spacer"></span>' + (m.done ? '<span class="chip">শোধরানো ✓</span>' : '<span class="chip red">' + bn(m.n || 1) + ' বার ভুল</span>' + dots) + '</div>' +
        '<div class="qtext" style="margin:8px 0">' + m.q + '</div>' + opts +
        (m.e ? '<div class="explain">' + m.e + '</div>' : '') +
        (!m.done ? '<div class="why-row"><span class="small muted">ভুলের কারণ:</span>' + Object.keys(Track.WHY).map(function (k) { return '<button class="mini-chip' + (m.why === k ? ' on' : '') + '" data-why="' + k + '">' + Track.WHY[k] + '</button>'; }).join('') + '</div>' : '') +
        '<div class="row" style="margin-top:8px">' + (m.lesson ? '<a class="btn sm soft" href="#/learn/' + m.lesson + '">' + icon('book') + 'পাঠটি পড়ুন</a>' : '') +
        '<button class="btn sm ghost" data-note>' + icon('note') + 'নোট</button>' + (window.Support ? '<button class="btn sm ghost" data-report>' + icon('flag') + 'ভুল আছে?</button>' : '') +
        '<span class="spacer"></span><button class="btn sm ghost" data-del title="খাতা থেকে সরান">সরান</button></div></div>';
    }
    app.querySelectorAll('[data-f="st"] button').forEach(function (b) { b.onclick = function () { go('#/mistakes', { st: b.getAttribute('data-v'), s: sid, w: why }); }; });
    app.querySelector('#fs').onchange = function () { go('#/mistakes', { st: st, s: this.value, w: why }); };
    app.querySelector('#fw').onchange = function () { go('#/mistakes', { st: st, s: sid, w: this.value }); };
    var more = app.querySelector('#more'); if (more) more.onclick = function () { go('#/mistakes', { st: st, s: sid, w: why, p: page + 1 }); };
    var rt = app.querySelector('#retest');
    if (rt) rt.onclick = function () {
      var qs = U.shuffle(retestSet(sid ? open.filter(function (m) { return m.subject === sid; }) : open, 20));
      if (!qs.length) return U.toast('এই ছাঁকনিতে পরীক্ষার মতো প্রশ্ন নেই');
      Prep.runExam(app, qs, 0, qs.length * 45, { title: 'ভুলের খাতা থেকে পরীক্ষা', mode: 'mistakes', noHistory: true, againHref: '#/mistakes', againLabel: 'ভুলের খাতায় ফিরুন' });
    };
    app.onclick = function (e) {
      var card = e.target.closest('.mk'); if (!card) return;
      var id = card.getAttribute('data-id'), M = Track.mistakes(), m = M[id];
      var w = e.target.closest('[data-why]');
      if (w) { var v = w.getAttribute('data-why'); Track.setWhy(id, m.why === v ? '' : v); card.querySelectorAll('[data-why]').forEach(function (x) { x.classList.toggle('on', x === w && m.why !== v); }); return; }
      if (e.target.closest('[data-del]')) { Track.removeMistake(id); card.remove(); U.toast('খাতা থেকে সরানো হলো'); return; }
      if (e.target.closest('[data-note]')) { Reader.noteSheet({ id: 'q:' + id, qid: id, lid: m.lesson, sid: m.subject, title: String(m.q).replace(/<[^>]+>/g, '').slice(0, 90) }); return; }
      if (e.target.closest('[data-report]')) { var mq = Object.assign({ id: id }, m); Support.report(asQuestion(mq) || { id: id, q: m.q, subject: m.subject, lesson: m.lesson }); }
    };
  }

  /* =============== নোট ও হাইলাইট =============== */
  var HLN = ['', 'হলুদ', 'সবুজ', 'নীল', 'গোলাপি'];
  function notes() { var N = store.get('notes', {}); return Object.keys(N).map(function (id) { return Object.assign({ id: id }, N[id]); }).sort(function (a, b) { return (b.u || 0) - (a.u || 0); }); }
  function hls() { var A = store.get('hl', {}); return Object.keys(A).map(function (id) { return Object.assign({ id: id }, A[id]); }).sort(function (a, b) { return (b.t || 0) - (a.t || 0); }); }
  function renderNotes(app, q) {
    q = q || {};
    var tab = q.tab || 'notes', N = notes(), A = hls(), term = (q.q || '').trim(), tag = q.tag || '', col = +(q.c || 0);
    var tags = {}; N.forEach(function (n) { (n.tags || []).forEach(function (t) { tags[t] = (tags[t] || 0) + 1; }); });
    var html = '<div class="hub-head"><div><h1>আমার নোট ও হাইলাইট</h1><p>পাঠ পড়ার সময় লেখা বাছাই করলে হাইলাইট হয়; পাঠ বা প্রশ্নে নিজের নোট লিখে রাখা যায়। সব কেবল এই ফোনে থাকে।</p></div></div>' +
      chips('tab', [['notes', 'নোট (' + bn(N.length) + ')'], ['hl', 'হাইলাইট (' + bn(A.length) + ')'], ['sheet', 'আমার রিভিশন শিট']], tab);
    if (tab === 'notes') {
      var list = N.filter(function (n) { return (!tag || (n.tags || []).indexOf(tag) !== -1) && (!term || (n.text + ' ' + n.title).toLowerCase().indexOf(term.toLowerCase()) !== -1); });
      html += '<div class="row" style="margin:6px 0 10px"><input class="input" id="nq" placeholder="নোটে খুঁজুন…" value="' + esc(term) + '" style="flex:1;min-width:160px"></div>' +
        (Object.keys(tags).length ? '<div class="row" style="margin-bottom:10px">' + Object.keys(tags).map(function (t) { return '<button class="mini-chip' + (t === tag ? ' on' : '') + '" data-tag="' + esc(t) + '">#' + esc(t) + ' (' + bn(tags[t]) + ')</button>'; }).join('') + '</div>' : '') +
        (list.length ? list.map(function (n) {
          var href = n.lid ? '#/learn/' + n.lid : n.qid ? '#/mistakes' : '';
          return '<div class="card note-card" data-id="' + esc(n.id) + '"><div class="row small muted"><span>' + esc(sname(n.sid)) + (n.qid ? ' · প্রশ্নের নোট' : '') + '</span><span class="spacer"></span><span>' + U.fmtDate(n.u || n.t) + '</span></div>' +
            '<h3 style="margin:6px 0">' + (href ? '<a href="' + href + '">' + esc(n.title || ltitle(n.lid)) + '</a>' : esc(n.title)) + '</h3><div class="note-text">' + nl(n.text) + '</div>' +
            ((n.tags || []).length ? '<div class="small" style="margin-top:6px">' + n.tags.map(function (t) { return '<span class="chip gray">#' + esc(t) + '</span>'; }).join(' ') + '</div>' : '') +
            '<div class="row" style="margin-top:8px"><button class="btn sm ghost" data-edit>' + icon('pen') + 'সম্পাদনা</button><button class="btn sm ghost" data-del>মুছুন</button></div></div>';
        }).join('') : '<div class="empty card">' + UI.doyel() + '<p>' + (N.length ? 'মেলে এমন কোনো নোট নেই।' : 'এখনো কোনো নোট নেই। যেকোনো পাঠের ওপরের “নোট” বোতাম বা ভুলের খাতার প্রশ্নে “নোট” চাপুন।') + '</p></div>');
    } else if (tab === 'hl') {
      var hl = A.filter(function (h) { return !col || h.c === col; }), by = {};
      hl.forEach(function (h) { (by[h.lid] = by[h.lid] || []).push(h); });
      html += '<div class="row" style="margin:6px 0 12px"><span class="small muted">রং:</span><button class="mini-chip' + (!col ? ' on' : '') + '" data-col="0">সব</button>' + [1, 2, 3, 4].map(function (c) { return '<button class="mini-chip' + (col === c ? ' on' : '') + '" data-col="' + c + '"><mark class="hlc c' + c + '">' + HLN[c] + '</mark></button>'; }).join('') + '</div>' +
        (hl.length ? Object.keys(by).map(function (lid) {
          var h0 = by[lid][0];
          return '<div class="card"><div class="small muted">' + esc(sname(h0.sid)) + '</div><h3 style="margin:4px 0 10px"><a href="#/learn/' + lid + '">' + esc(h0.title || ltitle(lid)) + '</a></h3>' +
            by[lid].map(function (h) { return '<div class="hl-row" data-h="' + h.id + '"><mark class="hlc c' + h.c + (h.note ? ' noted' : '') + '">' + esc(h.text) + '</mark>' + (h.note ? '<div class="small muted" style="margin-top:4px">' + icon('note') + ' ' + nl(h.note) + '</div>' : '') + '</div>'; }).join('') + '</div>';
        }).join('') : '<div class="empty card">' + UI.doyel() + '<p>' + (A.length ? 'এই রঙের কোনো হাইলাইট নেই।' : 'এখনো কিছু হাইলাইট করেননি। পাঠ পড়ার সময় গুরুত্বপূর্ণ লাইনটি আঙুল চেপে বাছাই করুন — রং বাছাইয়ের বোতাম আসবে।') + '</p></div>');
    } else {
      var bySub = {};
      A.forEach(function (h) { var s = h.sid || '_'; bySub[s] = bySub[s] || {}; (bySub[s][h.lid] = bySub[s][h.lid] || { t: h.title, h: [], n: null }).h.push(h); });
      N.forEach(function (n) { if (!n.lid || n.qid) return; var s = n.sid || '_'; bySub[s] = bySub[s] || {}; (bySub[s][n.lid] = bySub[s][n.lid] || { t: n.title, h: [], n: null }).n = n; });
      var empty = !Object.keys(bySub).length;
      html += '<div class="row no-print" style="margin:6px 0 12px"><button class="btn" id="pr">' + icon('download') + 'প্রিন্ট / PDF</button><button class="btn ghost" id="tx">টেক্সট ফাইল নামান</button></div>' +
        (empty ? '<div class="empty card">' + UI.doyel() + '<p>হাইলাইট ও পাঠের নোট জমলে এখানে বিষয় ধরে সাজানো আপনার নিজের রিভিশন শিট তৈরি হবে।</p></div>' :
          '<div class="card print-sheet" id="mysheet"><h2 style="margin-top:0">আমার রিভিশন শিট</h2><p class="small muted">তৈরি: ' + U.fmtDate(Date.now()) + ' · চাকরি খুঁজি</p>' + Object.keys(bySub).map(function (s) {
            return '<h3 style="color:' + scolor(s) + '">' + esc(sname(s === '_' ? null : s)) + '</h3>' + Object.keys(bySub[s]).map(function (lid) {
              var x = bySub[s][lid];
              return '<div style="margin:0 0 12px"><b>' + esc(x.t || ltitle(lid)) + '</b><ul style="margin:4px 0">' + x.h.map(function (h) { return '<li>' + esc(h.text) + (h.note ? ' <i class="muted">— ' + esc(h.note) + '</i>' : '') + '</li>'; }).join('') + (x.n ? '<li><i>নোট:</i> ' + nl(x.n.text) + '</li>' : '') + '</ul></div>';
            }).join('');
          }).join('') + '</div>');
    }
    app.innerHTML = html;
    app.querySelectorAll('[data-f="tab"] button').forEach(function (b) { b.onclick = function () { go('#/notes', { tab: b.getAttribute('data-v') }); }; });
    var nq = app.querySelector('#nq'), nqT = null;
    if (nq) nq.oninput = function () { clearTimeout(nqT); var v = this.value; nqT = setTimeout(function () { go('#/notes', { tab: 'notes', q: v, tag: tag }); }, 500); };
    if (nq && term) { nq.focus(); nq.setSelectionRange(term.length, term.length); }
    var pr = app.querySelector('#pr'); if (pr) pr.onclick = function () { window.print(); };
    var tx = app.querySelector('#tx');
    if (tx) tx.onclick = function () {
      var el = app.querySelector('#mysheet'); if (!el) return;
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([el.innerText], { type: 'text/plain;charset=utf-8' })); a.download = 'amar-revision-sheet.txt'; a.click();
    };
    function again() { renderNotes(app, q); }
    app.onclick = function (e) {
      var t = e.target.closest('[data-tag]'); if (t) { var v = t.getAttribute('data-tag'); go('#/notes', { tab: 'notes', q: term, tag: v === tag ? '' : v }); return; }
      var c = e.target.closest('[data-col]'); if (c) { go('#/notes', { tab: 'hl', c: c.getAttribute('data-col') }); return; }
      var hr = e.target.closest('.hl-row'); if (hr) { Reader.hlSheet(hr.getAttribute('data-h'), null, again); return; }
      var nc = e.target.closest('.note-card'); if (!nc) return;
      var id = nc.getAttribute('data-id'), n = store.get('notes', {})[id];
      if (e.target.closest('[data-edit]')) { Reader.noteSheet(Object.assign({ id: id }, n), again); return; }
      if (e.target.closest('[data-del]')) { var A2 = store.get('notes', {}); delete A2[id]; store.set('notes', A2); nc.remove(); U.toast('নোট মুছে ফেলা হলো'); }
    };
  }

  /* =============== এক পাতার সারসংক্ষেপ =============== */
  function renderSheetsHome(app) {
    var ss = Packs.all().filter(function (s) { return s.ready && s.lessons.length; });
    app.innerHTML = '<div class="hub-head"><div><h1>এক পাতার সারসংক্ষেপ</h1><p>প্রতিটি বিষয়ের মূল তথ্য, সূত্র ও স্মরণসূত্র এক জায়গায় — পরীক্ষার আগের রাতে বা যাতায়াতের পথে চোখ বুলানোর জন্য। প্রিন্টও করা যায়।</p></div></div>' +
      '<div class="tiles">' + ss.map(function (s) { return UI.tile({ href: '#/sheets/' + s.id, icon: 'layers', title: s.name, sub: bn(s.lessons.length) + 'টি পাঠ · ' + bn(s.lessons.reduce(function (a, l) { return a + (l.nf || 0); }, 0)) + 'টি মূল তথ্য', color: s.color }); }).join('') + '</div>';
  }
  function renderSheet(app, sid, q) {
    var s = Prep.subject(sid), m = Packs.meta(sid); if (!s || !m) { location.hash = '#/sheets'; return; }
    var only = q && q.imp === '3', tr = ((window.TRICKS && TRICKS.subjects[sid]) || []).filter(function (t) { return t.q; });
    var ls = s.lessons.filter(function (l) { var mi = m.lessons.find(function (x) { return x.id === l.id; }); return !only || (mi && mi.imp >= 3); });
    app.innerHTML = '<div class="breadcrumb no-print"><a href="#/review">রিভিশন</a> › <a href="#/sheets">সারসংক্ষেপ</a></div>' +
      '<div class="hub-head"><div><h1>' + esc(s.name) + ': এক পাতায়</h1><p>' + bn(ls.length) + 'টি পাঠের মূল কথা।</p></div></div>' +
      '<div class="row no-print" style="margin-bottom:12px"><div class="track-tabs" style="margin:0"><button class="' + (!only ? 'on' : '') + '" data-imp="">সব পাঠ</button><button class="' + (only ? 'on' : '') + '" data-imp="3">শুধু ★★★</button></div><span class="spacer"></span><button class="btn sm" id="pr">' + icon('download') + 'প্রিন্ট / PDF</button></div>' +
      '<div class="card print-sheet">' + ls.map(function (l) {
        var mi = m.lessons.find(function (x) { return x.id === l.id; }) || {};
        var body = l.sheet ? '<div class="lesson-body">' + l.sheet + '</div>' :
          (l.flash || []).length ? '<table class="tbl sheet-tbl"><tbody>' + l.flash.map(function (c) { return '<tr><td>' + c[0] + '</td><td><b>' + c[1] + '</b></td></tr>'; }).join('') + '</tbody></table>' : '<p class="small muted">' + esc(l.summary || '') + '</p>';
        return '<section class="sheet-sec"><h3><a href="#/learn/' + l.id + '">' + esc(l.title) + '</a> ' + UI.stars(mi.imp) + '</h3>' + body + '</section>';
      }).join('') +
      (tr.length && !only ? '<section class="sheet-sec"><h3>' + icon('brain') + ' মনে রাখার কৌশল — এক নজরে</h3><table class="tbl sheet-tbl"><tbody>' + tr.map(function (t) { return '<tr><td>' + esc(t.q[0]) + '</td><td><b>' + esc(t.q[1]) + '</b></td></tr>'; }).join('') + '</tbody></table></section>' : '') +
      '</div>';
    app.querySelectorAll('[data-imp]').forEach(function (b) { b.onclick = function () { location.hash = '#/sheets/' + sid + (b.getAttribute('data-imp') ? '?imp=3' : ''); }; });
    app.querySelector('#pr').onclick = function () { window.print(); };
  }

  /* =============== শেষ মুহূর্তের প্রস্তুতি =============== */
  function lmPlan(dl, weak, hasExam) {
    var days = Math.max(1, Math.min(dl, 7)), out = [], per = Math.max(1, Math.ceil(weak.length / Math.max(1, days - 1)));
    var mocks = {}; [dl - 6, dl - 4, dl - 2].forEach(function (d) { if (d >= 0 && d < days - 1) mocks[d] = 1; });
    if (!Object.keys(mocks).length && days >= 2) mocks[0] = 1;
    var wi = 0;
    for (var i = 0; i < days; i++) {
      var left = dl - i, t = [];
      if (left <= 1) {
        t.push(['সব বিষয়ের এক পাতার সারসংক্ষেপে চোখ বুলান', '#/sheets']);
        t.push(['ভুলের খাতার “শোধরানো বাকি” প্রশ্নগুলো একবার দেখুন', '#/mistakes']);
        t.push(['প্রবেশপত্র, কলম, পরিচয়পত্র গুছিয়ে রাখুন; রাতে পুরো ঘুম দিন', '#exam-day']);
      } else {
        weak.slice(wi, wi + per).forEach(function (x) { t.push(['★★★ পাঠ ঝালাই: ' + x.title.split(':')[0], '#/learn/' + x.id]); });
        wi += per;
        t.push(['আজকের রিভিশন-কার্ড', '#/revise']);
        if (mocks[i]) t.push([hasExam ? 'পূর্ণ মডেল টেস্ট (আসল সময় ও নম্বর-বণ্টনে)' : 'পূর্ণ মডেল টেস্ট', '#/exam']);
        else t.push(['ভুলের খাতা থেকে ২০টি প্রশ্ন', '#/mistakes']);
      }
      out.push({ i: i, left: left, tasks: t });
    }
    return out;
  }
  function renderLastMinute(app) {
    var p = Track.profile(), e = p.exam && EXAMS.get(p.exam), dl = UI.daysTo(p.date);
    var sids = e ? Object.keys(EXAMS.marks(e, p.tech)) : Packs.all().filter(function (s) { return s.ready; }).map(function (s) { return s.id; });
    var weak = [];
    sids.forEach(function (sid) {
      var sm = Packs.meta(sid); if (!sm || !sm.ready) return;
      Track.subjectMastery(sid).lessons.forEach(function (x) { if ((x.imp || 2) >= 3 && x.m.lv < 2) weak.push({ id: x.id, title: x.title, sid: sid, m: x.m }); });
    });
    var html = '<div class="hub-head"><div><h1>শেষ মুহূর্তের প্রস্তুতি</h1><p>নতুন কিছু শুরু নয় — শুধু সবচেয়ে গুরুত্বপূর্ণ (★★★) টপিক, নিজের ভুল আর সারসংক্ষেপ।</p></div></div>';
    if (dl == null || dl < 0) {
      html += '<div class="card">' + UI.say(dl < 0 ? 'আপনার দেওয়া পরীক্ষার তারিখ পেরিয়ে গেছে। নতুন তারিখ দিলে আবার দিনভিত্তিক পরিকল্পনা সাজিয়ে দেব।' : 'পরীক্ষার তারিখ দিলে শেষ ৭ দিনের দিনভিত্তিক পরিকল্পনা সাজিয়ে দেব। তারিখ ছাড়াও নিচের ★★★ টপিকগুলো ঝালাই করতে পারেন।') + '<a class="btn" href="#/start">' + icon('target') + 'পরীক্ষার তারিখ দিন</a></div>';
    } else if (dl === 0) {
      html += '<div class="card celebrate">' + UI.doyel() + '<h2>আজ পরীক্ষা — শুভকামনা!</h2><p>নতুন কিছু পড়বেন না। সারসংক্ষেপে একবার চোখ বুলান, সময়মতো কেন্দ্রে পৌঁছান।</p><a class="btn" href="#/sheets">' + icon('layers') + 'সারসংক্ষেপ</a></div>';
    } else {
      var plan = lmPlan(dl, weak, !!e);
      html += '<div class="card"><div class="row"><span class="countdown-chip">' + icon('clock') + ' পরীক্ষার আর ' + bn(dl) + ' দিন</span>' + (e ? '<span class="small muted">' + esc(e.name) + '</span>' : '') + '</div>' +
        (dl > 7 ? '<p class="small muted" style="margin:8px 0 0">এই মোড শেষ ৭ দিনের জন্য। এখন নিয়মিত পথ ধরে এগোনোই ভালো — <a href="#/path">আমার পথ</a>। নিচে আগাম পরিকল্পনা দেখানো হলো।</p>' : '') + '</div>' +
        '<h2>দিনভিত্তিক পরিকল্পনা</h2>' + plan.map(function (d) {
          return '<div class="card lm-day"><div class="row"><b>' + (d.i === 0 ? 'আজ' : d.i === 1 ? 'আগামীকাল' : bn(d.i) + ' দিন পর') + '</b><span class="small muted">পরীক্ষার ' + bn(d.left) + ' দিন আগে</span></div><ul class="todo">' + d.tasks.map(function (t) {
            return '<li><span class="ck">' + icon('check') + '</span><a class="tt" href="' + (t[1] === '#exam-day' ? '#/lastminute" data-ed="1' : t[1]) + '">' + esc(t[0]) + '</a>' + icon('right') + '</li>';
          }).join('') + '</ul></div>';
        }).join('');
    }
    html += '<h2>★★★ টপিক যা এখনো পাকা হয়নি (' + bn(weak.length) + ')</h2>' +
      (weak.length ? '<div class="card lesson-list" style="padding:0;overflow:hidden">' + weak.slice(0, 40).map(function (x) {
        return '<a href="#/learn/' + x.id + '"><span class="num" style="background:' + scolor(x.sid) + ';color:#fff;border:0">' + esc((Packs.meta(x.sid) || {}).emoji || '') + '</span><span style="flex:1;min-width:0"><b>' + esc(x.title) + '</b><small class="muted" style="display:block">' + esc(sname(x.sid)) + '</small></span>' + UI.mlv(x.m) + '</a>';
      }).join('') + '</div>' : '<div class="card">' + UI.say('চমৎকার! আপনার লক্ষ্য-পরীক্ষার সব ★★★ টপিক অন্তত “দক্ষ” স্তরে আছে। এখন মডেল টেস্ট আর ভুলের খাতায় জোর দিন।') + '</div>') +
      '<div class="tiles" style="margin-top:14px">' +
      UI.tile({ href: '#/sheets', icon: 'layers', title: 'এক পাতার সারসংক্ষেপ', sub: 'প্রতিটি বিষয় এক নজরে', color: 'var(--blue)' }) +
      UI.tile({ href: '#/mistakes', icon: 'xcircle', title: 'ভুলের খাতা', sub: 'নিজের ভুল থেকে পরীক্ষা', color: 'var(--accent)' }) +
      UI.tile({ href: '#/exam', icon: 'test', title: 'পূর্ণ মডেল টেস্ট', sub: e ? esc(e.short || e.name) : 'সময় ধরে', color: 'var(--brand)' }) +
      '</div>' +
      '<div class="card" id="examday" style="margin-top:14px"><h3>' + icon('check') + ' পরীক্ষার দিনের চেকলিস্ট</h3><ul class="small">' +
      ['প্রবেশপত্র (দুই কপি প্রিন্ট) ও জাতীয় পরিচয়পত্র/জন্মনিবন্ধনের কপি', 'কালো কালির বলপয়েন্ট কলম ২–৩টি; প্রবেশপত্রে অনুমোদিত না থাকলে ক্যালকুলেটর, মোবাইল ও ঘড়ি নেবেন না', 'কেন্দ্রে অন্তত ৩০–৪০ মিনিট আগে পৌঁছান; প্রবেশপত্রে লেখা সময় মেনে চলুন', 'OMR-এ রোল ও সেট কোড সাবধানে পূরণ করুন; বৃত্ত পুরো ভরাট করুন, কাটাকাটি করবেন না', 'আগে নিশ্চিত প্রশ্নগুলোর উত্তর দিন; নেতিবাচক নম্বর থাকলে আন্দাজে উত্তর এড়িয়ে চলুন', 'শেষ ৫ মিনিট রোল-নম্বর ও সেট কোড আবার মিলিয়ে নিন'].map(function (x) { return '<li>' + x + '</li>'; }).join('') +
      '</ul><p class="small muted" style="margin:0">প্রবেশপত্র ও নিয়োগকারী প্রতিষ্ঠানের নির্দেশনাই চূড়ান্ত।</p></div>';
    app.innerHTML = html;
    var ed = app.querySelectorAll('[data-ed]'); ed.forEach(function (a) { a.onclick = function (ev) { ev.preventDefault(); app.querySelector('#examday').scrollIntoView({ behavior: 'smooth' }); }; });
  }

  window.Mistakes = { render: renderMistakes, retestSet: retestSet };
  window.Notebook = { render: renderNotes, notes: notes, highlights: hls };
  window.Sheets = { home: renderSheetsHome, render: renderSheet };
  window.LastMinute = { render: renderLastMinute, plan: lmPlan };
})();
