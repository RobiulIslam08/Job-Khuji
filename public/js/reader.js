/* ===================== পাঠ-পাঠক =====================
 * দুই ধরনে পড়া: কার্ড (এক পর্দায় এক ধারণা, সোয়াইপ) ও স্ক্রল। পড়ার মাঝে ফ্ল্যাশকার্ড দিয়ে নিজেকে যাচাই,
 * চার রঙে হাইলাইট, হাইলাইট বা পাঠে নোট, বাংলা কণ্ঠে শুনে পড়া (ফোনে থাকলে), শেষে অনুশীলনী, XP ও উদযাপন।
 * হাইলাইট রাখা হয় অংশ (section) অনুযায়ী অক্ষর-অবস্থান ও লেখা দিয়ে: ck_hl; নোট: ck_notes */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }
  function plainLen(h) { return h.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim().length; }
  function balanced(h) {
    return ['div', 'table', 'ul', 'ol', 'figure', 'section', 'svg'].every(function (t) {
      var o = (h.match(new RegExp('<' + t + '[\\s>]', 'gi')) || []).length, c = (h.match(new RegExp('</' + t + '>', 'gi')) || []).length;
      return o === c;
    });
  }
  // <h2> (না থাকলে <h3>) ধরে খণ্ড; খুব ছোট খণ্ড পরেরটির সঙ্গে জোড়া; ট্যাগ ভেঙে গেলে পুরো পাঠ এক খণ্ড
  function split(html) {
    var parts = html.split(/(?=<h2[\s>])/i);
    if (parts.length < 2) parts = html.split(/(?=<h3[\s>])/i);
    parts = parts.filter(function (p) { return p.trim(); });
    var out = [];
    parts.forEach(function (p) {
      if (out.length && plainLen(out[out.length - 1]) < 260) out[out.length - 1] += p; else out.push(p);
    });
    if (out.length > 1 && plainLen(out[out.length - 1]) < 200) { var last = out.pop(); out[out.length - 1] += last; }
    return out.every(balanced) ? out : [html];
  }

  /* ---------- হাইলাইট ---------- */
  function hls(lid) { var A = store.get('hl', {}); return Object.keys(A).filter(function (k) { return A[k].lid === lid; }).map(function (k) { return Object.assign({ id: k }, A[k]); }); }
  function saveHl(h) { var A = store.get('hl', {}); A[h.id] = h; store.set('hl', A); }
  function delHl(id) { var A = store.get('hl', {}); delete A[id]; store.set('hl', A); }
  function textOffset(root, node, off) {
    var r = document.createRange(); r.setStart(root, 0); r.setEnd(node, off); return r.toString().length;
  }
  function wrap(sec, start, len, h) {
    var w = document.createTreeWalker(sec, NodeFilter.SHOW_TEXT, null), pos = 0, end = start + len, n, list = [];
    while ((n = w.nextNode())) {
      var L = n.nodeValue.length, a = Math.max(start, pos), b = Math.min(end, pos + L);
      if (a < b && !(n.parentNode.closest && n.parentNode.closest('svg'))) list.push([n, a - pos, b - pos]);
      pos += L; if (pos >= end) break;
    }
    list.forEach(function (x) {
      var node = x[0];
      if (x[2] < node.nodeValue.length) node.splitText(x[2]);
      if (x[1] > 0) node = node.splitText(x[1]);
      var m = document.createElement('mark');
      m.className = 'hlc c' + (h.c || 1) + (h.note ? ' noted' : '');
      m.setAttribute('data-h', h.id);
      node.parentNode.insertBefore(m, node); m.appendChild(node);
    });
  }
  function applyHls(root, lid) {
    hls(lid).forEach(function (h) {
      var sec = root.querySelector('.rchunk[data-k="' + h.k + '"]'); if (!sec) return;
      var t = sec.textContent, off = h.off;
      if (t.substr(off, h.len) !== h.text) { off = t.indexOf(h.text); if (off === -1) return; }
      wrap(sec, off, h.text.length, h);
    });
  }

  /* ---------- শুনে পড়া ---------- */
  function bnVoice() { if (!('speechSynthesis' in window)) return null; return speechSynthesis.getVoices().find(function (v) { return /^bn/i.test(v.lang); }) || null; }
  function speak(text, onEnd) {
    var v = bnVoice(); if (!v) return false;
    speechSynthesis.cancel();
    var parts = text.replace(/\s+/g, ' ').replace(/([।?!])\s+/g, '$1\n').split('\n').filter(function (x) { return x.trim(); });
    parts.forEach(function (p, i) {
      var u = new SpeechSynthesisUtterance(p); u.voice = v; u.lang = v.lang; u.rate = .95;
      if (i === parts.length - 1) u.onend = onEnd;
      speechSynthesis.speak(u);
    });
    return true;
  }
  window.addEventListener('hashchange', function () { if ('speechSynthesis' in window) speechSynthesis.cancel(); });

  /* ---------- পাতা ---------- */
  function render(app, lid) {
    var f = Prep.findLesson(lid);
    if (!f) { app.innerHTML = '<div class="empty card">পাঠটি পাওয়া যায়নি। <a href="#/learn">শিখুন পাতায় ফিরুন</a></div>'; return; }
    var s = f.s, l = f.l, prev = s.lessons[f.i - 1], next = s.lessons[f.i + 1];
    var chunks = split(l.html || ''), intro = l.intro || (window.PREP_INTRO && window.PREP_INTRO[l.id]);
    var mode = store.get('read_mode', innerWidth < 760 ? 'card' : 'scroll');
    if (chunks.length < 2) mode = 'scroll';
    var last = store.get('last_lesson', null), k = last && last.lid === lid && last.k < chunks.length ? last.k : 0;
    var isDone = !!Prep.done()[l.id], mm = Track.masteryOf(l.id);
    var words = (l.html || '').replace(/<[^>]+>/g, ' ').split(/\s+/).length;
    var tm = window.QB && QB.topics ? QB.topics(s.id) : [], tmap = (Packs.meta(s.id) || {}).topicMap || {};
    var bankTopics = tm.map(function (t, i) { return { t: t.t, n: t.n, i: i }; }).filter(function (t) { return tmap[t.t] === l.id; });
    store.set('last_lesson', { lid: lid, k: k, t: Date.now() });

    app.innerHTML = '<div class="lesson"><div class="breadcrumb"><a href="#/learn">শিখুন</a> › <a href="#/prep/' + s.id + '">' + esc(s.name) + '</a> › পাঠ ' + bn(f.i + 1) + '/' + bn(s.lessons.length) + '</div>' +
      '<h1>' + esc(l.title) + '</h1>' +
      '<div class="lesson-meta"><span>' + icon('clock') + ' ' + bn(Math.max(4, Math.round(words / 110))) + ' মিনিট</span><span>· ' + bn((l.quiz || []).length) + 'টি প্রশ্ন</span><span>· ' + bn((l.flash || []).length) + 'টি কার্ড</span>' + UI.stars(l.imp) + UI.mlv(mm) + '</div>' +
      '<div class="rtools">' +
      (chunks.length > 1 ? '<div class="seg" role="group" aria-label="পড়ার ধরন"><button class="btn sm ghost' + (mode === 'card' ? ' on' : '') + '" data-mode="card">' + icon('layers') + 'কার্ড</button><button class="btn sm ghost' + (mode === 'scroll' ? ' on' : '') + '" data-mode="scroll">' + icon('book') + 'স্ক্রল</button></div>' : '') +
      '<button class="btn sm ghost" data-fs="-1" title="অক্ষর ছোট">অ−</button><button class="btn sm ghost" data-fs="1" title="অক্ষর বড়">অ+</button>' +
      '<button class="btn sm ghost hide" id="tts">' + icon('volume') + 'শুনুন</button>' +
      '<button class="btn sm ghost" id="lnote">' + icon('note') + 'নোট</button>' +
      '<span class="small muted" style="margin-left:auto">' + icon('highlight') + ' লেখা বাছাই করলে হাইলাইট</span></div>' +
      '<div class="rprog"><i id="rp"></i></div>' +
      '<article class="card lesson-body' + (mode === 'card' ? ' rcard' : '') + '" id="lb"></article>' +
      '<div id="rcheck"></div>' +
      (mode === 'card' ? '<div class="rcard-nav" id="cnav"><button class="btn ghost sm" id="cprev">' + icon('left') + 'আগের</button><div class="dots" id="dots"></div><button class="btn sm" id="cnext">পরের' + icon('right') + '</button></div>' : '') +
      '<div id="after"></div></div>';

    var lb = app.querySelector('#lb'), after = app.querySelector('#after'), rp = app.querySelector('#rp');
    function section(i) { return '<section class="rchunk" data-k="' + i + '">' + (i === 0 && intro ? '<p class="intro">' + intro + '</p>' : '') + chunks[i] + '</section>'; }
    function drawCard() {
      lb.innerHTML = section(k);
      applyHls(lb, lid); hydrate();
      var dots = app.querySelector('#dots');
      if (dots) dots.innerHTML = chunks.map(function (_, i) { return '<i class="' + (i === k ? 'on' : '') + '"></i>'; }).join('');
      app.querySelector('#cprev').disabled = k === 0;
      var nb = app.querySelector('#cnext'); nb.innerHTML = k < chunks.length - 1 ? 'পরের' + icon('right') : 'অনুশীলনী' + icon('test');
      rp.style.width = Math.round((k + 1) / chunks.length * 100) + '%';
      drawCheck();
      after.style.display = k === chunks.length - 1 ? '' : 'none';
      var L = store.get('last_lesson', {}); L.k = k; store.set('last_lesson', L);
    }
    // কার্ডের পরে “নিজেকে যাচাই” — একটি ফ্ল্যাশকার্ড (সক্রিয় স্মরণ)
    function drawCheck() {
      var box = app.querySelector('#rcheck'), fc = (l.flash || [])[k];
      if (mode !== 'card' || !fc || k === chunks.length - 1) { box.innerHTML = ''; return; }
      box.innerHTML = '<div class="rcheck"><div class="t">' + icon('brain') + ' নিজেকে যাচাই</div><div style="font-weight:600;margin:4px 0">' + fc[0] + '</div><div id="ans" class="hide" style="margin:6px 0">' + fc[1] + '</div>' +
        '<div class="row" id="cbtn"><button class="btn sm soft" id="show">উত্তর দেখুন</button></div></div>';
      box.querySelector('#show').onclick = function () {
        box.querySelector('#ans').classList.remove('hide');
        box.querySelector('#cbtn').innerHTML = '<button class="btn sm" data-r="1">' + icon('check') + 'মনে ছিল</button><button class="btn sm red" data-r="0">মনে ছিল না</button>';
      };
      box.querySelector('#cbtn').addEventListener('click', function (e) {
        var b = e.target.closest('[data-r]'); if (!b) return;
        var d = Prep.SRS.data(), id = l.id + '#' + k, t = Prep.SRS.today();
        d[id] = b.getAttribute('data-r') === '1' ? { b: 2, due: t + 3 } : { b: 1, due: t };
        Prep.SRS.save(d); Track.cardReviewed();
        box.querySelector('#cbtn').innerHTML = '<span class="small muted">' + (b.getAttribute('data-r') === '1' ? 'চমৎকার! কার্ডটি ৩ দিন পর আবার আসবে।' : 'কোনো সমস্যা নেই — আজই রিভিশনে কার্ডটি আবার আসবে।') + '</span>';
      });
    }
    function hydrate() {
      UI.fitFigs(lb);
      if (!lb.querySelector('[data-widget]')) return;
      (window.Widgets ? Promise.resolve() : UI.loadScript('js/widgets.js?v=11')).then(function () { if (lb.isConnected) Widgets.mount(lb); }).catch(function () { });
    }
    function drawScroll() {
      lb.innerHTML = chunks.map(function (_, i) { return section(i); }).join('');
      applyHls(lb, lid); hydrate();
      after.style.display = '';
      if (k > 0) { var el = lb.querySelector('.rchunk[data-k="' + k + '"]'); if (el) setTimeout(function () { el.scrollIntoView({ block: 'start' }); }, 60); }
    }
    function onScroll() {
      if (!lb.isConnected) return window.removeEventListener('scroll', onScroll);
      if (mode !== 'scroll') return;
      var r = lb.getBoundingClientRect(), tot = r.height - innerHeight * .6, done = Math.min(1, Math.max(0, -r.top / Math.max(1, tot)));
      rp.style.width = Math.round(done * 100) + '%';
      var secs = lb.querySelectorAll('.rchunk'), cur = 0;
      secs.forEach(function (x, i) { if (x.getBoundingClientRect().top < innerHeight * .4) cur = i; });
      if (cur !== k) { k = cur; var L = store.get('last_lesson', {}); L.k = k; store.set('last_lesson', L); }
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    // ফোন ঘোরালে বা জানালার মাপ বদলালে চিত্রের প্রস্থ আবার হিসাব
    var rsz = 0;
    function onResize() {
      if (!lb.isConnected) return window.removeEventListener('resize', onResize);
      clearTimeout(rsz); rsz = setTimeout(function () { UI.fitFigs(lb); }, 150);
    }
    window.addEventListener('resize', onResize);

    // পাঠের পরের অংশ: কৌশল, সাধারণ ভুল, পরীক্ষায় যেভাবে আসে, সারসংক্ষেপ, মূল তথ্য, অনুশীলনী
    var ex = '';
    if (l.tricks && l.tricks.length) ex += '<div class="card rsec"><h2>' + icon('brain') + 'শিক্ষকের কৌশল</h2>' + l.tricks.map(function (t) { return H.mn(t.b, t.t); }).join('') + '</div>';
    if (l.traps && l.traps.length) ex += '<div class="card rsec"><h2>' + icon('info') + 'যে ভুলগুলো সবাই করে</h2>' + l.traps.map(function (t) { return H.warn(t.b, t.t); }).join('') + '</div>';
    if (l.asked && l.asked.length) ex += '<div class="card rsec"><h2>' + icon('test') + 'পরীক্ষায় যেভাবে আসে</h2><ul>' + l.asked.map(function (a) { return '<li><b>' + a.q + '</b>' + (a.note ? '<div class="small muted">' + a.note + '</div>' : '') + '</li>'; }).join('') + '</ul></div>';
    if (l.sheet) ex += '<div class="card rsec">' + H.key(l.sheet, 'এক পাতার সারসংক্ষেপ') + '</div>';
    // পরিবর্তনশীল তথ্য: কবে যাচাই হয়েছে ও কোন উৎস থেকে
    if (l.asOf) {
      var srcs = (l.src || []).map(function (x) {
        var m = String(x).match(/https?:\/\/[^\s]+/);
        if (!m) return '<li>' + esc(x) + '</li>';
        var label = String(x).replace(m[0], '').replace(/[\s—:-]+$/, '').trim();
        return '<li>' + (label ? esc(label) + ' — ' : '') + '<a href="' + esc(m[0]) + '" target="_blank" rel="noopener noreferrer">' + esc(m[0].replace(/^https?:\/\/(www\.)?/, '').split('/')[0]) + '</a></li>';
      }).join('');
      ex += '<div class="card rsec">' + H.warn('<p>এই পাঠের পরিবর্তনশীল তথ্য (পদাধিকারী, পরিসংখ্যান, সাম্প্রতিক ঘটনা) সর্বশেষ যাচাই করা হয়েছে: <b>' + bn(String(l.asOf)) + '</b>। এরপর কিছু বদলে থাকতে পারে — পরীক্ষার আগে সংবাদপত্র বা সরকারি ওয়েবসাইটে মিলিয়ে নিন।</p>' + (srcs ? '<ul class="small">' + srcs + '</ul>' : ''), 'তথ্য যাচাইয়ের তারিখ ও উৎস') + '</div>';
    }
    after.innerHTML = ex +
      ((l.flash || []).length ? '<div class="card rsec"><h2 style="margin-bottom:6px">' + icon('cards') + 'এই পাঠের মূল তথ্য</h2><p class="muted small" style="margin-top:0">প্রশ্নটি পড়ে আগে নিজে উত্তর ভাবুন, তারপর চাপ দিয়ে মিলিয়ে নিন।</p><div class="grid cols-2" id="mini"></div></div>' : '') +
      ((l.quiz || []).length ? '<div class="card rsec"><h2>' + icon('test') + 'অনুশীলনী</h2><p class="muted small" style="margin-top:0">প্রতিটি উত্তরের পর ব্যাখ্যা। ৬০% বা বেশি পেলে পাঠ সম্পন্ন — সঙ্গে XP!</p><div id="quiz"></div><div id="cele"></div></div>' : '') +
      (bankTopics.length ? '<a class="card tool-card rsec" href="#/bank/' + s.id + '?t=' + bankTopics[0].i + '"><span class="ic">' + icon('grid') + '</span><span><b>এই টপিকের আরও ' + bn(bankTopics.reduce(function (a, t) { return a + t.n; }, 0)) + 'টি প্রশ্ন</b><span>প্রশ্নব্যাংকে “' + esc(bankTopics.map(function (t) { return t.t; }).join('”, “')) + '” অধ্যায়</span></span></a>' : '') +
      (window.Tricks && Tricks.count(s.id) ? '<a class="card tool-card rsec" href="#/tricks/' + s.id + '"><span class="ic">' + icon('brain') + '</span><span><b>' + esc(s.name) + ': মনে রাখার কৌশল</b><span>এই বিষয়ের স্মরণসূত্র ও ছক এক জায়গায়</span></span></a>' : '') +
      '<div class="lesson-nav">' +
      (prev ? '<a class="btn ghost" href="#/learn/' + prev.id + '">' + icon('left') + esc(prev.title.split(':')[0]) + '</a>' : '<span></span>') +
      '<button class="btn ' + (isDone ? 'ghost' : '') + '" id="doneBtn">' + icon('check') + (isDone ? 'পাঠ সম্পন্ন' : 'পাঠ সম্পন্ন হিসেবে চিহ্নিত করুন') + '</button>' +
      (next ? '<a class="btn ghost" href="#/learn/' + next.id + '">' + esc(next.title.split(':')[0]) + icon('right') + '</a>' : '<a class="btn ghost" href="#/prep/' + s.id + '">বিষয়ের সূচিপত্র</a>') + '</div>';

    var mini = after.querySelector('#mini');
    if (mini) {
      mini.innerHTML = l.flash.map(function (c, i) { return '<button class="opt" data-i="' + i + '" style="display:block"><b>' + c[0] + '</b><div class="muted small ans hide" style="margin-top:6px">' + c[1] + '</div></button>'; }).join('');
      mini.addEventListener('click', function (e) { var b = e.target.closest('.opt'); if (b) b.querySelector('.ans').classList.toggle('hide'); });
    }
    function markDoneUI() { var b = after.querySelector('#doneBtn'); if (b) { b.className = 'btn ghost'; b.innerHTML = icon('check') + 'পাঠ সম্পন্ন'; } }
    function celebrate(pct, first) {
      var c = after.querySelector('#cele'); if (!c) return;
      if (pct >= 60) {
        if (first) UI.confetti();
        c.innerHTML = '<div class="celebrate">' + UI.doyel() + '<h2>' + (pct >= 90 ? 'অসাধারণ!' : 'দারুণ!') + ' পাঠ সম্পন্ন</h2><p class="muted">' + (first ? 'এই পাঠের ফ্ল্যাশকার্ডগুলো রিভিশনে যুক্ত হলো। ' : '') + 'ভুল প্রশ্নগুলো ভুলের খাতায় থাকল।</p>' +
          (first ? '<span class="xp-gain">' + icon('zap') + '+২০ XP</span> ' : '') + (next ? '<div style="margin-top:12px"><a class="btn" href="#/learn/' + next.id + '">পরের পাঠ' + icon('right') + '</a></div>' : '') + '</div>';
      } else {
        c.innerHTML = UI.say('৬০%-এর কম হয়েছে — চিন্তা নেই! কার্ড-মোডে পাঠটি আরেকবার দেখুন, বিশেষ করে ছক আর স্মরণসূত্র। ভুলগুলো ভুলের খাতায় রাখা আছে।');
      }
    }
    var qz = after.querySelector('#quiz');
    if (qz) Prep.Quiz.practice(qz, l.quiz.map(function (q, i) { return Object.assign({ id: l.id + ':' + i, lesson: l.id, subject: s.id }, q); }), function (pct) {
      Prep.setBest(l.id, pct);
      var first = pct >= 60 && !Prep.done()[l.id];
      if (first) { Prep.markDone(l.id); markDoneUI(); }
      Prep.SRS.introduceLesson(l.id);
      celebrate(pct, first);
    });
    after.querySelector('#doneBtn').onclick = function () {
      var first = !Prep.done()[l.id];
      Prep.markDone(l.id); Prep.SRS.introduceLesson(l.id); markDoneUI();
      if (first) UI.confetti();
      U.toast('পাঠটি সম্পন্ন হলো; এর ফ্ল্যাশকার্ডগুলো রিভিশনে যুক্ত হয়েছে');
    };

    // সরঞ্জাম
    app.querySelectorAll('[data-fs]').forEach(function (b) { b.onclick = function () { Prep.fontStep(+b.getAttribute('data-fs')); }; });
    app.querySelectorAll('[data-mode]').forEach(function (b) { b.onclick = function () { store.set('read_mode', b.getAttribute('data-mode')); render(app, lid); }; });
    if (mode === 'card') {
      app.querySelector('#cprev').onclick = function () { if (k > 0) { k--; drawCard(); window.scrollTo(0, lb.offsetTop - 80); } };
      app.querySelector('#cnext').onclick = function () {
        if (k < chunks.length - 1) { k++; drawCard(); window.scrollTo(0, lb.offsetTop - 80); }
        else { var q = after.querySelector('#quiz') || after; q.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
      };
      var sx = null, sy = null;
      lb.addEventListener('touchstart', function (e) { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
      lb.addEventListener('touchend', function (e) {
        if (sx == null) return;
        var dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; sx = null;
        if (String(getSelection()).length || Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        if (e.target.closest('figure, .tbl-wrap')) return;   // চিত্র/ছক পাশে সরানোর সময় পাতা বদলাবে না
        app.querySelector(dx < 0 ? '#cnext' : '#cprev').click();
      }, { passive: true });
      var keyNav = function (e) {
        if (!lb.isConnected) return document.removeEventListener('keydown', keyNav);
        if (/input|textarea/i.test((e.target.tagName || ''))) return;
        if (e.key === 'ArrowRight') app.querySelector('#cnext').click();
        if (e.key === 'ArrowLeft') app.querySelector('#cprev').click();
      };
      document.addEventListener('keydown', keyNav);
      drawCard();
    } else drawScroll();

    // শুনে পড়া (ফোনে বাংলা কণ্ঠ থাকলে তবেই বোতাম দেখায়)
    var tts = app.querySelector('#tts'), playing = false;
    function ttsCheck() { if (bnVoice() && tts.isConnected) tts.classList.remove('hide'); }
    if ('speechSynthesis' in window) { ttsCheck(); speechSynthesis.addEventListener && speechSynthesis.addEventListener('voiceschanged', ttsCheck); }
    tts.onclick = function () {
      if (playing) { speechSynthesis.cancel(); playing = false; tts.innerHTML = icon('volume') + 'শুনুন'; return; }
      var text = lb.textContent;
      playing = speak(text, function () { playing = false; if (tts.isConnected) tts.innerHTML = icon('volume') + 'শুনুন'; });
      if (playing) tts.innerHTML = icon('stop') + 'থামান';
    };

    // পাঠের নোট
    app.querySelector('#lnote').onclick = function () { noteSheet({ lid: lid, sid: s.id, title: l.title }); };

    // হাইলাইট: লেখা বাছাই → রঙের বোতাম
    var pop = null;
    function hidePop() { if (pop) { pop.remove(); pop = null; } }
    function showPop() {
      var sel = getSelection(); if (!sel.rangeCount || sel.isCollapsed) return hidePop();
      var r = sel.getRangeAt(0), sa = r.startContainer.nodeType === 1 ? r.startContainer : r.startContainer.parentNode, sec = sa.closest && sa.closest('.rchunk');
      var ea = r.endContainer.nodeType === 1 ? r.endContainer : r.endContainer.parentNode;
      if (!sec || !lb.contains(sec) || !sec.contains(ea)) return hidePop();
      var text = r.toString(); if (text.trim().length < 2) return hidePop();
      var off = textOffset(sec, r.startContainer, r.startOffset), rect = r.getBoundingClientRect();
      hidePop();
      pop = document.createElement('div'); pop.className = 'sel-pop';
      pop.innerHTML = [1, 2, 3, 4].map(function (c) { return '<button class="c' + c + '" data-c="' + c + '" aria-label="রং ' + bn(c) + '"></button>'; }).join('') + '<button class="nt" data-c="n">' + icon('note') + ' নোট</button>';
      document.body.appendChild(pop);
      var top = rect.top + scrollY - pop.offsetHeight - 10; if (top < scrollY + 60) top = rect.bottom + scrollY + 10;
      pop.style.top = top + 'px';
      pop.style.left = Math.max(8, Math.min(innerWidth - pop.offsetWidth - 8, rect.left + rect.width / 2 - pop.offsetWidth / 2 + scrollX)) + 'px';
      pop.onmousedown = function (e) { e.preventDefault(); };
      pop.onclick = function (e) {
        var b = e.target.closest('[data-c]'); if (!b) return;
        var c = b.getAttribute('data-c'), h = { id: uid(), lid: lid, sid: s.id, title: l.title, k: +sec.getAttribute('data-k'), off: off, len: text.length, text: text, c: c === 'n' ? 1 : +c, t: Date.now() };
        saveHl(h); wrap(sec, off, text.length, h);
        getSelection().removeAllRanges(); hidePop();
        if (c === 'n') hlSheet(h.id, lb); else U.toast('হাইলাইট হলো — রিভিশন › আমার নোটে পাবেন');
      };
    }
    var selT = null;
    function onSel() { clearTimeout(selT); selT = setTimeout(function () { if (lb.isConnected) showPop(); else document.removeEventListener('selectionchange', onSel); }, 350); }
    document.addEventListener('selectionchange', onSel);
    lb.addEventListener('click', function (e) {
      var m = e.target.closest('mark.hlc'); if (!m || String(getSelection()).length) return;
      hlSheet(m.getAttribute('data-h'), lb);
    });
    window.addEventListener('hashchange', hidePop, { once: true });
  }

  /* হাইলাইটের শিট: রং বদল, নোট, মুছে ফেলা */
  function hlSheet(id, lb, after) {
    var h = store.get('hl', {})[id]; if (!h) return;
    UI.sheet('<h3>হাইলাইট</h3><blockquote class="intro" style="margin:0 0 10px">' + esc(h.text) + '</blockquote>' +
      '<div class="row" id="cols" style="margin-bottom:10px">' + [1, 2, 3, 4].map(function (c) { return '<button class="btn sm ghost' + (h.c === c ? ' on' : '') + '" data-c="' + c + '"><mark class="hlc c' + c + '">রং ' + bn(c) + '</mark></button>'; }).join('') + '</div>' +
      '<label class="small"><b>নোট</b> (ঐচ্ছিক)</label><textarea id="nt" placeholder="নিজের ভাষায় লিখে রাখুন — কেন গুরুত্বপূর্ণ, কোন প্রশ্নে আসে…">' + esc(h.note || '') + '</textarea>' +
      '<div class="row" style="margin-top:10px"><button class="btn red sm" id="del">মুছে ফেলুন</button><span class="spacer"></span><button class="btn ghost" data-close>বাতিল</button><button class="btn" id="sv">সংরক্ষণ</button></div>',
      function (el, close) {
        var col = h.c;
        el.querySelector('#cols').onclick = function (e) { var b = e.target.closest('[data-c]'); if (!b) return; col = +b.getAttribute('data-c'); el.querySelectorAll('#cols .btn').forEach(function (x) { x.classList.toggle('on', x === b); }); };
        el.querySelector('#sv').onclick = function () {
          h.c = col; h.note = el.querySelector('#nt').value.trim(); h.u = Date.now(); saveHl(Object.assign({ id: id }, h));
          if (lb) lb.querySelectorAll('mark[data-h="' + id + '"]').forEach(function (m) { m.className = 'hlc c' + col + (h.note ? ' noted' : ''); });
          close(); U.toast('সংরক্ষিত হলো'); after && after();
        };
        el.querySelector('#del').onclick = function () {
          delHl(id);
          if (lb) lb.querySelectorAll('mark[data-h="' + id + '"]').forEach(function (m) { while (m.firstChild) m.parentNode.insertBefore(m.firstChild, m); m.remove(); });
          close(); U.toast('হাইলাইট মুছে ফেলা হলো'); after && after();
        };
      });
  }
  /* পাঠ বা প্রশ্নের নোট */
  function noteSheet(o, after) {
    var N = store.get('notes', {}), id = o.id || ('l:' + o.lid), cur = N[id] || {};
    UI.sheet('<h3>' + icon('note') + ' আমার নোট</h3><div class="small muted" style="margin-bottom:8px">' + esc(o.title || '') + '</div>' +
      '<textarea id="nt" placeholder="এই পাঠ নিয়ে নিজের ভাষায় নোট, শর্টকাট বা মনে রাখার কৌশল লিখুন…">' + esc(cur.text || '') + '</textarea>' +
      '<label class="small" style="display:block;margin-top:8px"><b>ট্যাগ</b> (কমা দিয়ে, ঐচ্ছিক)</label><input class="input" id="tg" value="' + esc((cur.tags || []).join(', ')) + '" placeholder="যেমন: কঠিন, পরীক্ষার আগে দেখব">' +
      '<div class="row" style="margin-top:10px">' + (cur.text ? '<button class="btn red sm" id="del">মুছুন</button>' : '') + '<span class="spacer"></span><button class="btn ghost" data-close>বাতিল</button><button class="btn" id="sv">সংরক্ষণ</button></div>',
      function (el, close) {
        el.querySelector('#sv').onclick = function () {
          var t = el.querySelector('#nt').value.trim(), A = store.get('notes', {});
          if (!t) { delete A[id]; } else A[id] = { lid: o.lid || null, sid: o.sid || null, qid: o.qid || null, title: o.title || '', text: t, tags: el.querySelector('#tg').value.split(',').map(function (x) { return x.trim(); }).filter(Boolean), t: cur.t || Date.now(), u: Date.now() };
          store.set('notes', A); close(); U.toast(t ? 'নোট সংরক্ষিত হলো' : 'নোট মুছে ফেলা হলো'); after && after();
        };
        var d = el.querySelector('#del'); if (d) d.onclick = function () { var A = store.get('notes', {}); delete A[id]; store.set('notes', A); close(); U.toast('নোট মুছে ফেলা হলো'); after && after(); };
      });
  }

  window.Reader = { render: render, split: split, noteSheet: noteSheet, hlSheet: hlSheet, speak: speak, bnVoice: bnVoice };
})();
