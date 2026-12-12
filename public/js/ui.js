/* ===================== সাধারণ UI উপাদান =====================
 * অগ্রগতির বৃত্ত, গুরুত্ব-তারকা, দক্ষতার চিহ্ন, মাসকট “দোয়েল”, নিচ থেকে ওঠা শিট, কনফেটি, টাইল ও চার্ট */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon;

  function ring(pct, size, stroke, color, inner, track) {
    size = size || 64; stroke = stroke || 7;
    var r = (size - stroke) / 2, C = 2 * Math.PI * r, p = Math.max(0, Math.min(100, pct || 0));
    return '<div class="ring-wrap" style="width:' + size + 'px;height:' + size + 'px"><svg class="ring" viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size + '" aria-hidden="true">' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (track || 'var(--line)') + '" stroke-width="' + stroke + '"/>' +
      '<circle cx="' + size / 2 + '" cy="' + size / 2 + '" r="' + r + '" fill="none" stroke="' + (color || 'var(--brand)') + '" stroke-width="' + stroke + '" stroke-linecap="round" stroke-dasharray="' + (C * p / 100) + ' ' + C + '" transform="rotate(-90 ' + size / 2 + ' ' + size / 2 + ')"/></svg>' +
      (inner ? '<div class="rv">' + inner + '</div>' : '') + '</div>';
  }

  var IMP = { 3: 'অত্যন্ত গুরুত্বপূর্ণ', 2: 'বেশি গুরুত্বপূর্ণ', 1: 'সাধারণ গুরুত্ব' };
  function stars(imp) {
    imp = imp || 2;
    return '<span class="stars" title="' + IMP[imp] + ' (সম্পাদকীয় মূল্যায়ন)" aria-label="' + IMP[imp] + '">' + [1, 2, 3].map(function (i) { return '<i class="' + (i <= imp ? 'on' : '') + '">★</i>'; }).join('') + '</span>';
  }
  function mlv(m) {
    if (!m) return '';
    var lab = window.Track ? Track.MLABEL[m.lv] : '';
    return '<span class="mlv m' + m.lv + (m.stale ? ' stale' : '') + '" title="' + (m.stale ? 'অনেক দিন চর্চা হয়নি — ঝালাই দরকার' : 'দক্ষতার স্তর') + '">' + lab + (m.stale ? ' · ঝালাই' : '') + '</span>';
  }
  function lvbar(cnt) {
    var t = cnt[0] + cnt[1] + cnt[2] + cnt[3]; if (!t) return '';
    return '<div class="lvbar" aria-hidden="true">' + [3, 2, 1].map(function (k) { return cnt[k] ? '<i style="width:' + (cnt[k] / t * 100) + '%;background:var(--m' + k + ')"></i>' : ''; }).join('') + '</div>';
  }
  function legend() {
    return '<div class="legend"><span style="--c:var(--m3)">আয়ত্ত</span><span style="--c:var(--m2)">দক্ষ</span><span style="--c:var(--m1)">পরিচিত</span><span style="--c:var(--m0)">না-শুরু</span></div>';
  }

  function doyel(cls) { return '<svg class="doyel ' + (cls || '') + '" viewBox="0 0 64 64" aria-hidden="true"><use href="#doyel"/></svg>'; }
  function say(html) { return '<div class="doyel-say">' + doyel() + '<div class="bubble">' + html + '</div></div>'; }

  function tile(o) {
    return '<a class="tile" href="' + o.href + '"' + (o.color ? ' style="--tc:' + o.color + '"' : '') + '><span class="ic">' + icon(o.icon) + '</span><b>' + o.title + '</b>' + (o.sub ? '<small>' + o.sub + '</small>' : '') +
      (o.count ? '<span class="cnt' + (o.countG ? ' g' : '') + '">' + bn(o.count) + '</span>' : '') + '</a>';
  }

  /* নিচ থেকে ওঠা শিট: html দেখিয়ে বন্ধ করার ফাংশন ফেরত দেয় */
  function sheet(html, onMount) {
    var bg = document.createElement('div');
    bg.className = 'sheet-bg';
    bg.innerHTML = '<div class="sheet" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(bg);
    var prev = document.activeElement;
    function close() { if (!bg.isConnected) return; bg.remove(); document.removeEventListener('keydown', key); if (prev && prev.focus) prev.focus(); }
    function key(e) { if (e.key === 'Escape') close(); }
    bg.addEventListener('click', function (e) { if (e.target === bg || e.target.closest('[data-close]')) close(); });
    document.addEventListener('keydown', key);
    var f = bg.querySelector('textarea, input, button'); if (f) setTimeout(function () { f.focus(); }, 50);
    if (onMount) onMount(bg.querySelector('.sheet'), close);
    window.addEventListener('hashchange', close, { once: true });
    return close;
  }

  /* কনফেটি (নিজস্ব ছোট কোড; “কম অ্যানিমেশন” চালু থাকলে চলে না) */
  function confetti() {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.getAttribute('data-lite') === '1') return;
    var c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
    var x = c.getContext('2d'), W = c.width = innerWidth, Hh = c.height = innerHeight, cols = ['#00704a', '#34c38f', '#f5a524', '#e8344a', '#2563eb', '#7c3aed'];
    var ps = []; for (var i = 0; i < 110; i++) ps.push({ x: W / 2 + (Math.random() - .5) * 120, y: Hh * .35, vx: (Math.random() - .5) * 11, vy: -Math.random() * 11 - 4, r: Math.random() * 6 + 4, c: cols[i % cols.length], a: Math.random() * 6, va: (Math.random() - .5) * .3 });
    var t0 = performance.now();
    (function f(t) {
      x.clearRect(0, 0, W, Hh);
      ps.forEach(function (p) { p.vy += .32; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); x.restore(); });
      if (t - t0 < 2200) requestAnimationFrame(f); else c.remove();
    })(t0);
  }

  /* শেষ n দিনের বার-চার্ট (মিনিট) */
  function bars(list, goalMin) {
    var max = Math.max.apply(null, list.map(function (d) { return d.s || 0; }).concat([(goalMin || 20) * 60]));
    return '<div class="chart-bars" role="img" aria-label="প্রতিদিনের পড়ার সময়">' + list.map(function (d) {
      var m = Math.round((d.s || 0) / 60), h = Math.round((d.s || 0) / max * 100);
      var lab = U.fmtDate(d.day * 86400000).split(' ')[0];
      return '<div title="' + U.fmtDate(d.day * 86400000) + ': ' + bn(m) + ' মিনিট, ' + bn(d.q || 0) + 'টি প্রশ্ন"><i class="' + (d.g ? 'met' : '') + '" style="height:' + h + '%"></i><span>' + lab + '</span></div>';
    }).join('') + '</div>';
  }
  /* সাপ্তাহিক ঘরের মানচিত্র (শেষ ১৫ সপ্তাহ) */
  function heat() {
    var a = U.store.get('activity', []), set = {}, D = U.store.get('day_stats', {}), used = {}, P = window.Track ? Track.prog() : { used: [] };
    a.forEach(function (k) { set[k] = 1; }); (P.used || []).forEach(function (k) { used[k] = 1; });
    var t = U.dayNumber(Date.now()), dow = new Date().getDay(), start = t - dow - 7 * 14, out = '';
    for (var k = start; k <= t; k++) {
      var d = D[k], lvl = !set[k] ? 0 : !d ? 1 : d.s >= 1800 || d.q >= 40 ? 3 : d.s >= 600 || d.q >= 15 ? 2 : 1;
      out += '<i class="' + (used[k] ? 'sh' : lvl ? 'h' + lvl : '') + '" title="' + U.fmtDate(k * 86400000) + (used[k] ? ' — স্ট্রিক-ঢাল' : set[k] ? ' — পড়েছেন' : '') + '"></i>';
    }
    return '<div class="heat" role="img" aria-label="গত ১৫ সপ্তাহের পড়ার দিন">' + out + '</div>';
  }

  function greet() { var h = new Date().getHours(); return h < 5 ? 'শুভ রাত্রি' : h < 12 ? 'শুভ সকাল' : h < 16 ? 'শুভ দুপুর' : h < 19 ? 'শুভ বিকাল' : 'শুভ সন্ধ্যা'; }
  function daysTo(iso) { if (!iso) return null; var d = new Date(iso + 'T00:00:00+06:00'); return Math.ceil((d - Date.now()) / 86400000); }

  // ছোট পর্দায় data-fit চিত্র পর্দার মাপে ছোট হয়। তাতে চিত্রের সবচেয়ে ছোট লেখা ১০px-এর নিচে নামলে
  // চিত্রটিকে ততটুকু চওড়া রাখা হয় এবং পাশে সরিয়ে দেখা যায় (figure-এ overflow-x: auto)।
  var FIG_MIN_PX = 10;
  function fitFigs(root) {
    if (!root) return;
    root.querySelectorAll('figure svg[data-fit]').forEach(function (s) {
      var fig = s.closest('figure'), vb = (s.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number);
      s.style.minWidth = ''; if (fig) fig.classList.remove('fig-scroll');
      if (!fig || !vb[2] || !s.getClientRects().length) return;
      var minF = Infinity;
      s.querySelectorAll('text').forEach(function (t) { var f = parseFloat(getComputedStyle(t).fontSize); if (f > 0 && f < minF) minF = f; });
      if (!isFinite(minF)) return;
      var need = Math.ceil(vb[2] * FIG_MIN_PX / minF);
      if (need > s.getBoundingClientRect().width + 1) { s.style.minWidth = need + 'px'; fig.classList.add('fig-scroll'); }
    });
  }

  var loaded = {};
  function loadScript(src) {
    return loaded[src] = loaded[src] || new Promise(function (res, rej) {
      var s = document.createElement('script'); s.src = src; s.onload = res;
      s.onerror = function () { delete loaded[src]; s.remove(); rej(); };
      document.body.appendChild(s);
    });
  }
  window.UI = { loadScript: loadScript, fitFigs: fitFigs, ring: ring, stars: stars, IMP: IMP, mlv: mlv, lvbar: lvbar, legend: legend, doyel: doyel, say: say, tile: tile, sheet: sheet, confetti: confetti, bars: bars, heat: heat, greet: greet, daysTo: daysTo };
})();
