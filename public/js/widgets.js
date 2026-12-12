/* ===================== হাতে-কলমে: ইন্টারঅ্যাক্টিভ যন্ত্র =====================
 * নিজে মান বদলে দেখলে সূত্র মনে থাকে। পাঠের ভেতরে <div data-widget="ohm"></div> দিলে সেখানেও বসে যায়।
 * একক রূপান্তরের মানগুলো প্রমিত সংজ্ঞা থেকে; জমির স্থানীয় এককে অঞ্চলভেদে পার্থক্য থাকতে পারে। */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon;
  function num(x, d) { if (!isFinite(x)) return '—'; var r = Math.round(x * Math.pow(10, d == null ? 3 : d)) / Math.pow(10, d == null ? 3 : d); return bn(r.toLocaleString('en-US', { maximumFractionDigits: d == null ? 3 : d })); }
  function en(s) { return String(s).replace(/[০-৯]/g, function (c) { return '০১২৩৪৫৬৭৮৯'.indexOf(c); }).replace(/,/g, '').trim(); }

  var W = {
    ohm: { t: 'ওহমের সূত্র ও বৈদ্যুতিক ক্ষমতা', s: 'ভোল্টেজ ও রোধ বদলে কারেন্ট আর ক্ষমতা দেখুন', ic: 'zap', c: '#f59e0b',
      html: '<div class="wg"><label>ভোল্টেজ, V <b data-o="v"></b></label><input type="range" min="1" max="240" value="220" data-i="v"><label>রোধ, R (ওহম) <b data-o="r"></b></label><input type="range" min="1" max="1000" value="484" data-i="r">' +
        '<div class="kpis" style="margin-top:12px"><div class="kpi"><b data-o="i"></b><span>কারেন্ট I = V ÷ R</span></div><div class="kpi"><b data-o="p"></b><span>ক্ষমতা P = V × I</span></div><div class="kpi"><b data-o="u"></b><span>১০ ঘণ্টায় খরচ</span></div></div>' +
        '<p class="small muted" data-o="note"></p></div>',
      run: function (el) {
        var v = +el.querySelector('[data-i="v"]').value, r = +el.querySelector('[data-i="r"]').value, i = v / r, p = v * i;
        el.querySelector('[data-o="v"]').textContent = bn(v) + ' V'; el.querySelector('[data-o="r"]').textContent = bn(r) + ' Ω';
        el.querySelector('[data-o="i"]').textContent = num(i, 3) + ' A'; el.querySelector('[data-o="p"]').textContent = num(p, 1) + ' W';
        el.querySelector('[data-o="u"]').textContent = num(p * 10 / 1000, 2) + ' ইউনিট';
        el.querySelector('[data-o="note"]').textContent = 'লক্ষ করুন: ভোল্টেজ একই রেখে রোধ দ্বিগুণ করলে কারেন্ট অর্ধেক হয় (I ∝ 1/R)। ২২০ V-এ ৪৮৪ Ω রোধ মানে প্রায় ১০০ W-এর একটি বাতি। ১ ইউনিট = ১ কিলোওয়াট-ঘণ্টা।';
      } },
    base: { t: 'সংখ্যা পদ্ধতির রূপান্তর', s: 'দশমিক, বাইনারি, অক্টাল ও হেক্সা — ধাপসহ', ic: 'grid', c: '#2563eb',
      html: '<div class="wg"><div class="grid cols-2"><div><label>যে পদ্ধতিতে লিখছেন</label><select class="input" data-i="from"><option value="10">দশমিক (১০)</option><option value="2">বাইনারি (২)</option><option value="8">অক্টাল (৮)</option><option value="16">হেক্সাডেসিমেল (১৬)</option></select></div><div><label>সংখ্যা</label><input class="input" data-i="n" value="45" inputmode="text" autocomplete="off"></div></div>' +
        '<div class="kpis" style="margin-top:12px"><div class="kpi"><b data-o="d"></b><span>দশমিক</span></div><div class="kpi"><b data-o="b"></b><span>বাইনারি</span></div><div class="kpi"><b data-o="o"></b><span>অক্টাল</span></div><div class="kpi"><b data-o="h"></b><span>হেক্সা</span></div></div><div class="small" data-o="steps" style="margin-top:10px"></div></div>',
      run: function (el) {
        var from = +el.querySelector('[data-i="from"]').value, raw = en(el.querySelector('[data-i="n"]').value).toUpperCase();
        var ok = raw && new RegExp('^[' + '0123456789ABCDEF'.slice(0, from) + ']+$').test(raw), d = ok ? parseInt(raw, from) : NaN;
        if (!ok || !isFinite(d) || d > 1e12) { ['d', 'b', 'o', 'h'].forEach(function (k) { el.querySelector('[data-o="' + k + '"]').textContent = '—'; }); el.querySelector('[data-o="steps"]').textContent = raw ? 'এই পদ্ধতিতে সংখ্যাটি বৈধ নয়।' : ''; return; }
        el.querySelector('[data-o="d"]').textContent = bn(d); el.querySelector('[data-o="b"]').textContent = bn(d.toString(2));
        el.querySelector('[data-o="o"]').textContent = bn(d.toString(8)); el.querySelector('[data-o="h"]').textContent = d.toString(16).toUpperCase().replace(/\d/g, function (x) { return bn(x); });
        var st = '';
        if (from === 10 && d > 0 && d < 4096) {
          var x = d, rows = [];
          while (x > 0) { rows.push(bn(x) + ' ÷ ২ = ' + bn(Math.floor(x / 2)) + ', ভাগশেষ <b>' + bn(x % 2) + '</b>'); x = Math.floor(x / 2); }
          st = '<b>দশমিক → বাইনারি:</b> বারবার ২ দিয়ে ভাগ, ভাগশেষ নিচ থেকে ওপরে পড়ুন।<br>' + rows.join('<br>');
        } else if (from !== 10) {
          var digits = raw.split('').reverse();
          st = '<b>' + bn(from) + '-ভিত্তিক → দশমিক:</b> ' + digits.map(function (c, i) { return bn(parseInt(c, from)) + '×' + bn(from) + '<sup>' + bn(i) + '</sup>'; }).reverse().join(' + ') + ' = <b>' + bn(d) + '</b>';
        }
        el.querySelector('[data-o="steps"]').innerHTML = st;
      } },
    land: { t: 'জমি ও ক্ষেত্রফলের একক', s: 'শতক, কাঠা, বিঘা, একর, বর্গফুট, বর্গমিটার', ic: 'map', c: '#16a34a',
      html: '<div class="wg"><div class="grid cols-2"><div><label>পরিমাণ</label><input class="input" data-i="n" value="1" inputmode="decimal" autocomplete="off"></div><div><label>একক</label><select class="input" data-i="u"></select></div></div><div class="tbl-wrap" style="margin-top:12px"><table class="tbl"><tbody data-o="t"></tbody></table></div>' +
        '<p class="small muted">প্রমিত হিসাব: ১ একর = ১০০ শতক = ৪৩,৫৬০ বর্গফুট; ১ শতক = ৪৩৫.৬ বর্গফুট; ১ কাঠা = ৭২০ বর্গফুট = ১৬ ছটাক; ১ বিঘা = ২০ কাঠা = ১৪,৪০০ বর্গফুট (প্রায় ৩৩ শতক)। কোনো কোনো অঞ্চলে বিঘা-কাঠার স্থানীয় মাপ আলাদা — দলিলে উল্লিখিত মাপই চূড়ান্ত।</p></div>',
      units: [['sqft', 'বর্গফুট', 1], ['sqm', 'বর্গমিটার', 10.7639104], ['chhatak', 'ছটাক', 45], ['shotok', 'শতক (শতাংশ)', 435.6], ['katha', 'কাঠা', 720], ['bigha', 'বিঘা', 14400], ['acre', 'একর', 43560], ['hectare', 'হেক্টর', 107639.104]],
      init: function (el) { el.querySelector('[data-i="u"]').innerHTML = this.units.map(function (u) { return '<option value="' + u[0] + '"' + (u[0] === 'shotok' ? ' selected' : '') + '>' + u[1] + '</option>'; }).join(''); },
      run: function (el) {
        var n = parseFloat(en(el.querySelector('[data-i="n"]').value)), uk = el.querySelector('[data-i="u"]').value, U0 = this.units.find(function (u) { return u[0] === uk; }), sq = n * U0[2];
        el.querySelector('[data-o="t"]').innerHTML = isFinite(sq) ? this.units.map(function (u) { return '<tr' + (u[0] === uk ? ' style="font-weight:700"' : '') + '><td>' + u[1] + '</td><td>' + num(sq / u[2], 4) + '</td></tr>'; }).join('') : '';
      } },
    profit: { t: 'শতকরা ও লাভ-ক্ষতি', s: 'ক্রয়মূল্য ও বিক্রয়মূল্য দিন — ধাপসহ হিসাব', ic: 'target', c: '#e8344a',
      html: '<div class="wg"><div class="grid cols-2"><div><label>ক্রয়মূল্য (টাকা)</label><input class="input" data-i="c" value="800" inputmode="decimal"></div><div><label>বিক্রয়মূল্য (টাকা)</label><input class="input" data-i="s" value="1000" inputmode="decimal"></div></div><div class="explain" data-o="r" style="margin-top:12px"></div>' +
        '<p class="small muted">মনে রাখুন: লাভ-ক্ষতির শতকরা হিসাব সবসময় <b>ক্রয়মূল্যের</b> ওপর। শর্টকাট: ২৫% লাভে বিক্রি = ক্রয়মূল্য × ৫/৪; ২০% ক্ষতিতে বিক্রি = ক্রয়মূল্য × ৪/৫।</p></div>',
      run: function (el) {
        var c = parseFloat(en(el.querySelector('[data-i="c"]').value)), s = parseFloat(en(el.querySelector('[data-i="s"]').value)), r = el.querySelector('[data-o="r"]');
        if (!(c > 0) || !(s >= 0)) { r.textContent = 'সঠিক মূল্য দিন।'; return; }
        var d = s - c, p = d / c * 100;
        r.innerHTML = d === 0 ? 'লাভ বা ক্ষতি কোনোটিই নয়।' : '<b>' + (d > 0 ? 'লাভ' : 'ক্ষতি') + ' = ' + num(Math.abs(d), 2) + ' টাকা</b><br>' + (d > 0 ? 'লাভের' : 'ক্ষতির') + ' হার = (' + num(Math.abs(d), 2) + ' ÷ ' + num(c, 2) + ') × ১০০ = <b>' + num(Math.abs(p), 2) + '%</b>';
      } },
    temp: { t: 'তাপমাত্রার রূপান্তর', s: 'সেলসিয়াস, ফারেনহাইট ও কেলভিন', ic: 'sun', c: '#7c3aed',
      html: '<div class="wg"><label>সেলসিয়াস <b data-o="cv"></b></label><input type="range" min="-50" max="150" value="37" data-i="c"><div class="kpis" style="margin-top:12px"><div class="kpi"><b data-o="f"></b><span>ফারেনহাইট = C × ৯/৫ + ৩২</span></div><div class="kpi"><b data-o="k"></b><span>কেলভিন = C + ২৭৩.১৫</span></div></div><p class="small muted">মনে রাখার জোড়া: ০°C = ৩২°F (পানি জমে বরফ), ১০০°C = ২১২°F (পানি ফোটে), ৩৭°C ≈ ৯৮.৬°F (শরীরের তাপ), −৪০°C = −৪০°F।</p></div>',
      run: function (el) {
        var c = +el.querySelector('[data-i="c"]').value;
        el.querySelector('[data-o="cv"]').textContent = bn(c) + '°C'; el.querySelector('[data-o="f"]').textContent = num(c * 9 / 5 + 32, 1) + '°F'; el.querySelector('[data-o="k"]').textContent = num(c + 273.15, 2) + ' K';
      } }
  };

  function mountOne(el) {
    var id = el.getAttribute('data-widget'), w = W[id]; if (!w || el.getAttribute('data-ready')) return;
    el.setAttribute('data-ready', '1'); el.classList.add('widget-box');
    el.innerHTML = '<div class="wg-h">' + icon(w.ic) + ' <b>হাতে-কলমে: ' + esc(w.t) + '</b></div>' + w.html;
    if (w.init) w.init(el);
    var go = function () { w.run(el); };
    el.addEventListener('input', go); el.addEventListener('change', go); go();
  }
  function mount(root) { (root || document).querySelectorAll('[data-widget]').forEach(mountOne); }

  function render(app, id) {
    if (id && W[id]) {
      app.innerHTML = '<div class="breadcrumb"><a href="#/lab">হাতে-কলমে</a> › ' + esc(W[id].t) + '</div><h1>' + esc(W[id].t) + '</h1><div class="card" data-widget="' + id + '"></div>';
      mount(app); return;
    }
    app.innerHTML = '<div class="hub-head"><div><h1>হাতে-কলমে</h1><p>মান বদলে নিজের চোখে সূত্রের কাজ দেখুন — মুখস্থ নয়, বুঝে শেখা।</p></div></div><div class="tiles">' +
      Object.keys(W).map(function (k) { return UI.tile({ href: '#/lab/' + k, icon: W[k].ic, title: W[k].t, sub: W[k].s, color: W[k].c }); }).join('') + '</div>';
  }

  window.Widgets = { render: render, mount: mount, list: Object.keys(W) };
})();
