/* প্রশ্নব্যাংক: ডিপ্লোমা কম্পিউটার টেকনোলজি — ভাগ ১ (হিসাবনির্ভর)
 * সংখ্যা পদ্ধতি, কোড, লজিক, আর্কিটেকচার, অপারেটিং সিস্টেম, C প্রোগ্রামিং, ডাটা স্ট্রাকচার।
 * প্রতিটি উত্তর এখানেই গণনা করা হয় (C-এর পূর্ণসংখ্যা ভাগ, পেজ ফল্ট, পোস্টফিক্স ইত্যাদি) — হাতে টাইপ করা উত্তর নেই।
 */
(function () {
  /* বাংলা সম্বন্ধ পদ: ব্যঞ্জনান্তে “ের”, স্বরান্তে “র”, ইংরেজি/সংখ্যার পরে “-এর” */
  function er(w) { w = String(w); var c = w.slice(-1); if (/[A-Za-z0-9)\]%²³'"”]/.test(c)) return w + '-এর'; if (c === 'ং') return w.slice(0, -1) + 'ঙের'; if (c === 'ৎ') return w.slice(0, -1) + 'তের'; if (/[ািীুূৃেৈোৌঅআইঈউঊঋএঐওঔ]/.test(c)) return w + 'র'; return w + 'ের'; }

  function pad(s, w) { s = String(s); while (s.length < w) s = '0' + s; return s; }
  function bin(n, w) { return pad(n.toString(2), w || 0); }
  function hex(n) { return n.toString(16).toUpperCase(); }
  function trunc(x) { return x < 0 ? Math.ceil(x) : Math.floor(x); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function range(a, z, s) { var o = []; for (var i = a; i <= z; i += (s || 1)) o.push(i); return o; }
  function rev(s) { return String(s).split('').reverse().join(''); }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }

  function tools(T) {
    function opt(q, ans, cands, t, e) {
      var w = [], A = String(ans);
      cands.forEach(function (c) { if (c === undefined || c === null) return; c = String(c); if (c && c !== A && w.indexOf(c) < 0) w.push(c); });
      T.q(q, A, w, t, e);
    }
    /* সংখ্যার উত্তর: সম্ভাব্য ভুলগুলো (extra) আগে, তারপর কাছাকাছি মান */
    function num(q, ans, t, e, extra, unit) {
      unit = unit || '';
      var A = r2(ans), step = Math.abs(A) < 10 ? 1 : Math.max(1, Math.round(Math.abs(A) * 0.1));
      if (!Number.isInteger(A) && Math.abs(A) < 10) step = 0.5;
      var ex = T.shuffle((extra || []).map(r2)), g = T.shuffle([A + step, A - step, A + 2 * step, A - 2 * step, A * 2, A + 3 * step].map(r2));
      var c = ex.filter(function (v) { return isFinite(v); }).concat(g.filter(function (v) {
        return isFinite(v) && (A < 0 || v >= 0) && (!Number.isInteger(A) || Number.isInteger(v));
      }));
      opt(q, String(A) + unit, c.map(function (v) { return String(v) + unit; }), t, e);
    }
    function lim(a, n) { return a.length <= n ? a : T.shuffle(a).slice(0, n); }
    return { opt: opt, num: num, lim: lim };
  }

  /* ================= সংখ্যা পদ্ধতি ও কোড ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim;
    var t1 = 'সংখ্যা পদ্ধতি', t2 = 'কোড ও পরিপূরক';
    function near(n, f, max) {
      var c = [n + 1, n - 1, n + 2, n - 2, n + 4, n - 4, n ^ 1, n ^ 2, n + 8, n - 8, n * 2, n >> 1, n + 16];
      return T.shuffle(c.filter(function (v) { return v > 0 && v !== n && (!max || v <= max); })).map(f);
    }
    function expl(s, base) {
      var parts = [], L = s.length;
      s.split('').forEach(function (ch, i) {
        var d = parseInt(ch, base), p = Math.pow(base, L - 1 - i);
        if (d) parts.push(base === 2 ? String(p) : (p === 1 ? String(d) : d + '×' + p));
      });
      return parts.join(' + ');
    }
    function grp(b, k) { // বাইনারিকে ডান দিক থেকে k বিটের দলে ভাগ
      while (b.length % k) b = '0' + b;
      var o = []; for (var i = 0; i < b.length; i += k) o.push(b.substr(i, k)); return o.join(' ');
    }
    var oct = function (n) { return n.toString(8); };
    var nums = lim(range(5, 255), 130).concat(lim(range(256, 1023), 50));

    nums.forEach(function (n) {
      var b = bin(n);
      opt('দশমিক ' + n + ' এর বাইনারি রূপ কোনটি?', b, (n % 2 ? [rev(b)] : []).concat(near(n, bin)), t1,
        n + ' কে বারবার ২ দিয়ে ভাগ করে ভাগশেষ নিচ থেকে ওপরে পড়লে ' + b + '। যাচাই: ' + expl(b, 2) + ' = ' + n + '।');
    });
    lim(nums, 140).forEach(function (n) {
      var b = bin(n), rb = rev(b).replace(/^0+/, '');
      num('বাইনারি ' + b + ' এর দশমিক মান কত?', n, t1, 'স্থানীয় মান যোগ: ' + expl(b, 2) + ' = ' + n + '।', [rb ? parseInt(rb, 2) : n + 3, n + 1, n - 1]);
    });
    lim(nums, 90).forEach(function (n) {
      var o = oct(n);
      opt('দশমিক ' + n + ' এর অক্টাল রূপ কোনটি?', o, [rev(o).replace(/^0+/, '')].concat(near(n, oct)), t1, n + ' কে ৮ দিয়ে বারবার ভাগ করে ভাগশেষ নিচ থেকে: ' + o + '।');
      num('অক্টাল ' + o + ' এর দশমিক মান কত?', n, t1, expl(o, 8) + ' = ' + n + '।', [parseInt(o, 10), parseInt(o, 16), n + 8, n - 1]);
    });
    lim(nums, 110).forEach(function (n) {
      var h = hex(n);
      opt('দশমিক ' + n + ' এর হেক্সাডেসিমেল রূপ কোনটি?', h, [rev(h).replace(/^0+/, '')].concat(near(n, hex)), t1, n + ' কে ১৬ দিয়ে ভাগ করে ভাগশেষ নিচ থেকে (10 = A … 15 = F): ' + h + '।');
      num('হেক্সাডেসিমেল ' + h + ' এর দশমিক মান কত?', n, t1, expl(h, 16) + ' = ' + n + ' (A = 10, B = 11, C = 12, D = 13, E = 14, F = 15)।', [n + 16, n - 16, n + 1, /^\d+$/.test(h) ? parseInt(h, 10) : n + 10]);
    });
    lim(nums, 100).forEach(function (n) {
      var b = bin(n), h = hex(n), o = oct(n);
      opt('বাইনারি ' + b + ' এর হেক্সাডেসিমেল রূপ কোনটি?', h, near(n, hex), t1, 'ডান দিক থেকে ৪ বিটের দল: ' + grp(b, 4) + ' → ' + h + '।');
      opt('হেক্সাডেসিমেল ' + h + ' এর বাইনারি রূপ কোনটি?', b, near(n, bin), t1, 'প্রতিটি হেক্সা অঙ্ক = ৪ বিট: ' + grp(b, 4) + '।');
      opt('বাইনারি ' + b + ' এর অক্টাল রূপ কোনটি?', o, near(n, oct), t1, 'ডান দিক থেকে ৩ বিটের দল: ' + grp(b, 3) + ' → ' + o + '।');
    });
    lim(nums, 50).forEach(function (n) {
      var o = oct(n), h = hex(n);
      opt('অক্টাল ' + o + ' এর হেক্সাডেসিমেল রূপ কোনটি?', h, near(n, hex).concat([o]), t1, 'অক্টাল → বাইনারি (' + grp(bin(n), 3) + ') → ৪ বিটের দল (' + grp(bin(n), 4) + ') → ' + h + '।');
    });
    // ভগ্নাংশ
    var FR = [[0.5, '1'], [0.25, '01'], [0.75, '11'], [0.125, '001'], [0.375, '011'], [0.625, '101'], [0.875, '111']];
    lim(range(1, 40), 40).forEach(function (n) {
      var f = T.pick(FR), v = n + f[0], ans = bin(n) + '.' + f[1];
      var others = FR.filter(function (x) { return x[1] !== f[1]; }).map(function (x) { return bin(n) + '.' + x[1]; });
      opt('দশমিক ' + v + ' এর বাইনারি রূপ কোনটি?', ans, [bin(n) + '.' + rev(f[1]), bin(n + 1) + '.' + f[1]].concat(T.shuffle(others)), t1,
        'পূর্ণাংশ ' + n + ' = ' + bin(n) + '; ভগ্নাংশ ' + f[0] + ' কে বারবার ২ দিয়ে গুণ করে পূর্ণাংশ ওপর থেকে: .' + f[1] + '।');
      num('বাইনারি ' + ans + ' এর দশমিক মান কত?', v, t1, 'দশমিক বিন্দুর ডানে ঘাত ১/২, ১/৪, ১/৮ … ; ' + bin(n) + ' = ' + n + ', .' + f[1] + ' = ' + f[0] + '।', [n + 1 - f[0], n + f[0] / 2, v + 1, n]);
    });
    // বাইনারি গাণিতিক কাজ
    lim(range(5, 63), 45).forEach(function (a) {
      var b = T.int(3, 63), s = a + b;
      opt('বাইনারি যোগ: ' + bin(a) + ' + ' + bin(b) + ' = ?', bin(s), [bin(a ^ b), bin(a | b), bin(s + 1), bin(s - 1), bin(s + 2)], t1, a + ' + ' + b + ' = ' + s + ' = ' + bin(s) + ' (1 + 1 = 10, হাতে 1)।');
      if (a > b) opt('বাইনারি বিয়োগ: ' + bin(a) + ' − ' + bin(b) + ' = ?', bin(a - b), [bin(a ^ b), bin(a - b + 1), bin(Math.max(1, a - b - 1)), bin(a - b + 2), bin(a + b)], t1, a + ' − ' + b + ' = ' + (a - b) + ' = ' + bin(a - b) + '।');
    });
    lim(range(3, 15), 13).forEach(function (a) {
      var b = T.int(2, 15), p = a * b;
      opt('বাইনারি গুণ: ' + bin(a) + ' × ' + bin(b) + ' = ?', bin(p), [bin(p + 1), bin(p - 1), bin(p + 2), bin(a + b), bin(p * 2)], t1, a + ' × ' + b + ' = ' + p + ' = ' + bin(p) + '।');
    });
    // প্রয়োজনীয় বিট, সর্বোচ্চ মান
    lim(range(2, 70000), 70).forEach(function (n) {
      var L = n.toString(2).length;
      num('দশমিক ' + n + ' কে বাইনারিতে লিখতে কমপক্ষে কয়টি বিট লাগবে?', L, t1, '2^' + (L - 1) + ' = ' + Math.pow(2, L - 1) + ' ≤ ' + n + ' < 2^' + L + ' = ' + Math.pow(2, L) + ', তাই ' + L + ' বিট।', [L - 1, L + 1]);
    });
    range(2, 20).forEach(function (n) {
      num(n + ' বিট দিয়ে সর্বোচ্চ কোন অঋণাত্মক (unsigned) পূর্ণসংখ্যা লেখা যায়?', Math.pow(2, n) - 1, t1, 'সর্বোচ্চ মান = 2ⁿ − 1 = ' + (Math.pow(2, n) - 1) + '।', [Math.pow(2, n), Math.pow(2, n - 1) - 1, Math.pow(2, n - 1)]);
      num(n + ' বিট দিয়ে মোট কয়টি ভিন্ন মান প্রকাশ করা যায়?', Math.pow(2, n), t1, 'প্রতি বিটে ২টি অবস্থা: 2ⁿ = ' + Math.pow(2, n) + '।', [Math.pow(2, n) - 1, 2 * n, Math.pow(2, n + 1)]);
    });
    var RG = [4, 6, 8, 10, 12, 16, 20, 24, 32];
    function rg(n) { return '−' + Math.pow(2, n - 1) + ' থেকে +' + (Math.pow(2, n - 1) - 1); }
    RG.forEach(function (n) {
      var P = Math.pow(2, n - 1);
      opt(n + ' বিটের ২-এর পরিপূরক (signed) পদ্ধতিতে সংখ্যার পরিসর কত?', rg(n), ['−' + (P - 1) + ' থেকে +' + (P - 1), '−' + P + ' থেকে +' + P, '0 থেকে ' + (2 * P - 1), rg(n === 4 ? 8 : n - 2)], t2,
        'পরিসর −2ⁿ⁻¹ থেকে 2ⁿ⁻¹ − 1। (±' + (P - 1) + ' হয় চিহ্ন-মান ও ১-এর পরিপূরকে, যেখানে শূন্যের দুটি রূপ।)');
    });
    // পরিপূরক
    lim(range(1, 127), 80).forEach(function (n) {
      var b8 = bin(n, 8), one = bin(255 - n, 8), two = bin((256 - n) & 255, 8);
      opt('৮ বিটের ' + b8 + ' এর ১-এর পরিপূরক কোনটি?', one, [two, rev(b8), bin((255 - n) ^ 1, 8), bin((255 - n) ^ 128, 8)], t2, 'প্রতিটি 0 → 1 এবং 1 → 0: ' + one + '।');
      opt('৮ বিটের ' + b8 + ' এর ২-এর পরিপূরক কোনটি?', two, [one, rev(b8), bin(((256 - n) & 255) ^ 2, 8), bin(((256 - n) & 255) ^ 128, 8)], t2, '১-এর পরিপূরক ' + one + ' + 1 = ' + two + '।');
      opt('৮ বিটে −' + n + ' কে ২-এর পরিপূরক পদ্ধতিতে কীভাবে লেখা হয়?', two, [one, '1' + bin(n, 7), b8, bin(((256 - n) & 255) ^ 1, 8)], t2, n + ' = ' + b8 + '; উল্টে ' + one + '; 1 যোগ করে ' + two + '। (1' + bin(n, 7) + ' হলো চিহ্ন-মান রূপ।)');
    });
    lim(range(128, 255), 50).forEach(function (u) {
      var b8 = bin(u, 8), v = u - 256;
      num('৮ বিটের ২-এর পরিপূরক সংখ্যা ' + b8 + ' এর দশমিক মান কত?', v, t2, 'MSB 1, তাই ঋণাত্মক: ' + u + ' − 256 = ' + v + '।', [u, -(u - 128), v + 1, -(255 - u)]);
    });
    // BCD, Excess-3, গ্রে
    function bcd(n, add) { return String(n).split('').map(function (d) { return bin(+d + (add || 0), 4); }).join(' '); }
    lim(range(10, 999), 90).forEach(function (n) {
      var c = bcd(n), pure = grp(bin(n), 4);
      opt('দশমিক ' + n + ' এর BCD (8421) রূপ কোনটি?', c, [pure, bcd(n, 3), bcd(n + 1), bcd(n - 1), bcd(+rev(String(n)) || n + 2)], t2, 'প্রতিটি দশমিক অঙ্ককে আলাদাভাবে ৪ বিটে: ' + c + '। (' + pure + ' হলো সম্পূর্ণ সংখ্যার বাইনারি।)');
      num('BCD ' + c + ' এর দশমিক মান কত?', n, t2, 'প্রতি ৪ বিটে একটি অঙ্ক: ' + String(n).split('').join(', ') + ' → ' + n + '।', [parseInt(c.replace(/ /g, ''), 2), n + 1, +rev(String(n)) || n + 10]);
    });
    lim(range(0, 99), 40).forEach(function (n) {
      var e3 = bcd(n, 3);
      opt('দশমিক ' + n + ' এর Excess-3 কোড কোনটি?', e3, [bcd(n), bcd(n + 1, 3), bcd(Math.max(0, n - 1), 3), grp(bin(n + 3), 4)], t2, 'প্রতিটি অঙ্কে ৩ যোগ করে ৪ বিটে: ' + e3 + '।');
    });
    function gray(n) { return n ^ (n >> 1); }
    function ungray(g) { var b = g; for (var s = g >> 1; s; s >>= 1) b ^= s; return b; }
    range(1, 63).forEach(function (n) {
      var w = n < 16 ? 4 : 6, g = bin(gray(n), w), b = bin(n, w), mask = (1 << w) - 1;
      opt('বাইনারি ' + b + ' এর গ্রে কোড কোনটি?', g, [b, bin((n ^ (n << 1)) & mask, w), bin(gray((n + 1) & mask), w), bin(gray(n - 1), w), bin(ungray(n), w)], t2, 'প্রথম বিট একই; তারপর পাশাপাশি দুই বিটের XOR: ' + g + '।');
      if (n % 2) opt('গ্রে কোড ' + g + ' এর বাইনারি রূপ কোনটি?', b, [g, bin(gray(gray(n)), w), bin(n ^ 1, w), bin((n + 2) & mask, w)], t2, 'প্রথম বিট একই; প্রতিটি পরের বাইনারি বিট = আগের বাইনারি বিট ⊕ বর্তমান গ্রে বিট: ' + b + '।');
    });
    // ASCII
    var UP = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', LO = UP.toLowerCase();
    UP.split('').forEach(function (ch, i) {
      var c = 65 + i;
      num('ASCII কোডে \'' + ch + '\' এর দশমিক মান কত?', c, t2, '\'A\' = 65 থেকে গুনে: ' + ch + ' = ' + c + '।', [c + 32, c + 1, c - 1]);
      num('ASCII কোডে \'' + LO[i] + '\' এর দশমিক মান কত?', c + 32, t2, '\'a\' = 97; ছোট হাতের অক্ষর বড় হাতেরটির চেয়ে 32 বেশি।', [c, c + 33, c + 31]);
      opt('ASCII মান ' + c + ' কোন অক্ষর নির্দেশ করে?', ch, [LO[i], UP[(i + 1) % 26], UP[(i + 25) % 26], UP[(i + 2) % 26]], t2, '65 = A, তাই ' + c + ' = ' + ch + '।');
      if (i % 2 === 0) opt('ASCII মান ' + (c + 32) + ' কোন অক্ষর নির্দেশ করে?', LO[i], [ch, LO[(i + 1) % 26], LO[(i + 25) % 26], UP[(i + 1) % 26]], t2, '97 = a, তাই ' + (c + 32) + ' = ' + LO[i] + '।');
    });
    range(0, 9).forEach(function (d) {
      num('ASCII কোডে অঙ্ক \'' + d + '\' এর দশমিক মান কত?', 48 + d, t2, '\'0\' = 48; তাই \'' + d + '\' = ' + (48 + d) + '।', [d, 65 + d, 49 + d]);
    });
    lim(range(0, 25), 14).forEach(function (i) {
      var c = 65 + i;
      opt('ASCII-তে \'' + UP[i] + '\' এর হেক্সাডেসিমেল মান কোনটি?', hex(c), [hex(c + 32), hex(c + 1), hex(c - 1), String(c)], t2, 'দশমিক ' + c + ' = হেক্সা ' + hex(c) + '।');
    });
  });

  /* ================= ডিজিটাল লজিক ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim;
    var t = 'লজিক গেট ও বুলিয়ান';
    var G = {
      AND: function (a) { return a.every(Boolean) ? 1 : 0; }, OR: function (a) { return a.some(Boolean) ? 1 : 0; },
      NAND: function (a) { return a.every(Boolean) ? 0 : 1; }, NOR: function (a) { return a.some(Boolean) ? 0 : 1; },
      XOR: function (a) { return a.reduce(function (x, y) { return x ^ y; }, 0); }, XNOR: function (a) { return 1 - a.reduce(function (x, y) { return x ^ y; }, 0); }
    };
    var GN = Object.keys(G);
    function col(f, n) { var s = ''; for (var i = 0; i < (1 << n); i++) { var v = []; for (var k = n - 1; k >= 0; k--) v.push((i >> k) & 1); s += f(v); } return s; }
    [2, 3].forEach(function (n) {
      var head = n === 2 ? 'AB = 00, 01, 10, 11 ক্রমে' : 'ABC = 000 থেকে 111 ক্রমে';
      GN.forEach(function (g) {
        var c = col(G[g], n);
        opt(n + '-ইনপুট ' + g + ' গেটের সত্যক সারণির আউটপুট কলাম (' + head + ') কোনটি?', c, GN.filter(function (x) { return x !== g; }).map(function (x) { return col(G[x], n); }), t, g + ': ' + c + '।');
        opt('কোন ' + n + '-ইনপুট গেটের আউটপুট কলাম (' + head + ') ' + c + '?', g, GN.filter(function (x) { return x !== g; }), t, c + ' = ' + g + ' গেট।');
      });
    });
    // নির্দিষ্ট ইনপুটে কোন গেট এই আউটপুট দেয়
    for (var k = 0; k < 40; k++) {
      var n = T.pick([2, 3]), v = []; for (var j = 0; j < n; j++) v.push(T.int(0, 1));
      var want = T.int(0, 1), yes = GN.filter(function (g) { return G[g](v) === want; }), no = GN.filter(function (g) { return G[g](v) !== want; });
      if (yes.length && no.length >= 3) {
        var g = T.pick(yes), lab = (n === 2 ? 'A = ' + v[0] + ', B = ' + v[1] : 'A = ' + v[0] + ', B = ' + v[1] + ', C = ' + v[2]);
        opt(lab + ' ইনপুটে নিচের কোন গেটের আউটপুট ' + want + '?', g, T.shuffle(no), t, no.map(function (x) { return x + ' দেয় ' + (1 - want); }).join('; ') + '; ' + g + ' দেয় ' + want + '।');
      }
    }
    // র‍্যান্ডম বুলিয়ান রাশি
    var VARS = ['A', 'B', 'C'], OPS = [['·', function (a, b) { return a & b; }], ['+', function (a, b) { return a | b; }], ['⊕', function (a, b) { return a ^ b; }]];
    function lit(i, neg) { return { s: VARS[i] + (neg ? '\'' : ''), f: function (v) { return neg ? 1 - v[i] : v[i]; } }; }
    function bop(x, o, y, paren) { return { s: (paren && x.c ? '(' + x.s + ')' : x.s) + ' ' + o[0] + ' ' + (paren && y.c ? '(' + y.s + ')' : y.s), f: function (v) { return o[1](x.f(v), y.f(v)); }, c: 1 }; }
    function minterms(c) { var o = []; c.split('').forEach(function (b, i) { if (b === '1') o.push(i); }); return 'Σm(' + o.join(', ') + ')'; }
    function flip(c, i) { return c.substr(0, i) + (c[i] === '1' ? '0' : '1') + c.substr(i + 1); }
    var seenE = {};
    for (var e = 0; e < 260; e++) {
      var three = e % 3 !== 0, nv = three ? 3 : 2, ids = T.shuffle([0, 1, 2]).slice(0, nv).sort();
      var L = ids.map(function (i) { return lit(i, T.r() < 0.35); });
      var o1 = T.pick(OPS), o2 = T.pick(OPS), ex;
      if (!three) ex = bop(L[0], o1, L[1], true);
      else if (T.r() < 0.5) ex = bop(bop(L[0], o1, L[1], true), o2, L[2], true);
      else ex = bop(L[0], o1, bop(L[1], o2, L[2], true), true);
      if (T.r() < 0.15) { var inner = ex; ex = { s: '(' + inner.s + ')\'', f: function (v) { return 1 - inner.f(v); }, c: 0 }; }
      if (seenE[ex.s]) continue; seenE[ex.s] = 1;
      var c = col(ex.f, 3), cc = col(function (v) { return 1 - ex.f(v); }, 3);
      if (!three) c = col(function (v) { var w = [0, 0, 0]; w[ids[0]] = v[0]; w[ids[1]] = v[1]; return ex.f(w); }, 2);
      var nb = c.length, head = nb === 4 ? VARS[ids[0]] + VARS[ids[1]] + ' = 00, 01, 10, 11 ক্রমে' : 'ABC = 000 থেকে 111 ক্রমে';
      var wr = [flip(c, T.int(0, nb - 1)), flip(c, T.int(0, nb - 1)), c.split('').map(function (b) { return b === '1' ? '0' : '1'; }).join(''), flip(flip(c, 0), nb - 1), flip(c, T.int(0, nb - 1))];
      if (/^(0+|1+)$/.test(c)) continue;
      opt('Y = ' + ex.s + ' এর সত্যক সারণির আউটপুট (' + head + ') কোনটি?', c, wr, t, 'প্রতিটি ইনপুট-সমন্বয়ে রাশিটির মান বসিয়ে: ' + c + '। (\' = NOT, · = AND, + = OR, ⊕ = XOR)');
      if (nb === 8) opt('Y = ' + ex.s + ' কে মিনটার্মের যোগফলে প্রকাশ করলে কোনটি হবে? (ABC-তে A সবচেয়ে বড় বিট)', minterms(c), [minterms(cc), minterms(wr[0]), minterms(wr[1]), minterms(wr[3])], t, 'যে সারিগুলোতে Y = 1, সেগুলোর ক্রমিক নম্বর: ' + minterms(c) + '।');
    }
    // অভেদ ও সরলীকরণ
    var ID = T.table(`
A + A'B|A + B
A + AB|A
A(A + B)|A
A · A'|0
A + A'|1
A + 1|1
A · 0|0
A + 0|A
A · 1|A
A + A|A
A · A|A
(A')'|A
(A + B)(A + C)|A + BC
AB + AB'|A
(A + B)(A + B')|A
(A · B)'|A' + B'
(A + B)'|A' · B'
A'B + AB'|A ⊕ B
AB + A'B'|(A ⊕ B)'
A(A' + B)|AB
AB + A'C + BC|AB + A'C
A ⊕ A|0
A ⊕ 1|A'
A ⊕ 0|A
A ⊕ A'|1
`);
    T.fwd(ID, 0, 1, function (r) { return 'বুলিয়ান রাশি ' + r[0] + ' এর সরল রূপ কোনটি?'; }, t, function (r) { return r[0] + ' = ' + r[1] + ' (বুলিয়ান উপপাদ্য/ডি মরগান)।'; });
    // MUX, ডিকোডার, কাউন্টার, সত্যক সারণি
    range(1, 6).forEach(function (s) {
      var N = Math.pow(2, s);
      num('একটি ' + N + ':1 মাল্টিপ্লেক্সারে কয়টি সিলেক্ট লাইন লাগে?', s, t, '2ˢ = ' + N + ' → s = ' + s + '।', [N / 2, N, s + 1]);
      num(s + 'টি সিলেক্ট লাইনের মাল্টিপ্লেক্সারে সর্বোচ্চ কয়টি ডেটা ইনপুট থাকতে পারে?', N, t, '2ˢ = ' + N + '।', [2 * s, N - 1, N * 2]);
      num('একটি ' + s + '-to-' + N + ' ডিকোডারে ইনপুট ' + s + 'টি হলে আউটপুট লাইন কয়টি?', N, t, 'n ইনপুটে 2ⁿ আউটপুট।', [2 * s, s * s, N * 2]);
    });
    range(2, 10).forEach(function (n) {
      num(n + ' ইনপুটের একটি লজিক সার্কিটের সত্যক সারণিতে কয়টি সারি থাকে?', Math.pow(2, n), t, '2ⁿ = ' + Math.pow(2, n) + '।', [2 * n, n * n, Math.pow(2, n) - 1]);
      num(n + 'টি ফ্লিপ-ফ্লপ দিয়ে তৈরি রিপল কাউন্টার সর্বোচ্চ কোন সংখ্যা পর্যন্ত গুনতে পারে (0 থেকে শুরু)?', Math.pow(2, n) - 1, t, '2ⁿ − 1 = ' + (Math.pow(2, n) - 1) + ' (মোট অবস্থা 2ⁿ)।', [Math.pow(2, n), 2 * n, Math.pow(2, n - 1)]);
    });
    lim(range(3, 1000), 60).forEach(function (N) {
      var b = 0; while ((1 << b) < N) b++;
      num('mod-' + N + ' কাউন্টার তৈরিতে কমপক্ষে কয়টি ফ্লিপ-ফ্লপ লাগবে?', b, t, '2^' + b + ' = ' + (1 << b) + ' ≥ ' + N + ' এবং 2^' + (b - 1) + ' = ' + (1 << (b - 1)) + ' < ' + N + '।', [b - 1, b + 1, Math.ceil(N / 2)]);
    });
    [[16, 4], [64, 4], [256, 4], [64, 8], [8, 2], [16, 2], [32, 2]].forEach(function (x) {
      var N = x[0], m = x[1], k = (N - 1) / (m - 1);
      num(N + ':1 মাল্টিপ্লেক্সার বানাতে কয়টি ' + m + ':1 মাল্টিপ্লেক্সার লাগবে?', k, t, 'স্তরে স্তরে: ' + (function () { var a = [], c = N / m; while (c >= 1) { a.push(c); c = c / m; } return a.join(' + '); })() + ' = ' + k + '।', [N / m, k + 1, k - 1]);
    });
    var FF = T.table(`
SR ফ্লিপ-ফ্লপে S = R = 1|অবৈধ (নিষিদ্ধ) অবস্থা
JK ফ্লিপ-ফ্লপে J = K = 1|আউটপুট উল্টে যায় (টগল)
JK ফ্লিপ-ফ্লপে J = K = 0|আগের অবস্থা বজায় থাকে
D ফ্লিপ-ফ্লপে ঘড়ির পালসে|আউটপুট = D ইনপুট
T ফ্লিপ-ফ্লপে T = 1|আউটপুট উল্টে যায় (টগল)
JK ফ্লিপ-ফ্লপে J = 1, K = 0|আউটপুট 1 (সেট)
JK ফ্লিপ-ফ্লপে J = 0, K = 1|আউটপুট 0 (রিসেট)
`);
    T.fwd(FF, 0, 1, function (r) { return r[0] + ' কী ঘটে?'; }, t);
    var UG = T.table(`
NAND দিয়ে NOT|1
NAND দিয়ে AND|2
NAND দিয়ে OR|3
NAND দিয়ে XOR|4
NAND দিয়ে NOR|4
NOR দিয়ে NOT|1
NOR দিয়ে OR|2
NOR দিয়ে AND|3
NOR দিয়ে NAND|4
NOR দিয়ে XNOR|4
NOR দিয়ে XOR|5
NAND দিয়ে XNOR|5
`);
    UG.forEach(function (r) { num('শুধু ' + r[0].replace(' দিয়ে ', ' গেট দিয়ে একটি ') + ' গেট বানাতে কমপক্ষে কয়টি গেট লাগে?', +r[1], t, 'সর্বজনীন গেটের প্রচলিত ন্যূনতম সংখ্যা: ' + r[1] + '।', [+r[1] + 1, +r[1] - 1, +r[1] + 2]); });
    [[1, 4], [2, 16], [3, 256], [4, 65536]].forEach(function (x) {
      num(x[0] + 'টি চলকের মোট কয়টি ভিন্ন বুলিয়ান ফাংশন সম্ভব?', x[1], t, '2^(2ⁿ) = ' + x[1] + '।', [Math.pow(2, x[0]), x[0] * x[0], 2 * x[1]]);
    });
  });

  /* ================= আর্কিটেকচার ও মেমোরি ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim;
    var t = 'আর্কিটেকচার ও মেমোরি';
    function size(p) { // 2^p বাইট
      if (p >= 40) return Math.pow(2, p - 40) + ' TB'; if (p >= 30) return Math.pow(2, p - 30) + ' GB';
      if (p >= 20) return Math.pow(2, p - 20) + ' MB'; if (p >= 10) return Math.pow(2, p - 10) + ' KB'; return Math.pow(2, p) + ' বাইট';
    }
    range(8, 36).forEach(function (n) {
      opt('বাইট-অ্যাড্রেসেবল একটি সিস্টেমের অ্যাড্রেস বাস ' + n + ' বিটের হলে সর্বোচ্চ কত মেমোরি ব্যবহার করা যাবে?', size(n), [size(n + 1), size(n - 1), size(n + 2), size(n - 2), size(n + 10)], t, '2^' + n + ' বাইট = ' + size(n) + ' (2¹⁰ = 1 KB, 2²⁰ = 1 MB, 2³⁰ = 1 GB)।');
      num('মোট ' + size(n) + ' মেমোরির (বাইট-অ্যাড্রেসেবল) প্রতিটি বাইটকে আলাদা ঠিকানা দিতে কয়টি অ্যাড্রেস লাইন লাগবে?', n, t, size(n) + ' = 2^' + n + ' বাইট, তাই ' + n + 'টি লাইন।', [n - 1, n + 1, n + 10]);
    });
    var CH = [[1, 4], [1, 8], [2, 4], [2, 8], [4, 4], [4, 8], [8, 8], [16, 8], [32, 8], [64, 8], [128, 8], [256, 8], [512, 8], [1024, 8], [8, 1], [16, 1], [64, 4], [4, 16], [16, 16], [64, 16]];
    CH.forEach(function (c) {
      var w = c[0], d = c[1], a = Math.round(Math.log(w * 1024) / Math.LN2), lab = (w >= 1024 ? (w / 1024) + 'M' : w + 'K') + ' × ' + d;
      num('একটি ' + lab + ' মেমোরি চিপে কয়টি অ্যাড্রেস লাইন থাকে?', a, t, w + 'K = 2^' + a + ' অবস্থান, তাই ' + a + 'টি অ্যাড্রেস লাইন; ডেটা লাইন ' + d + 'টি।', [a - 1, a + 1, d, a + d]);
      num('একটি ' + lab + ' মেমোরি চিপে কয়টি ডেটা লাইন থাকে?', d, t, 'শব্দের প্রস্থ ' + d + ' বিট = ' + d + 'টি ডেটা লাইন।', [a, d * 2, d + 1 === a ? d + 2 : d + 1]);
    });
    [[16, 8, 4, 8], [16, 8, 4, 4], [32, 8, 8, 8], [64, 16, 16, 8], [8, 8, 1, 8], [64, 8, 16, 4], [128, 8, 32, 8], [32, 16, 8, 8], [256, 8, 64, 4], [4, 8, 1, 4]].forEach(function (x) {
      var n = (x[0] / x[2]) * (x[1] / x[3]);
      num(x[0] + 'K × ' + x[1] + ' মেমোরি বানাতে কয়টি ' + x[2] + 'K × ' + x[3] + ' চিপ লাগবে?', n, t, '(' + x[0] + '/' + x[2] + ') × (' + x[1] + '/' + x[3] + ') = ' + n + '।', [x[0] / x[2], x[1] / x[3], n * 2]);
    });
    for (var i = 0; i < 70; i++) {
      var k = T.int(3, 8), n = T.int(5, 120);
      num(k + ' ধাপের একটি পাইপলাইনে ' + n + 'টি নির্দেশ সম্পন্ন করতে কয়টি ক্লক চক্র লাগবে (কোনো বাধা নেই)?', k + n - 1, t, 'k + n − 1 = ' + k + ' + ' + n + ' − 1 = ' + (k + n - 1) + '।', [k * n, k + n, n]);
      if (i < 25) num('পাইপলাইন ছাড়া ' + k + ' ধাপের প্রতিটি নির্দেশে ' + k + 'টি চক্র লাগলে ' + n + 'টি নির্দেশে মোট কয়টি চক্র লাগবে?', k * n, t, 'n × k = ' + (k * n) + '; পাইপলাইনে লাগত ' + (k + n - 1) + '।', [k + n - 1, k + n, k * (n - 1)]);
    }
    [1, 2, 4, 5, 8, 10, 20, 25, 40, 50, 100, 125, 200, 250, 400, 500, 800, 1000, 1250, 2000, 2500, 4000, 5000].forEach(function (f) {
      var ns = 1000 / f, lab = f >= 1000 ? (f / 1000) + ' GHz' : f + ' MHz';
      num(lab + ' ক্লকের একটি প্রসেসরের ক্লক পর্যায়কাল (period) কত ন্যানোসেকেন্ড?', ns, t, 'T = 1/f = 1 / ' + lab + ' = ' + ns + ' ns।', [f / 1000, ns * 10, ns * 2, 1000 * ns], ' ns');
    });
    [[0.8, 2, 50], [0.9, 2, 100], [0.9, 5, 80], [0.95, 1, 60], [0.95, 2, 100], [0.98, 2, 120], [0.9, 10, 100], [0.8, 5, 60], [0.99, 1, 100], [0.85, 4, 80], [0.75, 2, 40], [0.96, 5, 125]].forEach(function (x) {
      var h = x[0], tc = x[1], tm = x[2], v = r2(h * tc + (1 - h) * tm), v2 = r2(h * tc + (1 - h) * (tc + tm));
      num('ক্যাশের হিট অনুপাত ' + h + ', ক্যাশ অ্যাক্সেস সময় ' + tc + ' ns এবং মেইন মেমোরির ' + tm + ' ns। মিস হলে কেবল মেইন মেমোরির সময় ধরা হলে গড় অ্যাক্সেস সময় কত?', v, t, 'h × Tc + (1 − h) × Tm = ' + h + ' × ' + tc + ' + ' + r2(1 - h) + ' × ' + tm + ' = ' + v + ' ns।', [v2, r2((tc + tm) / 2), r2(h * tm + (1 - h) * tc)], ' ns');
    });
    var HI = ['রেজিস্টার', 'ক্যাশ মেমোরি', 'প্রধান মেমোরি (RAM)', 'SSD', 'হার্ডডিস্ক', 'ম্যাগনেটিক টেপ'];
    for (var a = 0; a < HI.length; a++) for (var b = a + 1; b < HI.length; b++) for (var c = b + 1; c < HI.length; c++) for (var d = c + 1; d < HI.length; d++) {
      var set = [HI[a], HI[b], HI[c], HI[d]];
      opt('নিচের কোনটি সবচেয়ে দ্রুত?', set[0], set.slice(1), t, 'গতির ক্রম: রেজিস্টার > ক্যাশ > RAM > SSD > হার্ডডিস্ক > টেপ।');
      opt('নিচের কোনটি সবচেয়ে ধীর?', set[3], set.slice(0, 3), t, 'গতির ক্রম: রেজিস্টার > ক্যাশ > RAM > SSD > হার্ডডিস্ক > টেপ।');
    }
    var RE = T.table(`
PC (Program Counter)|পরবর্তী নির্দেশের ঠিকানা রাখে
IR (Instruction Register)|বর্তমানে চলমান নির্দেশ রাখে
MAR (Memory Address Register)|যে মেমোরি ঠিকানায় পড়া/লেখা হবে তা রাখে
MDR (Memory Data Register)|মেমোরি থেকে পড়া বা লেখার ডেটা রাখে
Accumulator|গাণিতিক-যৌক্তিক কাজের ফল রাখে
SP (Stack Pointer)|স্ট্যাকের শীর্ষের ঠিকানা রাখে
Flag Register|ফলের অবস্থা (শূন্য, চিহ্ন, ক্যারি) নির্দেশ করে
`);
    T.fwd(RE, 0, 1, function (r) { return r[0] + ' রেজিস্টারের কাজ কী?'; }, t);
    T.rev(RE, 0, 1, function (r) { return 'কোন রেজিস্টার ' + r[1] + '?'; }, t);
    [
      ['8085 মাইক্রোপ্রসেসরের ডেটা বাস কত বিটের?', '8 বিট', ['16 বিট', '4 বিট', '20 বিট']],
      ['8085 মাইক্রোপ্রসেসরের অ্যাড্রেস বাস কত বিটের?', '16 বিট', ['8 বিট', '20 বিট', '32 বিট']],
      ['8085 মাইক্রোপ্রসেসরে কয়টি পিন থাকে?', '40টি', ['24টি', '64টি', '48টি']],
      ['8085 মাইক্রোপ্রসেসরে কয়টি ফ্ল্যাগ আছে?', '5টি', ['8টি', '9টি', '4টি']],
      ['8085-এর হার্ডওয়্যার ইন্টারাপ্ট কয়টি?', '5টি', ['2টি', '8টি', '4টি']],
      ['8085-এর নন-মাস্কেবল ইন্টারাপ্ট কোনটি?', 'TRAP', ['RST 7.5', 'INTR', 'RST 5.5']],
      ['8085 সরাসরি সর্বোচ্চ কত মেমোরি অ্যাড্রেস করতে পারে?', '64 KB', ['1 MB', '16 KB', '4 GB']],
      ['8086 মাইক্রোপ্রসেসরের ডেটা বাস কত বিটের?', '16 বিট', ['8 বিট', '20 বিট', '32 বিট']],
      ['8086 মাইক্রোপ্রসেসরের অ্যাড্রেস বাস কত বিটের?', '20 বিট', ['16 বিট', '24 বিট', '32 বিট']],
      ['8086 সরাসরি সর্বোচ্চ কত মেমোরি অ্যাড্রেস করতে পারে?', '1 MB', ['64 KB', '16 MB', '4 GB']],
      ['8086 মাইক্রোপ্রসেসরে কয়টি ফ্ল্যাগ আছে?', '9টি', ['5টি', '8টি', '16টি']],
      ['বিশ্বের প্রথম মাইক্রোপ্রসেসর কোনটি?', 'Intel 4004', ['Intel 8080', 'Intel 8085', 'Zilog Z80']]
    ].forEach(function (x) { opt(x[0], x[1], x[2], t, x[0].replace('?', '') + ': ' + x[1] + '।'); });
    
  });

  /* ================= অপারেটিং সিস্টেম ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim;
    var t = 'অপারেটিং সিস্টেম';
    function lab(b) { return b.map(function (x, i) { return 'P' + (i + 1) + ' = ' + x; }).join(', '); }
    function wFCFS(b) { var tt = 0, w = []; b.forEach(function (x) { w.push(tt); tt += x; }); return w; }
    function wSJF(b) { var idx = b.map(function (x, i) { return i; }).sort(function (p, q) { return b[p] - b[q] || p - q; }), tt = 0, w = []; idx.forEach(function (i) { w[i] = tt; tt += b[i]; }); return w; }
    function wRR(b, q) { var rem = b.slice(), tt = 0, done = [], Q = b.map(function (x, i) { return i; }); while (Q.length) { var i = Q.shift(), run = Math.min(q, rem[i]); tt += run; rem[i] -= run; if (rem[i] > 0) Q.push(i); else done[i] = tt; } return done.map(function (c, i) { return c - b[i]; }); }
    function avg(a) { return r2(sum(a) / a.length); }
    for (var k = 0; k < 70; k++) {
      var n = T.int(3, 4), b = []; for (var j = 0; j < n; j++) b.push(T.int(1, 15));
      var F = avg(wFCFS(b)), S = avg(wSJF(b)), qn = T.pick([2, 3, 4]), R = avg(wRR(b, qn)), TA = r2(F + sum(b) / n);
      var head = lab(b) + ' (ms); সব প্রসেস 0 সময়ে এসেছে, ক্রম P1, P2' + (n > 2 ? ', P3' : '') + (n > 3 ? ', P4' : '') + '।';
      if (k % 3 === 0) num(head + ' FCFS-এ গড় অপেক্ষার সময় কত?', F, t, 'অপেক্ষা: ' + wFCFS(b).join(', ') + ' → গড় ' + F + ' ms।', [S, TA, R], ' ms');
      else if (k % 3 === 1) num(head + ' SJF (নন-প্রিএম্পটিভ)-এ গড় অপেক্ষার সময় কত?', S, t, 'ছোট কাজ আগে; অপেক্ষা: ' + wSJF(b).join(', ') + ' → গড় ' + S + ' ms।', [F, r2(S + sum(b) / n), R], ' ms');
      else num(head + ' রাউন্ড রবিন (কোয়ান্টাম ' + qn + ' ms)-এ গড় অপেক্ষার সময় কত?', R, t, 'প্রতিবার সর্বোচ্চ ' + qn + ' ms চলে সারির শেষে যায়; অপেক্ষা: ' + wRR(b, qn).join(', ') + ' → গড় ' + R + ' ms।', [F, S, r2(R + sum(b) / n)], ' ms');
      if (k < 25) num(head + ' FCFS-এ গড় টার্নঅ্যারাউন্ড সময় কত?', TA, t, 'টার্নঅ্যারাউন্ড = সমাপ্তি − আগমন; সমাপ্তি: ' + wFCFS(b).map(function (w, i) { return w + b[i]; }).join(', ') + ' → গড় ' + TA + ' ms।', [F, r2(S + sum(b) / n), sum(b)], ' ms');
    }
    function faults(ref, fr, alg) {
      var mem = [], f = 0;
      ref.forEach(function (p, i) {
        var at = mem.indexOf(p);
        if (at >= 0) { if (alg === 'LRU') { mem.splice(at, 1); mem.push(p); } return; }
        f++;
        if (mem.length < fr) { mem.push(p); return; }
        if (alg !== 'OPT') { mem.shift(); mem.push(p); return; }
        var far = -1, vi = 0;
        mem.forEach(function (m, j) { var nx = ref.indexOf(m, i + 1); if (nx < 0) nx = 1e9; if (nx > far) { far = nx; vi = j; } });
        mem.splice(vi, 1); mem.push(p);
      });
      return f;
    }
    var AL = { FIFO: 'FIFO', LRU: 'LRU', OPT: 'অপটিমাল (OPT)' };
    for (var z = 0; z < 90; z++) {
      var L = T.int(9, 13), pg = T.int(4, 6), ref = []; for (var y = 0; y < L; y++) ref.push(T.int(0, pg));
      var fr = T.pick([3, 3, 4]), alg = ['FIFO', 'LRU', 'OPT'][z % 3];
      var v = { FIFO: faults(ref, fr, 'FIFO'), LRU: faults(ref, fr, 'LRU'), OPT: faults(ref, fr, 'OPT') };
      var others = Object.keys(v).filter(function (a) { return a !== alg; }).map(function (a) { return v[a]; });
      num('রেফারেন্স স্ট্রিং ' + ref.join(', ') + ' এবং ' + fr + 'টি ফ্রেম (শুরুতে খালি) — ' + AL[alg] + ' পদ্ধতিতে কয়টি পেজ ফল্ট হবে?', v[alg], t,
        AL[alg] + ': ' + (alg === 'FIFO' ? 'সবচেয়ে পুরোনোটি বাদ' : alg === 'LRU' ? 'সবচেয়ে আগে ব্যবহৃতটি বাদ' : 'যেটি সবচেয়ে দেরিতে আবার লাগবে সেটি বাদ') + '; প্রথমবার আসা প্রতিটি পেজও ফল্ট। মোট ' + v[alg] + '। (FIFO ' + v.FIFO + ', LRU ' + v.LRU + ', OPT ' + v.OPT + ')',
        others.concat([v[alg] + 1, v[alg] - 1]));
    }
    function sym(d) { return (d & 4 ? 'r' : '-') + (d & 2 ? 'w' : '-') + (d & 1 ? 'x' : '-'); }
    function perm(m) { return m.split('').map(function (c) { return sym(+c); }).join(''); }
    var modes = ['755', '644', '700', '777', '600', '750', '640', '711', '775', '664', '444', '555', '666', '744', '751', '705', '620', '400', '764', '540'];
    for (var m = 0; m < 30; m++) modes.push('' + T.int(4, 7) + T.int(0, 7) + T.int(0, 7));
    var seenM = {};
    modes.forEach(function (md) {
      if (seenM[md]) return; seenM[md] = 1;
      var p = perm(md), d = md.split('').map(Number);
      var nb = [[d[0], d[1], d[2] ^ 1], [d[0], d[1] ^ 2, d[2]], [d[0] ^ 1, d[1], d[2]], [d[2], d[1], d[0]], [d[0], d[2], d[1]]].map(function (a) { return a.join(''); });
      opt('chmod ' + md + ' দিলে ফাইলের অনুমতি কেমন হবে?', p, nb.map(perm), t, 'r = 4, w = 2, x = 1: ' + md.split('').map(function (c) { return c + ' = ' + sym(+c); }).join(', ') + '।');
      opt('অনুমতি ' + p + ' এর অক্টাল (সংখ্যাগত) রূপ কোনটি?', md, nb, t, 'প্রতি তিন অক্ষরে r = 4, w = 2, x = 1 যোগ: ' + md + '।');
    });
    for (var s = 0; s < 30; s++) {
      var S0 = T.int(0, 6), bw = T.int(1, 8), sg = T.int(0, 6);
      if (bw > S0 + sg) bw = S0 + sg; if (!bw) continue;
      var fin = S0 - bw + sg;
      num('একটি কাউন্টিং সেমাফোরের প্রাথমিক মান ' + S0 + '। এর ওপর ' + bw + ' বার wait (P) ও ' + sg + ' বার signal (V) করা হলো। শেষ মান কত?', fin, t, 'প্রতি wait-এ 1 কমে, প্রতি signal-এ 1 বাড়ে: ' + S0 + ' − ' + bw + ' + ' + sg + ' = ' + fin + '।', [S0 + bw - sg, S0 - bw, S0 + sg]);
    }
    for (var dd = 0; dd < 30; dd++) {
      var np = T.int(2, 8), kk = T.int(2, 6), mn = np * (kk - 1) + 1;
      num(np + 'টি প্রসেসের প্রত্যেকের সর্বোচ্চ ' + kk + 'টি একই ধরনের রিসোর্স লাগে। কখনো ডেডলক না হওয়ার জন্য ন্যূনতম কয়টি রিসোর্স দরকার?', mn, t, 'n(k − 1) + 1 = ' + np + ' × ' + (kk - 1) + ' + 1 = ' + mn + '। তখন অন্তত একটি প্রসেস অবশ্যই শেষ করতে পারে।', [np * kk, np * (kk - 1), np * kk - 1]);
    }
    var PS = [[9, '512 বাইট'], [10, '1 KB'], [11, '2 KB'], [12, '4 KB'], [13, '8 KB'], [14, '16 KB']];
    [16, 20, 24, 32].forEach(function (Lb) {
      PS.forEach(function (p) {
        var e = Math.pow(2, Lb - p[0]);
        num('লজিক্যাল ঠিকানা ' + Lb + ' বিট এবং পেজের আকার ' + p[1] + ' হলে পেজ টেবিলে কয়টি এন্ট্রি থাকবে?', e, t, '2^' + Lb + ' ÷ 2^' + p[0] + ' = 2^' + (Lb - p[0]) + ' = ' + e + '।', [Math.pow(2, p[0]), e * 2, e / 2]);
        if (Lb === 32 || Lb === 16) num('পেজের আকার ' + p[1] + ' হলে লজিক্যাল ঠিকানার অফসেট অংশে কয়টি বিট থাকে?', p[0], t, p[1] + ' = 2^' + p[0] + ' বাইট, তাই অফসেট ' + p[0] + ' বিট।', [p[0] + 1, p[0] - 1, Lb - p[0]]);
      });
    });
    for (var pa = 0; pa < 40; pa++) {
      var P = T.pick([512, 1024, 2048, 4096]), la = T.int(P, P * 9 - 1), pn = Math.floor(la / P), off = la % P, frm = T.int(1, 20), pa2 = frm * P + off;
      if (pa % 3 === 1) num('পেজের আকার ' + P + ' বাইট হলে লজিক্যাল ঠিকানা ' + la + ' কোন পেজ নম্বরে পড়বে (পেজ 0 থেকে শুরু)?', pn, t, la + ' ÷ ' + P + ' = ভাগফল ' + pn + ' (পেজ নম্বর), ভাগশেষ ' + off + ' (অফসেট)।', [pn + 1, pn - 1, off]);
      else if (pa % 3 === 2) num('পেজের আকার ' + P + ' বাইট হলে লজিক্যাল ঠিকানা ' + la + ' এর অফসেট কত?', off, t, la + ' ÷ ' + P + ' = ভাগফল ' + pn + ' (পেজ নম্বর), ভাগশেষ ' + off + ' (অফসেট)।', [pn, off + P, la - off]);
      else num('পেজের আকার ' + P + ' বাইট এবং পেজ টেবিল অনুযায়ী পেজ ' + pn + ' আছে ফ্রেম ' + frm + '-এ। লজিক্যাল ঠিকানা ' + la + ' এর ফিজিক্যাল ঠিকানা কত?', pa2, t, 'পেজ = ' + pn + ', অফসেট = ' + off + '; ফিজিক্যাল = ফ্রেম × পেজের আকার + অফসেট = ' + frm + ' × ' + P + ' + ' + off + ' = ' + pa2 + '।', [frm * P, pn * P + off, (frm + 1) * P + off]);
    }
    for (var ds = 0; ds < 40; ds++) {
      var hd = T.int(20, 180), rq = [], tie = false;
      while (rq.length < T.int(5, 7)) { var cy = T.int(0, 199); if (rq.indexOf(cy) < 0 && cy !== hd) rq.push(cy); }
      var fc = 0, pos = hd; rq.forEach(function (x) { fc += Math.abs(x - pos); pos = x; });
      var left = rq.slice(), ss = 0; pos = hd;
      while (left.length) { left.sort(function (a, b) { return Math.abs(a - pos) - Math.abs(b - pos); }); if (left.length > 1 && Math.abs(left[0] - pos) === Math.abs(left[1] - pos)) { tie = true; break; } ss += Math.abs(left[0] - pos); pos = left.shift(); }
      if (tie) continue;
      var head2 = 'ডিস্কের হেড সিলিন্ডার ' + hd + '-এ; অপেক্ষমাণ অনুরোধ (ক্রমানুসারে): ' + rq.join(', ') + '।';
      if (ds % 2) num(head2 + ' FCFS শিডিউলিংয়ে হেডের মোট চলাচল কত সিলিন্ডার?', fc, t, 'আসার ক্রমে পরপর দূরত্ব যোগ = ' + fc + '।', [ss, fc + 10, fc - 10]);
      else num(head2 + ' SSTF শিডিউলিংয়ে হেডের মোট চলাচল কত সিলিন্ডার?', ss, t, 'প্রতিবার সবচেয়ে কাছের অনুরোধে যায়; মোট ' + ss + '।', [fc, ss + 10, ss - 10]);
    }
    var OS = T.table(`
কার্নেল|OS-এর কেন্দ্রীয় অংশ, হার্ডওয়্যার ও প্রসেস নিয়ন্ত্রণ করে
শেল|ব্যবহারকারীর কমান্ড কার্নেলের কাছে পৌঁছায়
সিস্টেম কল|প্রোগ্রাম OS-এর সেবা চাওয়ার উপায়
PCB|প্রসেসের সব তথ্য রাখার কাঠামো
কনটেক্সট সুইচ|এক প্রসেস থেকে আরেক প্রসেসে CPU হস্তান্তর
থ্র্যাশিং|পেজ আনা-নেওয়ায় এত সময় যায় যে কাজ প্রায় হয় না
বেলাডির অসংগতি|ফ্রেম বাড়ালেও FIFO-তে পেজ ফল্ট বাড়তে পারে
স্টারভেশন|কোনো প্রসেস অনির্দিষ্টকাল CPU পায় না
এজিং|দীর্ঘক্ষণ অপেক্ষমাণ প্রসেসের অগ্রাধিকার ধীরে ধীরে বাড়ানো
ডেডলক|প্রসেসগুলো একে অপরের রিসোর্সের জন্য চিরকাল অপেক্ষা করে
ব্যাংকার্স অ্যালগরিদম|ডেডলক এড়ানোর (avoidance) পদ্ধতি
সেমাফোর|প্রসেসের সমন্বয় (synchronization) করার পূর্ণসংখ্যা চলক
স্পুলিং|ধীর যন্ত্রের (প্রিন্টার) কাজ ডিস্কে জমিয়ে পর্যায়ক্রমে পাঠানো
ভার্চুয়াল মেমোরি|ডিস্কের অংশকে RAM-এর মতো ব্যবহার
`);
    T.fwd(OS, 0, 1, function (r) { return 'অপারেটিং সিস্টেমে “' + r[0] + '” কী?'; }, t);
    T.rev(OS, 0, 1, function (r) { return '“' + r[1] + '” — এটি কোন ধারণা?'; }, t);
    var LC = T.table(`
ls|ফোল্ডারের ফাইল তালিকা দেখায়
cd|ফোল্ডার বদলায়
pwd|বর্তমান ফোল্ডারের পথ দেখায়
mkdir|নতুন ফোল্ডার তৈরি করে
rm|ফাইল মুছে ফেলে
cp|ফাইল কপি করে
mv|ফাইল সরায় বা নাম বদলায়
cat|ফাইলের লেখা দেখায়
chmod|ফাইলের অনুমতি বদলায়
ps|চলমান প্রসেসের তালিকা দেখায়
kill|প্রসেস বন্ধ করে
grep|ফাইলের ভেতরে লেখা খোঁজে
sudo|প্রশাসকের ক্ষমতায় কমান্ড চালায়
`);
    T.fwd(LC, 0, 1, function (r) { return 'লিনাক্সে ' + r[0] + ' কমান্ডের কাজ কী?'; }, t);
    T.rev(LC, 0, 1, function (r) { return 'লিনাক্সে কোন কমান্ড ' + r[1] + '?'; }, t);
  });

  /* ================= C প্রোগ্রামিং: আউটপুট নির্ণয় ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim;
    var t = 'C প্রোগ্রামিং';
    function cd(a, b) { return trunc(a / b); }
    function cm(a, b) { return a - b * cd(a, b); }
    for (var i = 0; i < 70; i++) {
      var a = T.int(7, 99), b = T.int(2, 12), sa = T.r() < 0.3 ? -1 : 1, sb = T.r() < 0.2 ? -1 : 1;
      a *= sa; b *= sb;
      if (i % 2) num('int a = ' + a + ', b = ' + b + '; printf("%d", a / b); — আউটপুট কী?', cd(a, b), t, 'পূর্ণসংখ্যা ভাগে দশমিক অংশ বাদ যায় (শূন্যের দিকে): ' + a + ' / ' + b + ' = ' + cd(a, b) + '।', [Math.floor(a / b), Math.round(a / b), cm(a, b), cd(a, b) + 1]);
      else num('int a = ' + a + ', b = ' + b + '; printf("%d", a % b); — আউটপুট কী?', cm(a, b), t, 'C-তে % এর ফলের চিহ্ন ভাজ্যের (a) মতো: ' + a + ' % ' + b + ' = ' + cm(a, b) + '।', [-cm(a, b), cd(a, b), Math.abs(b) - Math.abs(cm(a, b)), cm(a, b) + 1]);
    }
    var EX = [
      ['a + b * c', function (a, b, c) { return a + b * c; }, function (a, b, c) { return (a + b) * c; }],
      ['(a + b) * c', function (a, b, c) { return (a + b) * c; }, function (a, b, c) { return a + b * c; }],
      ['a * b / c', function (a, b, c) { return cd(a * b, c); }, function (a, b, c) { return a * cd(b, c); }],
      ['a / b * c', function (a, b, c) { return cd(a, b) * c; }, function (a, b, c) { return cd(a, b * c); }],
      ['a % b + c', function (a, b, c) { return cm(a, b) + c; }, function (a, b, c) { return cm(a, b + c); }],
      ['a + b % c', function (a, b, c) { return a + cm(b, c); }, function (a, b, c) { return cm(a + b, c); }],
      ['a - b / c', function (a, b, c) { return a - cd(b, c); }, function (a, b, c) { return cd(a - b, c); }],
      ['a * b % c', function (a, b, c) { return cm(a * b, c); }, function (a, b, c) { return a * cm(b, c); }],
      ['a - b - c', function (a, b, c) { return a - b - c; }, function (a, b, c) { return a - (b - c); }],
      ['a / b / c', function (a, b, c) { return cd(cd(a, b), c); }, function (a, b, c) { return cd(a, cd(b, c) || 1); }],
      ['a + b * c - a / b', function (a, b, c) { return a + b * c - cd(a, b); }, function (a, b, c) { return (a + b) * c - cd(a, b); }],
      ['a << 1 + b % 3', function (a, b, c) { return a << (1 + cm(b, 3)); }, function (a, b, c) { return (a << 1) + cm(b, 3); }]
    ];
    for (var e = 0; e < 130; e++) {
      var x = EX[e % EX.length], A = T.int(5, 40), B = T.int(2, 9), Cc = T.int(2, 9), v = x[1](A, B, Cc), w = x[2](A, B, Cc);
      num('int a = ' + A + ', b = ' + B + ', c = ' + Cc + '; printf("%d", ' + x[0] + '); — আউটপুট কী?', v, t, 'অগ্রাধিকার: * / % → + − → << >>; একই স্তরে বাঁ থেকে ডানে। পূর্ণসংখ্যা ভাগে দশমিক বাদ। ফল ' + v + '।', [w, v + 1, v - 1]);
    }
    for (var f = 0; f < 40; f++) {
      var p = T.int(1, 99), q = T.pick([2, 4, 5, 10, 20, 25]), fv = (p / q).toFixed(2);
      opt('printf("%.2f", ' + p + ' / ' + q + '.0); — আউটপুট কী?', fv, [(Math.floor(p / q)).toFixed(2), String(Math.floor(p / q)), (p / q).toFixed(1) === fv ? (p / q + 1).toFixed(2) : (p / q).toFixed(1), (p / q + 0.01).toFixed(2)], t, q + '.0 থাকায় ভাগ দশমিকে হয়: ' + fv + '। দুটোই int হলে ফল হতো ' + Math.floor(p / q) + '।');
    }
    for (var g = 0; g < 50; g++) {
      var x0 = T.int(1, 20), kind = g % 4, op = ['x++', '++x', 'x--', '--x'][kind];
      var y = kind === 0 ? x0 : kind === 1 ? x0 + 1 : kind === 2 ? x0 : x0 - 1, xf = kind < 2 ? x0 + 1 : x0 - 1;
      opt('int x = ' + x0 + ', y; y = ' + op + '; printf("%d %d", x, y); — আউটপুট কী?', xf + ' ' + y, [x0 + ' ' + y, xf + ' ' + (kind % 2 ? (kind < 2 ? x0 : x0) : xf), x0 + ' ' + x0, y + ' ' + xf, xf + ' ' + xf], t,
        (kind % 2 ? 'প্রিফিক্স: আগে বদলায়, তারপর মান দেয়' : 'পোস্টফিক্স: আগে পুরোনো মান দেয়, পরে বদলায়') + '; x = ' + xf + ', y = ' + y + '।');
    }
    for (var l = 0; l < 60; l++) {
      var st = T.int(0, 5), en = T.int(st + 3, 30), stp = T.pick([1, 1, 2, 3]), s = 0, cnt = 0, kind2 = l % 3;
      for (var ii = st; ii <= en; ii += stp) { s += ii; cnt++; }
      if (kind2 === 0) num('int s = 0; for (int i = ' + st + '; i <= ' + en + '; i += ' + stp + ') s += i; printf("%d", s); — আউটপুট কী?', s, t, 'i-এর মানগুলো ' + st + (stp > 1 ? ', ' + (st + stp) : '') + ' … যোগ করলে ' + s + '।', [s - en, s + en + 1, cnt, s + stp]);
      else if (kind2 === 1) num('int c = 0; for (int i = ' + st + '; i < ' + en + '; i += ' + stp + ') c++; printf("%d", c); — আউটপুট কী?', Math.ceil((en - st) / stp), t, 'i = ' + st + ' থেকে ' + en + '-এর কম পর্যন্ত ' + stp + ' করে বাড়ে: ' + Math.ceil((en - st) / stp) + ' বার।', [Math.ceil((en - st) / stp) + 1, Math.floor((en - st) / stp), en - st]);
      else { var nn = T.int(10, 200), kk = T.int(2, 9), c2 = 0, i2 = 0; while (i2 < nn) { i2 += kk; c2++; }
        num('int i = 0, c = 0; while (i < ' + nn + ') { i += ' + kk + '; c++; } printf("%d %d", i, c); — c-এর মান কত হবে?', c2, t, 'i = 0 থেকে ' + kk + ' করে বেড়ে ' + i2 + ' হলে থামে; লুপ চলে ' + c2 + ' বার।', [c2 + 1, c2 - 1, Math.floor(nn / kk) === c2 ? c2 + 2 : Math.floor(nn / kk)]); }
    }
    range(1, 10).forEach(function (n) {
      var fct = 1; for (var j = 2; j <= n; j++) fct *= j;
      num('int f(int n) { return n <= 1 ? 1 : n * f(n - 1); } — printf("%d", f(' + n + ')); এর আউটপুট কী?', fct, t, n + '! = ' + fct + ' (রিকার্সন)।', [fct * (n + 1), n > 1 ? fct / n : 2, n * (n + 1) / 2]);
    });
    var fib = [0, 1]; for (var fi = 2; fi <= 20; fi++) fib.push(fib[fi - 1] + fib[fi - 2]);
    range(3, 20).forEach(function (n) {
      num('int f(int n) { if (n < 2) return n; return f(n - 1) + f(n - 2); } — printf("%d", f(' + n + ')); এর আউটপুট কী?', fib[n], t, 'ফিবোনাচি: f(0) = 0, f(1) = 1, … f(' + n + ') = ' + fib[n] + '।', [fib[n + 1], fib[n - 1], fib[n] + 1]);
    });
    for (var bt = 0; bt < 70; bt++) {
      var u = T.int(1, 63), w2 = T.int(1, 63), sh = T.int(1, 4), k3 = bt % 6;
      var ex2 = ['a & b', 'a | b', 'a ^ b', 'a << ' + sh, 'a >> ' + sh, '~a'][k3], vv = [u & w2, u | w2, u ^ w2, u << sh, u >> sh, ~u][k3];
      var wr2 = [[u | w2, u ^ w2, u && w2 ? 1 : 0], [u & w2, u ^ w2, u + w2], [u & w2, u | w2, Math.abs(u - w2)], [u * sh, u >> sh, u * (sh + 1)], [u << sh, Math.floor(u / sh), u - sh], [-u, u - 1, 63 - u]][k3];
      num('int a = ' + u + ', b = ' + w2 + '; printf("%d", ' + ex2 + '); — আউটপুট কী?', vv, t, 'বাইনারিতে a = ' + bin(u) + (k3 < 3 ? ', b = ' + bin(w2) : '') + '; ' + (k3 === 5 ? '~a = −(a + 1)' : k3 === 3 ? 'বাঁয়ে ' + sh + ' ঘর সরানো = 2^' + sh + ' দিয়ে গুণ' : k3 === 4 ? 'ডানে ' + sh + ' ঘর সরানো = 2^' + sh + ' দিয়ে ভাগ (দশমিক বাদ)' : 'প্রতি বিটে কাজ') + ' → ' + vv + '।', wr2);
    }
    var WD = ['Dhaka', 'Bangladesh', 'Computer', 'Program', 'Khulna', 'Rajshahi', 'Sylhet', 'Barishal', 'Rangpur', 'Network', 'Diploma', 'Engineer', 'Padma', 'Jamuna', 'Keyboard', 'Monitor', 'Printer', 'Hello World', 'C Language', 'Data'];
    WD.forEach(function (wd) {
      num('printf("%d", strlen("' + wd + '")); — আউটপুট কী?', wd.length, t, 'strlen শেষের \\0 গোনে না; স্পেসও একটি অক্ষর: ' + wd.length + '।', [wd.length + 1, wd.length - 1, wd.replace(/ /g, '').length === wd.length ? wd.length + 2 : wd.replace(/ /g, '').length]);
      num('printf("%d", sizeof("' + wd + '")); — আউটপুট কী?', wd.length + 1, t, 'স্ট্রিং লিটারেলের sizeof শেষের \\0 সহ গোনে: ' + wd.length + ' + 1 = ' + (wd.length + 1) + '।', [wd.length, wd.length + 2, 8]);
    });
    for (var ar = 0; ar < 40; ar++) {
      var len = T.int(4, 7), arr = []; for (var j2 = 0; j2 < len; j2++) arr.push(T.int(1, 30));
      var i1 = T.int(0, len - 1), i3 = T.int(0, len - 1);
      if (ar % 2) num('int a[] = {' + arr.join(', ') + '}; printf("%d", a[' + i1 + '] + a[' + i3 + ']); — আউটপুট কী?', arr[i1] + arr[i3], t, 'সূচক 0 থেকে শুরু: a[' + i1 + '] = ' + arr[i1] + ', a[' + i3 + '] = ' + arr[i3] + '।', [arr[Math.min(i1 + 1, len - 1)] + arr[Math.min(i3 + 1, len - 1)], arr[Math.max(i1 - 1, 0)] + arr[Math.max(i3 - 1, 0)], arr[i1] * arr[i3]]);
      else num('int a[] = {' + arr.join(', ') + '}; printf("%d", sizeof(a) / sizeof(a[0])); — আউটপুট কী?', len, t, 'মোট বাইট ÷ এক উপাদানের বাইট = উপাদানের সংখ্যা ' + len + '।', [len * 4, len - 1, len + 1]);
    }
    range(2, 14).forEach(function (n) {
      num('#define SQ(x) x * x থাকলে printf("%d", SQ(' + n + ' + 1)); এর আউটপুট কী?', 2 * n + 1, t, 'ম্যাক্রো লেখা হুবহু বসায়: ' + n + ' + 1 * ' + n + ' + 1 = ' + (2 * n + 1) + '। বন্ধনী (x) * (x) দিলে হতো ' + ((n + 1) * (n + 1)) + '।', [(n + 1) * (n + 1), n * n + 1, n * n]);
    });
    for (var sw = 0; sw < 40; sw++) {
      var xv = T.int(1, 4), brk = T.int(1, 3), tot = 0, cases = [1, 2, 3], adds = [T.int(1, 5), T.int(10, 20), T.int(100, 300)], dflt = T.pick([7, 9, 50]);
      var code = 'int x = ' + xv + ', c = 0; switch (x) { ';
      cases.forEach(function (cv, ci) { code += 'case ' + cv + ': c += ' + adds[ci] + '; ' + (ci + 1 === brk ? 'break; ' : ''); });
      code += 'default: c += ' + dflt + '; } printf("%d", c);';
      // মূল্যায়ন
      var started = false, stop = false;
      cases.forEach(function (cv, ci) { if (stop) return; if (cv === xv) started = true; if (started) { tot += adds[ci]; if (ci + 1 === brk) stop = true; } });
      if (!stop) tot += dflt;
      var noFall = xv <= 3 ? adds[xv - 1] : dflt;
      num(code + ' — আউটপুট কী?', tot, t, 'মিলে যাওয়া case থেকে শুরু করে break না পাওয়া পর্যন্ত নিচের সব case (default সহ) চলে: ' + tot + '।', [noFall, tot + dflt, xv <= 3 ? adds[xv - 1] + dflt : dflt + 1]);
    }
    lim(range(10, 255), 40).forEach(function (n) {
      opt('printf("%x", ' + n + '); — আউটপুট কী?', n.toString(16), [n.toString(8), String(n), (n + 1).toString(16), (n ^ 16).toString(16)], t, '%x দশমিককে ছোট হাতের হেক্সায় দেখায়: ' + n.toString(16) + '।');
      opt('printf("%o", ' + n + '); — আউটপুট কী?', n.toString(8), [n.toString(16), String(n), (n + 1).toString(8), bin(n)], t, '%o অক্টালে দেখায়: ' + n.toString(8) + '।');
    });
    'ABCDEFGHIJKLMNOPQRSTUVW'.split('').forEach(function (ch, i) {
      var k4 = T.int(1, 3), o = String.fromCharCode(65 + i + k4);
      opt('char c = \'' + ch + '\'; printf("%c", c + ' + k4 + '); — আউটপুট কী?', o, [String.fromCharCode(65 + i + k4 - 1), String.fromCharCode(97 + i + k4), String(65 + i + k4), String.fromCharCode(65 + i + k4 + 1)], t, '\'' + ch + '\' = ' + (65 + i) + '; ' + (65 + i) + ' + ' + k4 + ' = ' + (65 + i + k4) + ' = \'' + o + '\'।');
    });
    var FS = T.table(`
%d|int (দশমিক পূর্ণসংখ্যা)
%f|float
%lf|double
%c|char (একটি অক্ষর)
%s|স্ট্রিং
%u|unsigned int
%x|হেক্সাডেসিমেল
%o|অক্টাল
%e|সূচকীয় (বৈজ্ঞানিক) রূপ
%p|পয়েন্টারের ঠিকানা
%ld|long int
%%|শতকরা চিহ্ন নিজে
`);
    T.fwd(FS, 0, 1, function (r) { return 'printf-এ ' + r[0] + ' ফরম্যাট কোনটির জন্য?'; }, t);
    T.rev(FS, 0, 1, function (r) { return 'printf-এ ' + r[1] + ' দেখাতে কোন ফরম্যাট ব্যবহৃত হয়?'; }, t);
    var KW = T.table(`
break|লুপ বা switch থেকে সঙ্গে সঙ্গে বেরিয়ে যায়
continue|লুপের বাকি অংশ বাদ দিয়ে পরের পুনরাবৃত্তিতে যায়
return|ফাংশন থেকে মান নিয়ে ফেরত যায়
static|চলক তার মান ফাংশন-ডাকের মাঝেও ধরে রাখে
extern|অন্য ফাইলে সংজ্ঞায়িত চলক ঘোষণা করে
const|চলকের মান বদলানো যায় না
typedef|বিদ্যমান টাইপের নতুন নাম দেয়
sizeof|টাইপ বা চলকের আকার (বাইটে) দেয়
malloc|রান-টাইমে মেমোরি বরাদ্দ করে
free|বরাদ্দ মেমোরি ফেরত দেয়
goto|নির্দিষ্ট লেবেলে লাফ দেয়
void|কোনো মান ফেরত না দেওয়া বোঝায়
`);
    T.fwd(KW, 0, 1, function (r) { return 'C-তে “' + r[0] + '” এর কাজ কী?'; }, t);
    T.rev(KW, 0, 1, function (r) { return 'C-তে কোনটি ' + r[1] + '?'; }, t);
  });

  /* ================= ডাটা স্ট্রাকচার ও অ্যালগরিদম ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim;
    var t = 'ডাটা স্ট্রাকচার';
    var PR = { '+': 1, '-': 1, '*': 2, '/': 2 };
    function toPost(tok, flat) {
      var out = [], st = [];
      tok.forEach(function (x) {
        if (/^[A-Z]$/.test(x)) out.push(x);
        else if (x === '(') st.push(x);
        else if (x === ')') { while (st.length && st[st.length - 1] !== '(') out.push(st.pop()); st.pop(); }
        else { while (st.length && st[st.length - 1] !== '(' && (flat || PR[st[st.length - 1]] >= PR[x])) out.push(st.pop()); st.push(x); }
      });
      while (st.length) out.push(st.pop());
      return out.join(' ');
    }
    function toPre(tok) { // ডান থেকে বাঁয়ে
      var r = tok.slice().reverse().map(function (x) { return x === '(' ? ')' : x === ')' ? '(' : x; }), out = [], st = [];
      r.forEach(function (x) {
        if (/^[A-Z]$/.test(x)) out.push(x);
        else if (x === '(') st.push(x);
        else if (x === ')') { while (st.length && st[st.length - 1] !== '(') out.push(st.pop()); st.pop(); }
        else { while (st.length && st[st.length - 1] !== '(' && PR[st[st.length - 1]] > PR[x]) out.push(st.pop()); st.push(x); }
      });
      while (st.length) out.push(st.pop());
      return out.reverse().join(' ');
    }
    var seenI = {};
    for (var i = 0; i < 160; i++) {
      var nv = T.int(3, 5), vars = 'ABCDEFG'.substr(0, nv).split(''), tok = [];
      var pOpen = nv >= 3 && T.r() < 0.5 ? T.int(0, nv - 2) : -1, pClose = pOpen >= 0 ? T.int(pOpen + 1, nv - 1) : -1;
      if (pOpen === 0 && pClose === nv - 1) pClose = nv - 2;
      vars.forEach(function (v, k) {
        if (k === pOpen) tok.push('(');
        tok.push(v);
        if (k === pClose) tok.push(')');
        if (k < nv - 1) tok.push(T.pick(['+', '-', '*', '/']));
      });
      var inf = tok.join(' ').replace(/\( /g, '(').replace(/ \)/g, ')');
      if (seenI[inf]) continue; seenI[inf] = 1;
      var post = toPost(tok), flat = toPost(tok, true), pre = toPre(tok);
      var revOps = post.split(' ').filter(function (x) { return !PR[x]; }).join(' ') + ' ' + post.split(' ').filter(function (x) { return PR[x]; }).join(' ');
      if (i % 2) opt('ইনফিক্স রাশি ' + inf + ' এর পোস্টফিক্স রূপ কোনটি?', post, [flat, pre, revOps, rev(post.replace(/ /g, '')).split('').join(' ')], t, 'অপারেন্ড সরাসরি আউটপুটে; অপারেটর স্ট্যাকে — বেশি বা সমান অগ্রাধিকারের অপারেটর আগে বের হয় (* / আগে, + − পরে)। ফল: ' + post + '।');
      else opt('ইনফিক্স রাশি ' + inf + ' এর প্রিফিক্স রূপ কোনটি?', pre, [post, '+' === pre[0] ? pre.replace('+', '-') : pre.replace(/^(\S)/, function (m) { return m === '*' ? '+' : '*'; }), revOps, flat], t, 'প্রিফিক্সে অপারেটর অপারেন্ডের আগে; ফল: ' + pre + '।');
    }
    for (var p = 0; p < 110; p++) {
      var n = T.int(3, 5), st = [], toks = [], ok = true;
      // বৈধ পোস্টফিক্স বানানো: অপারেন্ড পুশ, স্ট্যাকে ২টি থাকলে কখনো কখনো অপারেটর
      var used = 0, opsLeft = n - 1;
      while (used < n || st.length > 1) {
        if (used < n && (st.length < 2 || T.r() < 0.5)) { var d = T.int(1, 9); st.push(d); toks.push(String(d)); used++; }
        else {
          var bb = st.pop(), aa = st.pop(), op = T.pick(['+', '-', '*', '/']), r;
          if (op === '/' && (bb === 0 || aa % bb !== 0)) op = '*';
          r = op === '+' ? aa + bb : op === '-' ? aa - bb : op === '*' ? aa * bb : aa / bb;
          st.push(r); toks.push(op);
        }
      }
      var val = st[0];
      var wrongs = [], s2 = [];
      toks.forEach(function (x) { if (/^\d+$/.test(x)) s2.push(+x); else { var y = s2.pop(), z = s2.pop(); s2.push(x === '+' ? y + z : x === '-' ? y - z : x === '*' ? y * z : (z ? Math.round(y / z) : y)); } });
      wrongs.push(s2[0]);
      num('পোস্টফিক্স রাশি ' + toks.join(' ') + ' এর মান কত?', val, t, 'স্ট্যাক: সংখ্যা পুশ; অপারেটর পেলে ওপরের দুটি পপ করে (দ্বিতীয়টি op প্রথমটি) ফল পুশ। মান ' + val + '।', wrongs.concat([val + 1, val - 1]));
    }
    for (var s = 0; s < 60; s++) {
      var stack = [], queue = [], ops = [], vals = T.shuffle(range(1, 50)).slice(0, 7), vi = 0, pushes = 0;
      for (var o = 0; o < 9; o++) {
        if (vi < vals.length && (stack.length < 1 || T.r() < 0.6)) { var v = vals[vi++]; stack.push(v); queue.push(v); ops.push('push ' + v); pushes++; }
        else if (stack.length > 1) { stack.pop(); queue.shift(); ops.push('pop'); }
      }
      if (!stack.length || pushes < 4) continue;
      var pushed = vals.slice(0, vi), topv = stack[stack.length - 1], front = queue[0];
      var others = pushed.filter(function (x) { return x !== topv; });
      if (s % 2) opt('একটি খালি স্ট্যাকে পরপর: ' + ops.join(', ') + '। এখন শীর্ষে (top) কোন উপাদান?', topv, [front].concat(T.shuffle(others)), t, 'স্ট্যাক LIFO: শেষে ঢোকানো আগে বের হয়। শেষ অবস্থা (নিচ → ওপর): ' + stack.join(', ') + '।');
      else {
        var qops = ops.map(function (x) { return x.replace('push', 'enqueue').replace('pop', 'dequeue'); });
        var qothers = pushed.filter(function (x) { return x !== front; });
        opt('একটি খালি কিউতে পরপর: ' + qops.join(', ') + '। এখন সামনে (front) কোন উপাদান?', front, [topv].concat(T.shuffle(qothers)), t, 'কিউ FIFO: আগে ঢোকানো আগে বের হয়। শেষ অবস্থা (সামনে → পেছনে): ' + queue.join(', ') + '।');
      }
    }
    function bst(keys) { var root = null; keys.forEach(function (k) { var n = { k: k }; if (!root) { root = n; return; } var c = root; while (true) { if (k < c.k) { if (!c.l) { c.l = n; break; } c = c.l; } else { if (!c.r) { c.r = n; break; } c = c.r; } } }); return root; }
    function tr(n, kind, out) { if (!n) return out; if (kind === 'pre') out.push(n.k); tr(n.l, kind, out); if (kind === 'in') out.push(n.k); tr(n.r, kind, out); if (kind === 'post') out.push(n.k); return out; }
    function level(n) { var q = [n], o = []; while (q.length) { var x = q.shift(); o.push(x.k); if (x.l) q.push(x.l); if (x.r) q.push(x.r); } return o; }
    function height(n) { return n ? 1 + Math.max(height(n.l), height(n.r)) : 0; }
    var KN = { pre: 'প্রিঅর্ডার (Preorder)', post: 'পোস্টঅর্ডার (Postorder)', lvl: 'লেভেল-অর্ডার', in: 'ইনঅর্ডার (Inorder)' };
    for (var b2 = 0; b2 < 90; b2++) {
      var keys = T.shuffle(range(5, 95, 5)).slice(0, T.int(6, 8)), root = bst(keys);
      var R = { pre: tr(root, 'pre', []).join(', '), post: tr(root, 'post', []).join(', '), in: tr(root, 'in', []).join(', '), lvl: level(root).join(', ') };
      var kind = ['pre', 'post', 'lvl', 'pre', 'post', 'in'][b2 % 6];
      var head = 'খালি BST-তে ক্রমানুসারে ' + keys.join(', ') + ' ঢোকানো হলো।';
      if (b2 % 9 === 8) { var h = height(root) - 1; num(head + ' গাছটির উচ্চতা কত (শুধু মূলের উচ্চতা 0 ধরে)?', h, t, 'মূল থেকে সবচেয়ে দূরের পাতা পর্যন্ত প্রান্তের সংখ্যা = ' + h + '।', [h + 1, h - 1, keys.length - 1]); continue; }
      opt(head + ' এর ' + KN[kind] + ' ট্রাভার্সাল কোনটি?', R[kind], Object.keys(R).filter(function (x) { return x !== kind; }).map(function (x) { return R[x]; }).concat([keys.join(', ')]), t,
        kind === 'pre' ? 'মূল → বাম → ডান।' : kind === 'post' ? 'বাম → ডান → মূল।' : kind === 'in' ? 'বাম → মূল → ডান; BST-তে সবসময় সাজানো ক্রম।' : 'স্তরে স্তরে, বাঁ থেকে ডানে।');
    }
    range(0, 10).forEach(function (l) { num('বাইনারি ট্রির ' + l + ' নম্বর স্তরে (মূল = স্তর 0) সর্বোচ্চ কয়টি নোড থাকতে পারে?', Math.pow(2, l), t, '2ˡ = ' + Math.pow(2, l) + '।', [Math.pow(2, l + 1) - 1, 2 * l, Math.pow(2, l) - 1]); });
    range(1, 10).forEach(function (h) { num('উচ্চতা ' + h + ' (শুধু মূলের উচ্চতা 0) এমন বাইনারি ট্রিতে সর্বোচ্চ কয়টি নোড থাকতে পারে?', Math.pow(2, h + 1) - 1, t, '2^(h+1) − 1 = ' + (Math.pow(2, h + 1) - 1) + '।', [Math.pow(2, h) - 1, Math.pow(2, h + 1), Math.pow(2, h)]); });
    lim(range(3, 500), 30).forEach(function (n) {
      num(n + 'টি নোডের একটি ট্রিতে কয়টি প্রান্ত (edge) থাকে?', n - 1, t, 'ট্রিতে প্রান্ত = নোড − 1 = ' + (n - 1) + '।', [n, n + 1, n * (n - 1) / 2]);
      if (n <= 60) num(n + 'টি শীর্ষের একটি সম্পূর্ণ (complete) অনির্দেশিত গ্রাফে কয়টি প্রান্ত?', n * (n - 1) / 2, t, 'n(n − 1)/2 = ' + (n * (n - 1) / 2) + '।', [n * (n - 1), n - 1, n * n]);
    });
    lim(range(4, 70), 25).forEach(function (n) { num('একটি পূর্ণ (full) বাইনারি ট্রিতে অভ্যন্তরীণ নোড ' + n + 'টি হলে পাতা (leaf) নোড কয়টি?', n + 1, t, 'পূর্ণ বাইনারি ট্রিতে পাতা = অভ্যন্তরীণ নোড + 1।', [n, 2 * n, n - 1]); });
    lim(range(2, 5000), 40).forEach(function (n) {
      var c = Math.floor(Math.log(n) / Math.LN2) + 1; if (Math.pow(2, c) <= n) c++; if (Math.pow(2, c - 1) > n) c--;
      num(n + 'টি উপাদানের সাজানো অ্যারেতে বাইনারি সার্চে সবচেয়ে খারাপ ক্ষেত্রে কয়টি তুলনা লাগে?', c, t, '⌊log₂ ' + n + '⌋ + 1 = ' + c + '; লিনিয়ার সার্চে লাগত ' + n + 'টি।', [n, c + 1, Math.ceil(n / 2)]);
    });
    for (var bs = 0; bs < 50; bs++) {
      var arr = T.shuffle(range(1, 60)).slice(0, T.int(5, 7)), a1 = arr.slice(), a2 = arr.slice(), a3 = arr.slice(), sorted = arr.slice().sort(function (x, y) { return x - y; });
      for (var j = 0; j < a1.length - 1; j++) if (a1[j] > a1[j + 1]) { var tmp = a1[j]; a1[j] = a1[j + 1]; a1[j + 1] = tmp; }
      var mi = a2.indexOf(Math.min.apply(null, a2)), tp = a2[0]; a2[0] = a2[mi]; a2[mi] = tp;
      if (a3[1] < a3[0]) { var t3 = a3[0]; a3[0] = a3[1]; a3[1] = t3; }
      var a1b = a1.slice(); for (var j3 = 0; j3 < a1b.length - 2; j3++) if (a1b[j3] > a1b[j3 + 1]) { var t4 = a1b[j3]; a1b[j3] = a1b[j3 + 1]; a1b[j3 + 1] = t4; }
      var J = function (a) { return a.join(', '); };
      if (bs % 2) opt('অ্যারে [' + J(arr) + '] কে বাবল সর্টে (ছোট থেকে বড়) সাজালে প্রথম পাসের পর অ্যারেটি কেমন হবে?', J(a1), [J(a2), J(a1b), J(sorted), J(a3)], t, 'প্রথম পাসে পাশাপাশি জোড়া তুলনা করে বড়টি ডানে সরে; সবচেয়ে বড় ' + Math.max.apply(null, arr) + ' শেষে পৌঁছায়: [' + J(a1) + ']।');
      else opt('অ্যারে [' + J(arr) + '] কে সিলেকশন সর্টে (ছোট থেকে বড়) সাজালে প্রথম পাসের পর অ্যারেটি কেমন হবে?', J(a2), [J(a1), J(sorted), J(a3), J(arr.slice().reverse())], t, 'প্রথম পাসে সবচেয়ে ছোট ' + Math.min.apply(null, arr) + ' খুঁজে প্রথম ঘরের সঙ্গে অদলবদল: [' + J(a2) + ']।');
    }
    lim(range(3, 60), 25).forEach(function (n) { num(n + 'টি উপাদানে বাবল সর্টে সবচেয়ে খারাপ ক্ষেত্রে মোট কয়টি তুলনা লাগে?', n * (n - 1) / 2, t, 'n(n − 1)/2 = ' + (n * (n - 1) / 2) + '।', [n * n, n - 1, n * (n + 1) / 2]); });
    for (var ad = 0; ad < 50; ad++) {
      var base = T.pick([1000, 2000, 500, 1200, 3000, 100]), w = T.pick([1, 2, 4, 8]);
      if (ad % 2) { var ix = T.int(1, 60); num('একটি অ্যারের ভিত্তি ঠিকানা ' + base + ', প্রতিটি উপাদান ' + w + ' বাইট এবং সূচক 0 থেকে শুরু। A[' + ix + '] এর ঠিকানা কত?', base + ix * w, t, 'ভিত্তি + সূচক × আকার = ' + base + ' + ' + ix + ' × ' + w + ' = ' + (base + ix * w) + '।', [base + (ix - 1) * w, base + ix, base + (ix + 1) * w]); }
      else { var rr = T.int(3, 10), cc = T.int(3, 10), i4 = T.int(0, rr - 1), j4 = T.int(0, cc - 1), addr = base + (i4 * cc + j4) * w;
        num('একটি ' + rr + ' × ' + cc + ' অ্যারে সারি-প্রধান (row-major) ক্রমে রাখা; ভিত্তি ঠিকানা ' + base + ', প্রতিটি উপাদান ' + w + ' বাইট, সূচক 0 থেকে। A[' + i4 + '][' + j4 + '] এর ঠিকানা কত?', addr, t, 'ভিত্তি + (i × কলাম + j) × আকার = ' + base + ' + (' + i4 + ' × ' + cc + ' + ' + j4 + ') × ' + w + ' = ' + addr + '।', [base + (j4 * rr + i4) * w, base + (i4 * cc + j4), addr + w]); }
    }
    for (var hs = 0; hs < 30; hs++) {
      var m = T.pick([7, 10, 11, 13, 17]), key = T.int(20, 999);
      num('হ্যাশ ফাংশন h(k) = k mod ' + m + ' হলে কী ' + key + ' কোন ঘরে (index) যাবে?', key % m, t, key + ' ÷ ' + m + ' এর ভাগশেষ = ' + (key % m) + '।', [Math.floor(key / m) % m, (key % m) + 1, (key + 1) % m]);
    }
    var CX = T.table(`
লিনিয়ার সার্চ|O(n)
বাইনারি সার্চ|O(log n)
বাবল সর্ট (খারাপ ক্ষেত্র)|O(n²)
সিলেকশন সর্ট|O(n²)
ইনসারশন সর্ট (খারাপ ক্ষেত্র)|O(n²)
ইনসারশন সর্ট (আগেই সাজানো)|O(n)
মার্জ সর্ট|O(n log n)
হিপ সর্ট|O(n log n)
কুইক সর্ট (গড়)|O(n log n)
কুইক সর্ট (খারাপ ক্ষেত্র)|O(n²)
অ্যারের সূচক দিয়ে উপাদান পড়া|O(1)
স্ট্যাকে push/pop|O(1)
সুষম BST-তে খোঁজা|O(log n)
`);
    T.fwd(CX, 0, 1, function (r) { return er(r[0]) + ' সময়-জটিলতা কত?'; }, t);
    var DS = T.table(`
স্ট্যাক|LIFO (শেষে ঢুকে আগে বের হয়)
কিউ|FIFO (আগে ঢুকে আগে বের হয়)
BFS|কিউ ব্যবহার করে
DFS|স্ট্যাক (বা রিকার্সন) ব্যবহার করে
ফাংশন কল ব্যবস্থাপনা|স্ট্যাক
প্রিন্টারের কাজের সারি|কিউ
লিংকড লিস্ট|প্রতিটি নোডে ডেটা ও পরের নোডের পয়েন্টার
সার্কুলার কিউ|শেষ ঘরের পরে আবার প্রথম ঘর ব্যবহার করে
ডিক (Deque)|দুই প্রান্তেই ঢোকানো ও বের করা যায়
প্রায়োরিটি কিউ|অগ্রাধিকার অনুযায়ী বের হয় (হিপ দিয়ে তৈরি)
`);
    T.fwd(DS, 0, 1, function (r) { return r[0] + ' — কোন বৈশিষ্ট্য/কাঠামো সঠিক?'; }, t);
  });
})();
