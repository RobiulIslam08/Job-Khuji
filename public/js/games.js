/* ===================== খেলায় শিখি =====================
 * মিলাও: ৬০ সেকেন্ডে প্রশ্ন আর উত্তরের জোড়া মেলানো (পাঠের মূল তথ্য থেকে)।
 * স্পিড রাউন্ড: ৬০ সেকেন্ডে যত বেশি MCQ। উত্তরগুলো শেখার হিসাবে যোগ হয়; কোনো ভুয়া প্রতিদ্বন্দ্বী নেই —
 * প্রতিযোগিতা শুধু নিজের আগের সেরা স্কোরের সঙ্গে। */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;
  var SEC = 60;
  function plain(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
  function best(k) { return store.get('game_best', {})[k] || 0; }
  function setBest(k, v) { var B = store.get('game_best', {}); var nb = v > (B[k] || 0); if (nb) { B[k] = v; store.set('game_best', B); } return nb; }
  function ready() { return Packs.all().filter(function (s) { return s.ready && s.lessons.length; }); }
  function sname(sid) { var m = Packs.meta(sid); return m ? m.name : 'সব বিষয়'; }

  function render(app, kind, q) {
    if (kind === 'match') return play(app, 'match', q && q.s);
    if (kind === 'speed') return play(app, 'speed', q && q.s);
    var ss = ready();
    app.innerHTML = '<div class="hub-head"><div><h1>খেলায় শিখি</h1><p>৬০ সেকেন্ডের ছোট খেলা — বাসে, লাইনে দাঁড়িয়ে বা বিরতিতে। প্রতিটি উত্তর আপনার দক্ষতার হিসাবে যোগ হয়।</p></div></div>' +
      '<div class="game-pick card"><h3 style="margin-top:0">' + icon('layers') + ' মিলাও</h3><p class="small muted">বাঁ দিকের প্রশ্নের সঙ্গে ডান দিকের উত্তর মেলান। পাঠের মূল তথ্য থেকে নেওয়া।</p><div class="row">' +
      '<button class="mini-chip" data-g="match" data-s="">সব বিষয় · সেরা ' + bn(best('match:')) + '</button>' +
      ss.map(function (s) { return '<button class="mini-chip" data-g="match" data-s="' + s.id + '">' + esc(s.emoji) + ' ' + esc(s.name) + (best('match:' + s.id) ? ' · সেরা ' + bn(best('match:' + s.id)) : '') + '</button>'; }).join('') + '</div></div>' +
      '<div class="game-pick card"><h3 style="margin-top:0">' + icon('zap') + ' স্পিড রাউন্ড</h3><p class="small muted">৬০ সেকেন্ডে যত বেশি সঠিক উত্তর। টানা ৫টি সঠিক হলে +৫ সেকেন্ড বোনাস!</p><div class="row">' +
      '<button class="mini-chip" data-g="speed" data-s="">সব বিষয় · সেরা ' + bn(best('speed:')) + '</button>' +
      ss.map(function (s) { return '<button class="mini-chip" data-g="speed" data-s="' + s.id + '">' + esc(s.emoji) + ' ' + esc(s.name) + (best('speed:' + s.id) ? ' · সেরা ' + bn(best('speed:' + s.id)) : '') + '</button>'; }).join('') + '</div></div>' +
      '<div class="card small muted">' + icon('info') + ' প্রথমবার কোনো বিষয় বাছাই করলে সেই বিষয়ের পাঠ নামাতে কয়েক সেকেন্ড লাগতে পারে।</div>';
    app.onclick = function (e) {
      var b = e.target.closest('[data-g]'); if (!b) return;
      location.hash = '#/games/' + b.getAttribute('data-g') + (b.getAttribute('data-s') ? '?s=' + b.getAttribute('data-s') : '');
    };
  }

  function play(app, kind, sid) {
    var sids = sid ? [sid] : ready().map(function (s) { return s.id; });
    app.innerHTML = '<div class="card center muted" style="padding:40px 16px"><div class="spinner"></div>খেলা সাজানো হচ্ছে…</div>';
    Packs.ensure(sids).then(function () { (kind === 'match' ? match : speed)(app, sid || '', sids); })
      .catch(function () { app.innerHTML = '<div class="empty card">' + icon('info') + '<p>পাঠ নামানো যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p><a class="btn" href="#/games">ফিরে যান</a></div>'; });
  }
  function head(title, sid) {
    return '<div class="game-top card"><a class="btn sm ghost" href="#/games">' + icon('left') + '</a><b style="flex:1;min-width:0">' + title + ' <span class="small muted">· ' + esc(sname(sid)) + '</span></b><span class="game-score" id="sc">০</span><span class="timer" id="tm">০:৬০</span></div><div class="game-bar"><i id="tb"></i></div>';
  }
  function clock(app, sec, onTick, onEnd) {
    var end = Date.now() + sec * 1000, stopped = false, iv = setInterval(function () {
      if (!app.querySelector('#tm')) { clearInterval(iv); return; }
      var left = Math.max(0, end - Date.now()), s = Math.ceil(left / 1000);
      app.querySelector('#tm').textContent = bn(Math.floor(s / 60)) + ':' + bn(String(s % 60).padStart(2, '0'));
      app.querySelector('#tm').classList.toggle('low', s <= 10);
      app.querySelector('#tb').style.width = (left / (sec * 1000) * 100) + '%';
      onTick && onTick(s);
      if (left <= 0) { clearInterval(iv); if (!stopped) { stopped = true; onEnd(); } }
    }, 200);
    return { add: function (x) { end += x * 1000; sec += x; }, stop: function () { stopped = true; clearInterval(iv); } };
  }
  function over(app, kind, sid, score, extra) {
    var key = kind + ':' + sid, nb = setBest(key, score), prev = best(key);
    if (nb && score > 0) UI.confetti();
    app.innerHTML = '<div class="card celebrate">' + UI.doyel() + '<h2>' + (nb && score > 0 ? 'নতুন সেরা স্কোর!' : 'সময় শেষ!') + '</h2><div class="score-big">' + bn(score) + '</div><p class="muted">' + (nb ? '' : 'আপনার সেরা: ' + bn(prev) + '। ') + (extra || '') + '</p>' +
      '<div class="row" style="justify-content:center"><button class="btn" id="again">' + icon('repeat') + 'আবার খেলুন</button><a class="btn ghost" href="#/games">অন্য খেলা</a></div></div>';
    app.querySelector('#again').onclick = function () { play(app, kind, sid); };
  }

  /* ---------- মিলাও ---------- */
  function pairsFrom(sids) {
    var out = [], seenA = {}, seenQ = {};
    Prep.allCards().forEach(function (c) {
      if (sids.indexOf(c.subject) === -1) return;
      var f = plain(c.f), b = plain(c.b);
      if (!f || !b || f.length > 60 || b.length > 34 || seenA[b] || seenQ[f]) return;
      seenA[b] = seenQ[f] = 1; out.push({ f: f, b: b, lesson: c.lesson });
    });
    return U.shuffle(out);
  }
  function match(app, sid, sids) {
    var pool = pairsFrom(sids), BOARD = 5;
    if (pool.length < BOARD) { app.innerHTML = '<div class="empty card"><p>এই বিষয়ে মেলানোর মতো যথেষ্ট ছোট তথ্য নেই। অন্য বিষয় বেছে নিন।</p><a class="btn" href="#/games">ফিরে যান</a></div>'; return; }
    var board = pool.splice(0, BOARD), right = U.shuffle(board.slice()), score = 0, miss = 0, selL = null;
    app.innerHTML = head('মিলাও', sid) + '<div class="match"><div class="mcol" id="L"></div><div class="mcol" id="R"></div></div><p class="small muted center">প্রশ্নে চাপ দিন, তারপর তার উত্তরে।</p>';
    function draw() {
      app.querySelector('#L').innerHTML = board.map(function (p, i) { return p ? '<button class="mcell' + (selL === i ? ' sel' : '') + '" data-l="' + i + '">' + esc(p.f) + '</button>' : '<span class="mcell gone"></span>'; }).join('');
      app.querySelector('#R').innerHTML = right.map(function (p, i) { return p ? '<button class="mcell" data-r="' + i + '">' + esc(p.b) + '</button>' : '<span class="mcell gone"></span>'; }).join('');
    }
    draw();
    var ck = clock(app, SEC, null, function () { over(app, 'match', sid, score, bn(score) + 'টি জোড়া মিলেছে' + (miss ? ', ' + bn(miss) + 'বার ভুল চাপ।' : ', একটিও ভুল ছাড়া!')); });
    app.onclick = function (e) {
      var l = e.target.closest('[data-l]'), r = e.target.closest('[data-r]');
      if (l) { selL = +l.getAttribute('data-l'); draw(); return; }
      if (!r) return;
      if (selL == null) { U.toast('আগে বাঁ দিকের প্রশ্নটি বাছাই করুন'); return; }
      var ri = +r.getAttribute('data-r'), P = board[selL];
      if (right[ri] === P) {
        score++; app.querySelector('#sc').textContent = bn(score);
        var li = selL, nx = pool.shift() || null; selL = null;
        board[li] = nx; right[ri] = null;
        if (nx) { var empty = right.map(function (x, i) { return x ? -1 : i; }).filter(function (i) { return i >= 0; }); right[empty[Math.floor(Math.random() * empty.length)]] = nx; }
        draw();
        if (!board.some(Boolean)) { ck.stop(); over(app, 'match', sid, score, 'সব জোড়া শেষ — অসাধারণ!'); }
      } else {
        miss++; r.classList.add('shake'); setTimeout(function () { r.classList.remove('shake'); }, 400);
      }
    };
  }

  /* ---------- স্পিড রাউন্ড ---------- */
  function speed(app, sid, sids) {
    var pool = U.shuffle(Prep.allQuestions(sids).filter(function (q) { return plain(q.q).length <= 140 && q.o.every(function (o) { return plain(o).length <= 50; }); }));
    if (pool.length < 10) { app.innerHTML = '<div class="empty card"><p>এই বিষয়ে যথেষ্ট প্রশ্ন নেই।</p><a class="btn" href="#/games">ফিরে যান</a></div>'; return; }
    var i = 0, score = 0, streak = 0, items = [], shownAt = Date.now(), lock = false;
    app.innerHTML = head('স্পিড রাউন্ড', sid) + '<div class="card" id="qb"></div><div class="center small muted" id="st"></div>';
    function draw() {
      var q = pool[i % pool.length], opts = U.shuffle(q.o.map(function (t, k) { return { t: t, k: k }; }));
      app.querySelector('#qb').innerHTML = '<div class="qtext" style="margin-bottom:10px">' + q.q + '</div><div class="opts">' + opts.map(function (o, j) { return '<button class="opt" data-k="' + o.k + '"><span class="l">' + U.LETTERS[j] + '</span><span>' + o.t + '</span></button>'; }).join('') + '</div>';
      shownAt = Date.now(); lock = false;
    }
    draw();
    var ck = clock(app, SEC, null, function () {
      if (items.length) Track.recordMany(items, 'game');
      var c = items.filter(function (x) { return x.ok; }).length;
      over(app, 'speed', sid, score, bn(items.length) + 'টি প্রশ্নের ' + bn(c) + 'টি সঠিক। ভুলগুলো ভুলের খাতায় রাখা হলো।');
    });
    app.onclick = function (e) {
      var b = e.target.closest('.opt'); if (!b || lock) return;
      lock = true;
      var q = pool[i % pool.length], k = +b.getAttribute('data-k'), ok = k === q.a;
      items.push({ q: q, ok: ok, pick: k, ms: Date.now() - shownAt });
      app.querySelectorAll('#qb .opt').forEach(function (x) { if (+x.getAttribute('data-k') === q.a) x.classList.add('right'); });
      if (ok) {
        score++; streak++;
        if (streak % 5 === 0) { ck.add(5); app.querySelector('#st').innerHTML = '<span class="xp-gain">' + icon('zap') + ' টানা ' + bn(streak) + 'টি! +৫ সেকেন্ড</span>'; }
      } else { b.classList.add('wrong'); streak = 0; app.querySelector('#st').textContent = ''; }
      app.querySelector('#sc').textContent = bn(score);
      setTimeout(function () { if (app.querySelector('#qb')) { i++; draw(); } }, ok ? 260 : 900);
    };
  }

  window.Games = { render: render };
})();
