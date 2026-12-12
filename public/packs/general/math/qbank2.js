/* প্রশ্নব্যাংক: গণিত (২) — নতুন পাঠের টপিক; প্রতিটি উত্তর হিসাব করে নির্ণীত, বিকল্প আসে প্রচলিত ভুল থেকে */
QB.add('math', function (T) {
  var b = T.bn;
  function each(a, f) { a.forEach(f); }
  function range(a, z, s) { var o = []; for (var i = a; i <= z; i += (s || 1)) o.push(i); return o; }
  function lim(arr, n) { return T.shuffle(arr).slice(0, n); }
  function gcd(a, c) { a = Math.abs(a); c = Math.abs(c); return c ? gcd(c, a % c) : a; }
  function rd(v) { return Math.round(v * 100) / 100; }
  function sn(v) { v = rd(v); return v < 0 ? '−' + b(-v) : b(v); }
  function fr(n, d) { if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; n /= g; d /= g; return d === 1 ? sn(n) : sn(n) + '/' + b(d); }
  function fact(n) { var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; }
  function P(n, r) { var x = 1; for (var i = 0; i < r; i++) x *= (n - i); return x; }
  function C(n, r) { if (r < 0 || r > n) return 0; r = Math.min(r, n - r); var x = 1; for (var i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); }
  function pw(x, e) { return Math.pow(x, e); }
  var SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', '−': '⁻', 'x': 'ˣ', 'n': 'ⁿ', 'm': 'ᵐ' };
  function sup(s) { return String(s).split('').map(function (c) { return SUP[c] || c; }).join(''); }
  function sub(s) { return String(s).replace(/\d/g, function (d) { return '₀₁₂₃₄₅₆₇₈₉'[d]; }); }
  function ord(n) { return ({ 1: '১ম', 2: '২য়', 3: '৩য়', 4: '৪র্থ', 5: '৫ম', 6: '৬ষ্ঠ', 7: '৭ম', 8: '৮ম', 9: '৯ম', 10: '১০ম' })[n] || b(n) + 'তম'; }
  function cx(a, v) { v = v || 'x'; return a === 1 ? v : a === -1 ? '−' + v : sn(a) + v; }
  function pl(c) { return c < 0 ? ' − ' + b(-c) : ' + ' + b(c); }
  /* পূর্ণসংখ্যার উত্তর: ধনাত্মক হলে T.num, ঋণাত্মক হলে চিহ্নসহ বিকল্প */
  function iq(q, ans, t, e, unit, extra) {
    unit = unit || '';
    if (ans >= 0) return T.num(q, ans, t, e, unit, extra);
    T.q(q, sn(ans) + unit, [-ans, ans + 1, ans - 1, ans + 2].concat(extra || []).map(function (v) { return sn(v) + unit; }), t, e);
  }
  function setStr(a) { return a.length ? '{' + a.map(b).join(', ') + '}' : '∅'; }
  function sur(k, r) { return r === 1 ? b(k) : (k === 1 ? '' : b(k)) + '√' + b(r); }

  /* ================= ঐকিক নিয়ম ================= */
  var TU = 'ঐকিক নিয়ম';
  var ITEMS = [['কলম', 5, 30], ['খাতা', 10, 60], ['ডিম', 8, 15], ['আম', 10, 50], ['পেনসিল', 3, 15], ['সাবান', 20, 80], ['বই', 50, 300], ['কলা', 3, 12], ['চেয়ার', 400, 1500], ['শার্ট', 300, 1200]];
  var IC = [];
  each(ITEMS, function (it) { each(range(2, 12), function (n) { each(range(2, 30, 3), function (m) { if (m !== n) IC.push([it[0], n, m, T.int(it[1], it[2])]); }); }); });
  each(lim(IC, 60), function (c) {
    T.num(b(c[1]) + 'টি ' + c[0] + '-এর দাম ' + b(c[1] * c[3]) + ' টাকা হলে ' + b(c[2]) + 'টি ' + c[0] + '-এর দাম কত?', c[2] * c[3], TU, '১টির দাম ' + b(c[1] * c[3]) + ' ÷ ' + b(c[1]) + ' = ' + b(c[3]) + ' টাকা; ' + b(c[2]) + 'টির ' + b(c[3]) + ' × ' + b(c[2]), ' টাকা');
  });
  var MD = [];
  each(range(4, 30), function (m1) { each(range(4, 40), function (d1) { each(range(3, 60), function (m2) { if (m2 === m1 || (m1 * d1) % m2) return; var d2 = m1 * d1 / m2; if (d2 >= 2 && d2 !== d1) MD.push([m1, d1, m2, d2]); }); }); });
  each(lim(MD, 70), function (c) {
    T.num(b(c[0]) + ' জন লোক একটি কাজ ' + b(c[1]) + ' দিনে করতে পারে। ' + b(c[2]) + ' জন লোক কাজটি কত দিনে করবে?', c[3], TU, 'লোক × দিন = ' + b(c[0] * c[1]) + ' জন-দিন; ' + b(c[0] * c[1]) + ' ÷ ' + b(c[2]) + ' = ' + b(c[3]) + ' (লোক বাড়লে দিন কমে)', ' দিন', [c[2] * c[1] / c[0]]);
  });
  each(lim(MD, 50), function (c) {
    T.num('একটি কাজ ' + b(c[0]) + ' জন লোক ' + b(c[1]) + ' দিনে শেষ করে। কাজটি ' + b(c[3]) + ' দিনে শেষ করতে কত জন লোক লাগবে?', c[2], TU, b(c[0]) + ' × ' + b(c[1]) + ' ÷ ' + b(c[3]) + ' = ' + b(c[2]), ' জন', [c[0] * c[3] / c[1]]);
  });
  var FD = [];
  each(range(100, 1000, 50), function (N) { each([20, 30, 40, 45, 50, 60, 80, 90, 100, 120], function (D) { each([5, 10, 15, 20], function (k) { if (k >= D) return; each(range(25, 400, 25), function (x) { [-1, 1].forEach(function (s) { var N2 = N + s * x; if (N2 <= 0) return; var v = N * (D - k) / N2; if (v === Math.round(v) && v !== D - k) FD.push([N, D, k, x, s, v, N2]); }); }); }); }); });
  each(lim(FD, 60), function (c) {
    T.num('একটি দুর্গে ' + b(c[0]) + ' জন সৈন্যের ' + b(c[1]) + ' দিনের খাবার আছে। ' + b(c[2]) + ' দিন পর ' + b(c[3]) + ' জন সৈন্য ' + (c[4] < 0 ? 'চলে গেল' : 'নতুন যোগ দিল') + '। বাকি খাবারে আর কত দিন চলবে?', c[5], TU, 'বাকি ' + b(c[1] - c[2]) + ' দিনের খাবার ' + b(c[0]) + ' জনের; ' + b(c[0]) + ' × ' + b(c[1] - c[2]) + ' ÷ ' + b(c[6]) + ' = ' + b(c[5]), ' দিন', [c[0] * c[1] / c[6], c[1] - c[2]]);
  });
  var MV = [], WL = [100, 120, 150, 200, 240, 300, 360, 400];
  for (var i = 0; i < 6000 && MV.length < 400; i++) {
    var m1 = T.int(4, 20), h1 = T.int(4, 10), d1 = T.int(5, 30), w1 = T.pick(WL), m2 = T.int(4, 30), h2 = T.int(4, 10), w2 = T.pick(WL);
    var d2 = m1 * h1 * d1 * w2 / (w1 * m2 * h2);
    if (d2 === Math.round(d2) && d2 >= 2 && d2 !== d1 && !(m1 === m2 && h1 === h2)) MV.push([m1, h1, d1, w1, m2, h2, w2, d2]);
  }
  each(lim(MV, 40), function (c) {
    T.num(b(c[0]) + ' জন লোক দৈনিক ' + b(c[1]) + ' ঘণ্টা কাজ করে ' + b(c[2]) + ' দিনে ' + b(c[3]) + ' মিটার রাস্তা তৈরি করে। ' + b(c[4]) + ' জন লোক দৈনিক ' + b(c[5]) + ' ঘণ্টা কাজ করে ' + b(c[6]) + ' মিটার রাস্তা কত দিনে তৈরি করবে?', c[7], TU, 'M₁D₁H₁/W₁ = M₂D₂H₂/W₂ → D₂ = ' + b(c[0]) + ' × ' + b(c[2]) + ' × ' + b(c[1]) + ' × ' + b(c[6]) + ' ÷ (' + b(c[3]) + ' × ' + b(c[4]) + ' × ' + b(c[5]) + ') = ' + b(c[7]), ' দিন');
  });
  var FU = [];
  each(range(2, 10), function (L) { each(range(8, 20), function (k) { each(range(100, 600, 20), function (Dk) { if (Dk % k === 0 && Dk !== L * k) FU.push([L, k, Dk, Dk / k]); }); }); });
  each(lim(FU, 30), function (c) {
    T.num('একটি গাড়ি ' + b(c[0]) + ' লিটার তেলে ' + b(c[0] * c[1]) + ' কিমি যায়। ' + b(c[2]) + ' কিমি যেতে কত লিটার তেল লাগবে?', c[3], TU, '১ লিটারে ' + b(c[1]) + ' কিমি; ' + b(c[2]) + ' ÷ ' + b(c[1]) + ' = ' + b(c[3]), ' লিটার');
  });
  var PU = [];
  each(range(2, 12), function (p) { each(range(2, 24), function (h) { each(range(2, 16), function (q) { if (q !== p && (p * h) % q === 0 && p * h / q !== h) PU.push([p, h, q, p * h / q]); }); }); });
  each(lim(PU, 25), function (c) {
    T.num(b(c[0]) + 'টি পাম্প একটি ট্যাংকের পানি ' + b(c[1]) + ' ঘণ্টায় সেচে খালি করে। ' + b(c[2]) + 'টি পাম্পে কত ঘণ্টা লাগবে?', c[3], TU, b(c[0]) + ' × ' + b(c[1]) + ' ÷ ' + b(c[2]) + ' = ' + b(c[3]) + ' (পাম্প বাড়লে সময় কমে)', ' ঘণ্টা', [c[2] * c[1] / c[0]]);
  });
  var WG = [];
  each(range(2, 10), function (m1) { each(range(4, 15), function (d1) { each(range(2, 12), function (m2) { each(range(3, 20), function (d2) { var u = T.int(3, 12) * 50; if (m1 * d1 !== m2 * d2) WG.push([m1, d1, m1 * d1 * u, m2, d2, m2 * d2 * u]); }); }); }); });
  each(lim(WG, 30), function (c) {
    T.num(b(c[0]) + ' জন শ্রমিক ' + b(c[1]) + ' দিনে মোট ' + b(c[2]) + ' টাকা মজুরি পায়। একই হারে ' + b(c[3]) + ' জন শ্রমিক ' + b(c[4]) + ' দিনে কত টাকা পাবে?', c[5], TU, '১ জনের ১ দিনের মজুরি ' + b(c[2]) + ' ÷ (' + b(c[0]) + ' × ' + b(c[1]) + ') = ' + b(c[2] / (c[0] * c[1])) + ' টাকা', ' টাকা');
  });

  /* ================= সূচক ================= */
  var TI = 'সূচক', BASES = [2, 3, 4, 5, 6, 7, 10];
  each(BASES, function (s) { for (var e = 2; pw(s, e) <= 100000; e++) T.num(b(s) + 'ˣ = ' + b(pw(s, e)) + ' হলে x = ?', e, TI, b(pw(s, e)) + ' = ' + b(s) + sup(e), '', [e + 1, e - 1]); });
  var EQ = [];
  each([2, 3, 5], function (s) { each(range(3, 9), function (e) { if (pw(s, e) > 100000) return; each([1, 2, 3], function (k) { if (e > k) EQ.push([s, e, k, 1]); EQ.push([s, e, k, -1]); }); }); });
  each(lim(EQ, 40), function (c) {
    var x = c[3] > 0 ? c[1] - c[2] : c[1] + c[2];
    T.num(b(c[0]) + sup('x' + (c[3] > 0 ? '+' : '-') + c[2]) + ' = ' + b(pw(c[0], c[1])) + ' হলে x = ?', x, TI, b(pw(c[0], c[1])) + ' = ' + b(c[0]) + sup(c[1]) + '; x ' + (c[3] > 0 ? '+ ' : '− ') + b(c[2]) + ' = ' + b(c[1]), '', [c[1], c[3] > 0 ? c[1] + c[2] : c[1] - c[2]]);
  });
  var FE = [];
  each([2, 3, 5], function (s) { each([2, 3], function (i) { each(range(1, 9), function (j) { if (j === i || pw(s, i) > 1000 || pw(s, j) > 100000) return; FE.push([s, i, j]); }); }); });
  each(lim(FE, 30), function (c) {
    var A = pw(c[0], c[1]), B = pw(c[0], c[2]);
    T.q(b(A) + 'ˣ = ' + b(B) + ' হলে x = ?', fr(c[2], c[1]), [fr(c[1], c[2]), sn(c[2] - c[1]), fr(c[2] + 1, c[1]), fr(c[2], c[1] + 1), sn(c[2] * c[1])], TI, b(A) + ' = ' + b(c[0]) + sup(c[1]) + ', ' + b(B) + ' = ' + b(c[0]) + sup(c[2]) + '; তাই ' + b(c[1]) + 'x = ' + b(c[2]));
  });
  var FP = [];
  each([2, 3, 4, 5, 6, 7, 10], function (s) { each([2, 3, 4, 5], function (q) { var N = pw(s, q); if (N > 10000) return; each(range(1, q + 3), function (p) { if (p !== q && gcd(p, q) === 1 && pw(s, p) <= 100000 && !(p === 1 && q === 2 && s > 9)) FP.push([N, p, q, s]); }); }); });
  each(lim(FP, 40), function (c) {
    T.num(b(c[0]) + '^(' + b(c[1]) + '/' + b(c[2]) + ') = ?', pw(c[3], c[1]), TI, b(c[0]) + '-এর ' + b(c[2]) + '-তম মূল ' + b(c[3]) + '; তার ' + b(c[1]) + ' ঘাত = ' + b(pw(c[3], c[1])), '', [pw(c[3], c[1] + 1), c[0] * c[1] / c[2]]);
  });
  each(lim([].concat.apply([], range(2, 10).map(function (s) { return [1, 2, 3].filter(function (n) { return pw(s, n) <= 1000; }).map(function (n) { return [s, n]; }); })), 22), function (c) {
    var v = pw(c[0], c[1]);
    T.q(b(c[0]) + sup('-' + c[1]) + ' = ?', '১/' + b(v), ['−' + b(v), '১/' + b(c[0] * c[1]), '−১/' + b(v), b(v), '−' + b(c[0] * c[1]), '১/' + b(v * c[0])], TI, 'a⁻ⁿ = ১/aⁿ; ঋণাত্মক সূচক মানে উল্টে দেওয়া, ঋণাত্মক সংখ্যা নয়');
  });
  var OPS = [];
  each([2, 3, 5], function (s) { each(range(1, 6), function (m) { each(range(1, 6), function (n) { if (pw(s, m + n) <= 100000) OPS.push(['×', s, m, n, pw(s, m + n), pw(s, m * n)]); if (m > n) OPS.push(['÷', s, m, n, pw(s, m - n), pw(s, m + n)]); if (m > 1 && n > 1 && pw(s, m * n) <= 100000) OPS.push(['^', s, m, n, pw(s, m * n), pw(s, m + n)]); }); }); });
  each(lim(OPS, 40), function (c) {
    var q = c[0] === '^' ? '(' + b(c[1]) + sup(c[2]) + ')' + sup(c[3]) : b(c[1]) + sup(c[2]) + ' ' + c[0] + ' ' + b(c[1]) + sup(c[3]);
    var rule = c[0] === '×' ? 'গুণে সূচক যোগ: ' + b(c[1]) + sup(c[2] + c[3]) : c[0] === '÷' ? 'ভাগে সূচক বিয়োগ: ' + b(c[1]) + sup(c[2] - c[3]) : 'ঘাতের ঘাতে সূচক গুণ: ' + b(c[1]) + sup(c[2] * c[3]);
    T.num(q + ' = ?', c[4], TI, rule, '', c[5] <= 1e6 ? [c[5]] : []);
  });
  T.table(
    'aᵐ × aⁿ = ?|aᵐ⁺ⁿ|aᵐⁿ|aᵐ⁻ⁿ|a^(m/n)\n' +
    'aᵐ ÷ aⁿ = ?|aᵐ⁻ⁿ|aᵐ⁺ⁿ|a^(m/n)|aᵐⁿ\n' +
    '(aᵐ)ⁿ = ?|aᵐⁿ|aᵐ⁺ⁿ|aᵐ⁻ⁿ|aⁿ\n' +
    'a⁰ = ? (a ≠ ০)|১|০|a|অসংজ্ঞায়িত\n' +
    'a⁻ⁿ = ?|১/aⁿ|−aⁿ|−na|aⁿ\n' +
    '(ab)ⁿ = ?|aⁿbⁿ|abⁿ|aⁿb|(a + b)ⁿ\n' +
    '(a/b)ⁿ = ?|aⁿ/bⁿ|a/bⁿ|aⁿ/b|(a − b)ⁿ\n' +
    'a^(১/n) কীসের সমান?|a-এর n-তম মূল|a/n|n × a|aⁿ\n' +
    '(−১)^(বিজোড় সংখ্যা) = ?|−১|১|০|অসংজ্ঞায়িত\n' +
    '(−১)^(জোড় সংখ্যা) = ?|১|−১|০|২\n' +
    'aˣ = aʸ (a > ০, a ≠ ১) হলে কোনটি সত্য?|x = y|x > y|x < y|x + y = ১\n' +
    '(২/৩)⁻² = ?|৯/৪|৪/৯|−৪/৯|−৯/৪\n' +
    '২⁰ + ৩⁰ + ৪⁰ = ?|৩|০|৯|১'
  ).forEach(function (r) { T.q(r[0], r[1], [r[2], r[3], r[4]], TI, 'সূচকের নিয়ম'); });
  var CMP = [[2, 40], [3, 30], [5, 20], [6, 15], [7, 15], [10, 10], [2, 50], [3, 20], [5, 10]];
  for (var k = 0; k < 30; k++) {
    var pick = T.shuffle(CMP).slice(0, 4), lg = pick.map(function (x) { return x[1] * Math.log(x[0]); });
    var mx = lg.indexOf(Math.max.apply(null, lg)), mn = lg.indexOf(Math.min.apply(null, lg));
    var lab = pick.map(function (x) { return b(x[0]) + sup(x[1]); });
    if (k % 2) T.q('নিচের কোনটি বৃহত্তম?', lab[mx], lab.filter(function (_, j) { return j !== mx; }), TI, 'তুলনায় সূচক সমান করে নিন বা লগ তুলনা করুন: n × log(a) যার বড়, সেটিই বড়');
    else T.q('নিচের কোনটি ক্ষুদ্রতম?', lab[mn], lab.filter(function (_, j) { return j !== mn; }), TI, 'সূচক সমান করে তুলনা: যেমন ২⁴⁰ = (২⁴)¹⁰ = ১৬¹⁰, ৩³⁰ = (৩³)¹⁰ = ২৭¹⁰');
  }

  /* ================= সমান্তর ও গুণোত্তর ধারা ================= */
  var TS = 'সমান্তর ও গুণোত্তর ধারা';
  var AP = [];
  each(range(1, 20), function (a) { each(range(2, 9), function (d) { each(range(10, 40, 2), function (n) { AP.push([a, d, n]); }); }); });
  each(lim(AP, 60), function (c) {
    var v = c[0] + (c[2] - 1) * c[1];
    T.num(b(c[0]) + ', ' + b(c[0] + c[1]) + ', ' + b(c[0] + 2 * c[1]) + ', … ধারার ' + ord(c[2]) + ' পদ কত?', v, TS, 'a + (n − ১)d = ' + b(c[0]) + ' + ' + b(c[2] - 1) + ' × ' + b(c[1]) + ' = ' + b(v), '', [c[0] + c[2] * c[1], c[0] + (c[2] - 2) * c[1]]);
  });
  each(lim(AP, 40), function (c) {
    var v = c[0] + (c[2] - 1) * c[1];
    T.num(b(c[0]) + ', ' + b(c[0] + c[1]) + ', ' + b(c[0] + 2 * c[1]) + ', … ধারার কততম পদ ' + b(v) + '?', c[2], TS, 'পদসংখ্যা = (শেষ − প্রথম) ÷ d + ১ = (' + b(v) + ' − ' + b(c[0]) + ') ÷ ' + b(c[1]) + ' + ১ = ' + b(c[2]), 'তম', [c[2] - 1, c[2] + 1]);
  });
  var AS = [];
  each(range(1, 10), function (a) { each(range(1, 6), function (d) { each(range(5, 30), function (n) { var S = n * (2 * a + (n - 1) * d) / 2; if (S === Math.round(S)) AS.push([a, d, n, S]); }); }); });
  each(lim(AS, 40), function (c) {
    T.num(b(c[0]) + ' + ' + b(c[0] + c[1]) + ' + ' + b(c[0] + 2 * c[1]) + ' + … ধারার প্রথম ' + b(c[2]) + 'টি পদের সমষ্টি কত?', c[3], TS, 'n/২ × [২a + (n − ১)d] = ' + b(c[2]) + '/২ × [' + b(2 * c[0]) + ' + ' + b((c[2] - 1) * c[1]) + '] = ' + b(c[3]), '', [c[2] * (c[0] + c[0] + (c[2] - 1) * c[1]), c[2] * (2 * c[0] + c[2] * c[1]) / 2]);
  });
  each([10, 12, 15, 20, 25, 30, 40, 50, 60, 75, 80, 100, 120, 150, 200], function (n) {
    T.num('১ + ২ + ৩ + … + ' + b(n) + ' = ?', n * (n + 1) / 2, TS, 'n(n + ১)/২ = ' + b(n) + ' × ' + b(n + 1) + ' ÷ ২', '', [n * (n - 1) / 2, n * n / 2]);
  });
  each(lim(range(5, 60), 20), function (n) { T.num('প্রথম ' + b(n) + 'টি বিজোড় স্বাভাবিক সংখ্যার যোগফল কত?', n * n, TS, 'প্রথম n বিজোড়ের যোগফল n² = ' + b(n * n), '', [n * (n + 1), n * (n + 1) / 2]); });
  each(lim(range(5, 60), 20), function (n) { T.num('প্রথম ' + b(n) + 'টি জোড় স্বাভাবিক সংখ্যার যোগফল কত?', n * (n + 1), TS, 'প্রথম n জোড়ের যোগফল n(n + ১) = ' + b(n * (n + 1)), '', [n * n, n * (n + 1) / 2]); });
  each(range(4, 25), function (n) { if (n % 2 && n > 15) return; T.num('১² + ২² + ৩² + … + ' + b(n) + '² = ?', n * (n + 1) * (2 * n + 1) / 6, TS, 'n(n + ১)(২n + ১)/৬', '', [pw(n * (n + 1) / 2, 2)]); });
  each(range(3, 15), function (n) { T.num('১³ + ২³ + ৩³ + … + ' + b(n) + '³ = ?', pw(n * (n + 1) / 2, 2), TS, '[n(n + ১)/২]² = ' + b(n * (n + 1) / 2) + '²', '', [n * (n + 1) * (2 * n + 1) / 6]); });
  var SR = [];
  each(range(11, 60), function (p) { each(range(p + 20, 200, 10), function (q) { SR.push([p, q]); }); });
  each(lim(SR, 25), function (c) {
    var v = c[1] * (c[1] + 1) / 2 - (c[0] - 1) * c[0] / 2;
    T.num(b(c[0]) + ' থেকে ' + b(c[1]) + ' পর্যন্ত সব স্বাভাবিক সংখ্যার যোগফল কত?', v, TS, '(প্রথম + শেষ) ÷ ২ × পদসংখ্যা = (' + b(c[0]) + ' + ' + b(c[1]) + ') ÷ ২ × ' + b(c[1] - c[0] + 1), '', [c[1] * (c[1] + 1) / 2 - c[0] * (c[0] + 1) / 2]);
  });
  var MU = [];
  each([50, 100, 150, 200, 250, 300, 500, 1000], function (N) { each(range(2, 13), function (k) { MU.push([N, k]); }); });
  each(lim(MU, 40), function (c) { var v = Math.floor(c[0] / c[1]); T.num('১ থেকে ' + b(c[0]) + ' পর্যন্ত কয়টি সংখ্যা ' + b(c[1]) + ' দ্বারা বিভাজ্য?', v, TS, b(c[0]) + ' ÷ ' + b(c[1]) + '-এর ভাগফলের পূর্ণ অংশ = ' + b(v), 'টি', [v + 1]); });
  each(lim(MU.filter(function (c) { return c[0] <= 200; }), 20), function (c) { var m = Math.floor(c[0] / c[1]); T.num('১ থেকে ' + b(c[0]) + ' পর্যন্ত ' + b(c[1]) + '-এর সব গুণিতকের যোগফল কত?', c[1] * m * (m + 1) / 2, TS, b(c[1]) + ' × (১ + ২ + … + ' + b(m) + ') = ' + b(c[1]) + ' × ' + b(m * (m + 1) / 2), '', [m * (m + 1) / 2]); });
  var BT = [];
  each([[100, 200], [100, 300], [200, 400], [50, 150], [300, 500], [100, 500], [10, 100]], function (r) { each(range(3, 13), function (k) { if (r[0] % k && r[1] % k) BT.push([r[0], r[1], k]); }); });
  each(lim(BT, 20), function (c) { var v = Math.floor(c[1] / c[2]) - Math.floor(c[0] / c[2]); T.num(b(c[0]) + ' ও ' + b(c[1]) + '-এর মধ্যে ' + b(c[2]) + ' দ্বারা বিভাজ্য কয়টি সংখ্যা আছে?', v, TS, '⌊' + b(c[1]) + '/' + b(c[2]) + '⌋ − ⌊' + b(c[0]) + '/' + b(c[2]) + '⌋ = ' + b(Math.floor(c[1] / c[2])) + ' − ' + b(Math.floor(c[0] / c[2])), 'টি'); });
  var GP = [];
  each(range(1, 6), function (a) { each(range(2, 5), function (r) { each(range(4, 8), function (n) { if (a * pw(r, n - 1) <= 2000000) GP.push([a, r, n]); }); }); });
  each(lim(GP, 30), function (c) {
    var v = c[0] * pw(c[1], c[2] - 1);
    T.num(b(c[0]) + ', ' + b(c[0] * c[1]) + ', ' + b(c[0] * c[1] * c[1]) + ', … ধারার ' + ord(c[2]) + ' পদ কত?', v, TS, 'arⁿ⁻¹ = ' + b(c[0]) + ' × ' + b(c[1]) + sup(c[2] - 1), '', [c[0] * pw(c[1], c[2]), c[0] * pw(c[1], c[2] - 2)]);
  });
  each(lim(GP, 25), function (c) {
    var S = c[0] * (pw(c[1], c[2]) - 1) / (c[1] - 1);
    if (S > 1e6) return;
    T.num(b(c[0]) + ' + ' + b(c[0] * c[1]) + ' + ' + b(c[0] * c[1] * c[1]) + ' + … ধারার প্রথম ' + b(c[2]) + 'টি পদের সমষ্টি কত?', S, TS, 'a(rⁿ − ১)/(r − ১) = ' + b(c[0]) + '(' + b(c[1]) + sup(c[2]) + ' − ১)/' + b(c[1] - 1), '', [c[0] * pw(c[1], c[2] - 1), c[0] * (pw(c[1], c[2]) - 1)]);
  });
  var IG = [];
  each([2, 3, 4, 5], function (k) { each(range(1, 12), function (m) { var a = k * k * m, s = a * k / (k - 1); if (s === Math.round(s)) IG.push([a, k, s]); }); });
  each(lim(IG, 15), function (c) { T.num(b(c[0]) + ' + ' + b(c[0] / c[1]) + ' + ' + b(c[0] / c[1] / c[1]) + ' + … অসীম পর্যন্ত যোগফল কত?', c[2], TS, 'অসীম গুণোত্তর ধারা: a/(১ − r) = ' + b(c[0]) + ' ÷ (১ − ১/' + b(c[1]) + ')', '', [c[0] * 2, c[0] + c[0] / c[1]]); });

  /* ================= বিন্যাস ও সমাবেশ ================= */
  var TP = 'বিন্যাস ও সমাবেশ';
  each(range(3, 10), function (n) { T.num(b(n) + '! (ফ্যাক্টরিয়াল) = ?', fact(n), TP, b(n) + ' × ' + b(n - 1) + ' × … × ১', '', [fact(n - 1), fact(n) / 2]); });
  each(lim([].concat.apply([], range(5, 12).map(function (n) { return [1, 2, 3].map(function (k) { return [n, k]; }); })), 15), function (c) {
    T.num(b(c[0]) + '! ÷ ' + b(c[0] - c[1]) + '! = ?', P(c[0], c[1]), TP, 'উপরের দিক থেকে ' + b(c[1]) + 'টি গুণ: ' + range(c[0] - c[1] + 1, c[0]).reverse().map(b).join(' × '), '', [c[0] * c[1]]);
  });
  var PR = [];
  each(range(4, 12), function (n) { each([2, 3, 4], function (r) { if (r < n && P(n, r) <= 20000) PR.push([n, r]); }); });
  each(lim(PR, 25), function (c) { T.num(sup(c[0]) + 'P' + sub(c[1]) + ' = ?', P(c[0], c[1]), TP, 'ⁿPᵣ = n!/(n − r)! = ' + range(c[0] - c[1] + 1, c[0]).reverse().map(b).join(' × '), '', [C(c[0], c[1])]); });
  var CR = [];
  each(range(4, 15), function (n) { each([2, 3, 4, 5], function (r) { if (r < n) CR.push([n, r]); }); });
  each(lim(CR, 35), function (c) {
    var r2 = Math.min(c[1], c[0] - c[1]);
    T.num(sup(c[0]) + 'C' + sub(c[1]) + ' = ?', C(c[0], c[1]), TP, 'ⁿCᵣ = n!/[r!(n − r)!]' + (r2 !== c[1] ? '; ' + sup(c[0]) + 'C' + sub(c[1]) + ' = ' + sup(c[0]) + 'C' + sub(r2) : ''), '', P(c[0], c[1]) <= 1e6 ? [P(c[0], c[1])] : []);
  });
  each(lim(range(5, 40), 20), function (n) { T.num(b(n) + ' জনের একটি সভায় প্রত্যেকে প্রত্যেকের সঙ্গে একবার করে করমর্দন করলে মোট কতবার করমর্দন হবে?', C(n, 2), TP, 'ⁿC₂ = n(n − ১)/২ = ' + b(n) + ' × ' + b(n - 1) + ' ÷ ২', ' বার', [n * (n - 1), n * n / 2]); });
  each(lim(range(5, 20), 10), function (n) { T.num('একই সমতলে ' + b(n) + 'টি বিন্দু আছে, যাদের কোনো তিনটি এক সরলরেখায় নেই। এদের দিয়ে কয়টি সরলরেখা আঁকা যায়?', C(n, 2), TP, 'দুটি বিন্দু বাছাই = ⁿC₂', 'টি', [n * (n - 1)]); });
  each(lim(range(5, 15), 10), function (n) { T.num('একই সমতলে ' + b(n) + 'টি বিন্দু আছে, যাদের কোনো তিনটি এক সরলরেখায় নেই। এদের দিয়ে কয়টি ত্রিভুজ গঠন করা যায়?', C(n, 3), TP, 'তিনটি বিন্দু বাছাই = ⁿC₃', 'টি', [P(n, 3)]); });
  each(range(4, 9), function (n) { T.num(b(n) + ' জনকে একটি গোল টেবিলের চারপাশে কত রকমে বসানো যায়?', fact(n - 1), TP, 'বৃত্তাকার বিন্যাস (n − ১)! = ' + b(n - 1) + '!', '', [fact(n)]); });
  var WORDS = ['DHAKA', 'BANGLA', 'COMMITTEE', 'SUCCESS', 'APPLE', 'LETTER', 'BALLOON', 'MISSISSIPPI', 'PAPER', 'MANGO', 'TEACHER', 'ENGINEER', 'COMPUTER', 'EXAMINATION', 'STATISTICS', 'CALCULUS', 'PENCIL', 'RAJSHAHI', 'SYLHET', 'KHULNA', 'BARISAL', 'COMILLA', 'JESSORE', 'MOTHER', 'DAUGHTER', 'ARRANGE', 'BOOK', 'BANANA', 'COFFEE', 'TOMATO', 'PEPPER', 'SCHOOL', 'NATION', 'LEADER', 'GARDEN', 'BEAUTY', 'ORANGE', 'PATNA', 'ASSAM', 'PUTUL'];
  each(WORDS, function (w) {
    var cnt = {}, den = 1, note = [];
    w.split('').forEach(function (ch) { cnt[ch] = (cnt[ch] || 0) + 1; });
    Object.keys(cnt).forEach(function (ch) { if (cnt[ch] > 1) { den *= fact(cnt[ch]); note.push(ch + ' ' + b(cnt[ch]) + 'বার'); } });
    var v = fact(w.length) / den;
    T.num('“' + w + '” শব্দটির সব বর্ণ একসঙ্গে নিয়ে কত রকমে সাজানো যায়?', v, TP, note.length ? b(w.length) + 'টি বর্ণ; ' + note.join(', ') + ' → ' + b(w.length) + '! ÷ (' + Object.keys(cnt).filter(function (ch) { return cnt[ch] > 1; }).map(function (ch) { return b(cnt[ch]) + '!'; }).join(' × ') + ')' : b(w.length) + 'টি ভিন্ন বর্ণ → ' + b(w.length) + '!', '', den > 1 ? [fact(w.length), v * 2] : [fact(w.length - 1)]);
  });
  var CM = [];
  each(range(4, 9), function (A) { each(range(3, 8), function (B) { each(range(1, 4), function (r1) { each(range(1, 3), function (r2) { if (r1 < A && r2 < B) CM.push([A, B, r1, r2]); }); }); }); });
  each(lim(CM, 35), function (c) {
    var v = C(c[0], c[2]) * C(c[1], c[3]);
    T.num(b(c[0]) + ' জন পুরুষ ও ' + b(c[1]) + ' জন মহিলা থেকে ' + b(c[2]) + ' জন পুরুষ ও ' + b(c[3]) + ' জন মহিলা নিয়ে কত রকমে একটি কমিটি গঠন করা যায়?', v, TP, '“এবং” মানে গুণ: ' + sup(c[0]) + 'C' + sub(c[2]) + ' × ' + sup(c[1]) + 'C' + sub(c[3]) + ' = ' + b(C(c[0], c[2])) + ' × ' + b(C(c[1], c[3])), '', [C(c[0] + c[1], c[2] + c[3]), C(c[0], c[2]) + C(c[1], c[3])]);
  });
  var DG = [];
  each(range(4, 9), function (s) { each([2, 3, 4], function (k) { if (k <= s) DG.push([s, k]); }); });
  each(DG, function (c) {
    var ds = range(1, c[0]).map(b).join(', ');
    T.num(ds + ' অঙ্কগুলো দিয়ে (কোনো অঙ্ক একাধিকবার না নিয়ে) ' + b(c[1]) + ' অঙ্কের কয়টি সংখ্যা গঠন করা যায়?', P(c[0], c[1]), TP, sup(c[0]) + 'P' + sub(c[1]), 'টি', [pw(c[0], c[1]), C(c[0], c[1])]);
    if (c[1] <= 3) T.num(ds + ' অঙ্কগুলো দিয়ে (অঙ্কের পুনরাবৃত্তি করা যাবে) ' + b(c[1]) + ' অঙ্কের কয়টি সংখ্যা গঠন করা যায়?', pw(c[0], c[1]), TP, 'প্রতিটি ঘরে ' + b(c[0]) + 'টি বিকল্প: ' + b(c[0]) + sup(c[1]), 'টি', [P(c[0], c[1])]);
  });
  each(lim(CR.filter(function (c) { return c[0] >= 6; }), 20), function (c) {
    T.num('একটি পরীক্ষায় ' + b(c[0]) + 'টি প্রশ্ন থেকে যেকোনো ' + b(c[1]) + 'টির উত্তর দিতে হবে। একজন পরীক্ষার্থী কত রকমে প্রশ্ন বাছাই করতে পারেন?', C(c[0], c[1]), TP, 'বাছাইয়ে ক্রম গুরুত্বহীন → ' + sup(c[0]) + 'C' + sub(c[1]), ' রকমে', P(c[0], c[1]) <= 1e6 ? [P(c[0], c[1])] : []);
  });

  /* ================= সম্ভাবনা ================= */
  var TB = 'সম্ভাবনা';
  function pq(q, n, d, extra, e) {
    var ans = fr(n, d), w = (extra || []).concat([fr(d - n, d), fr(n, d + 1), fr(n + 1, d), fr(1, d), fr(n, d * 2), fr(n + 2, d + 2)]).filter(function (x) { var v = pv(x); return x !== ans && v >= 0 && v <= 1; });
    T.q(q, ans, T.shuffle(w.slice(0, 3)).concat(w.slice(3)), TB, e || ('অনুকূল ফল ' + b(n) + ' ÷ মোট ফল ' + b(d) + ' = ' + ans));
  }
  /* সম্ভাবনা ০ থেকে ১-এর বাইরে এমন বিকল্প রাখা হয় না — তাতে উত্তর আন্দাজে বের হয়ে যায় */
  function pv(x) { var t = String(x).replace(/[০-৯]/g, function (d) { return '০১২৩৪৫৬৭৮৯'.indexOf(d); }).replace('−', '-').split('/'); return t.length > 1 ? +t[0] / +t[1] : +t[0]; }
  var COL = ['লাল', 'নীল', 'সবুজ', 'সাদা', 'কালো', 'হলুদ'];
  var BG = [];
  each(range(1, 9), function (x) { each(range(1, 9), function (y) { each(range(0, 6), function (z) { BG.push([x, y, z]); }); }); });
  each(lim(BG, 60), function (c) {
    var cs = T.shuffle(COL).slice(0, 3), parts = [b(c[0]) + 'টি ' + cs[0], b(c[1]) + 'টি ' + cs[1]], tot = c[0] + c[1] + c[2];
    if (c[2]) parts.push(b(c[2]) + 'টি ' + cs[2]);
    var which = T.int(0, c[2] ? 2 : 1), n = c[which], neg = T.r() < 0.3;
    var stem = 'একটি থলিতে ' + parts.slice(0, -1).join(', ') + ' ও ' + parts[parts.length - 1] + ' বল আছে। দৈবভাবে একটি বল তুললে সেটি ' + cs[which] + (neg ? ' না' : '') + ' হওয়ার সম্ভাবনা কত?';
    if (neg) pq(stem, tot - n, tot, [fr(n, tot), fr(tot - n, n)]);
    else pq(stem, n, tot, [fr(n, tot - n), fr(tot - n, tot)]);
  });
  [['জোড় সংখ্যা', [2, 4, 6]], ['বিজোড় সংখ্যা', [1, 3, 5]], ['মৌলিক সংখ্যা', [2, 3, 5]], ['৩-এর গুণিতক', [3, 6]], ['৪-এর চেয়ে বড় সংখ্যা', [5, 6]], ['৩-এর চেয়ে ছোট সংখ্যা', [1, 2]], ['২-এর চেয়ে বড় সংখ্যা', [3, 4, 5, 6]], ['৫ অথবা ৬', [5, 6]], ['৬-এর উৎপাদক', [1, 2, 3, 6]], ['৭', []], ['৭-এর চেয়ে ছোট সংখ্যা', [1, 2, 3, 4, 5, 6]], ['পূর্ণবর্গ সংখ্যা', [1, 4]], ['৪', [4]], ['যৌগিক সংখ্যা', [4, 6]]].forEach(function (ev) {
    pq('একটি নিরপেক্ষ ছক্কা একবার নিক্ষেপ করলে ' + ev[0] + ' ওঠার সম্ভাবনা কত?', ev[1].length, 6, [fr(ev[1].length, 5), '১/২', '১/৩', '২/৩'], 'অনুকূল ফল: ' + (ev[1].length ? ev[1].map(b).join(', ') : 'নেই') + ' → ' + b(ev[1].length) + '/৬');
  });
  each(range(2, 12), function (s) {
    var w = 6 - Math.abs(s - 7);
    pq('দুটি নিরপেক্ষ ছক্কা একসঙ্গে নিক্ষেপ করলে উঠে আসা সংখ্যার যোগফল ' + b(s) + ' হওয়ার সম্ভাবনা কত?', w, 36, [fr(s, 36), fr(w, 12), fr(w + 1, 36)], 'মোট ফল ৩৬; যোগফল ' + b(s) + ' হয় ' + b(w) + 'ভাবে → ' + fr(w, 36));
  });
  each(range(8, 11), function (s) { var w = 0; for (var x = 1; x <= 6; x++) for (var y = 1; y <= 6; y++) if (x + y >= s) w++; pq('দুটি ছক্কা নিক্ষেপে যোগফল ' + b(s) + ' বা তার বেশি হওয়ার সম্ভাবনা কত?', w, 36, [fr(w - 1, 36), fr(13 - s, 36)]); });
  each(range(3, 6), function (s) { var w = 0; for (var x = 1; x <= 6; x++) for (var y = 1; y <= 6; y++) if (x + y <= s) w++; pq('দুটি ছক্কা নিক্ষেপে যোগফল ' + b(s) + ' বা তার কম হওয়ার সম্ভাবনা কত?', w, 36, [fr(w + 1, 36), fr(s - 1, 36)]); });
  pq('দুটি ছক্কা নিক্ষেপে দুটিতেই একই সংখ্যা ওঠার সম্ভাবনা কত?', 6, 36, ['১/৩৬', '১/১২', '১/৩']);
  each([2, 3, 4], function (n) {
    var tot = pw(2, n);
    pq(b(n) + 'টি নিরপেক্ষ মুদ্রা একসঙ্গে নিক্ষেপ করলে অন্তত একটি হেড পাওয়ার সম্ভাবনা কত?', tot - 1, tot, [fr(1, tot), fr(1, 2), fr(n, tot)], '১ − (একটিও হেড নয়) = ১ − ১/' + b(tot));
    pq(b(n) + 'টি নিরপেক্ষ মুদ্রা একসঙ্গে নিক্ষেপ করলে সবগুলোতে হেড পাওয়ার সম্ভাবনা কত?', 1, tot, [fr(1, n), fr(1, 2), fr(n, tot)]);
    each(range(1, n - 1), function (k) { pq(b(n) + 'টি নিরপেক্ষ মুদ্রা একসঙ্গে নিক্ষেপ করলে ঠিক ' + b(k) + 'টি হেড পাওয়ার সম্ভাবনা কত?', C(n, k), tot, [fr(k, n), fr(1, tot), fr(k, tot)], 'মোট ফল ' + b(tot) + '; ঠিক ' + b(k) + 'টি হেড ' + sup(n) + 'C' + sub(k) + ' = ' + b(C(n, k)) + 'ভাবে'); });
    pq(b(n) + 'টি নিরপেক্ষ মুদ্রা একসঙ্গে নিক্ষেপ করলে বড়জোর একটি হেড পাওয়ার সম্ভাবনা কত?', n + 1, tot, [fr(n, tot), fr(1, tot), fr(1, 2)], 'শূন্য হেড ১ভাবে + এক হেড ' + b(n) + 'ভাবে');
  });
  var CARD = [['টেক্কা (Ace)', 4], ['লাল রঙের তাস', 26], ['হরতনের তাস', 13], ['ছবিযুক্ত তাস (গোলাম, বিবি বা সাহেব)', 12], ['লাল রঙের সাহেব (King)', 2], ['ইস্কাপনের টেক্কা', 1], ['সাহেব অথবা বিবি', 8], ['হরতন নয় এমন তাস', 39], ['কালো রঙের ছবিযুক্ত তাস', 6], ['২ থেকে ১০ নম্বরের তাস', 36], ['কালো রঙের টেক্কা', 2], ['রুইতনের তাস', 13]];
  var CPOOL = CARD.map(function (c) { return fr(c[1], 52); });
  CARD.forEach(function (c) { pq('ভালোভাবে শাফল করা ৫২টি তাসের প্যাকেট থেকে দৈবভাবে একটি তাস টানলে সেটি ' + c[0] + ' হওয়ার সম্ভাবনা কত?', c[1], 52, T.shuffle(CPOOL), b(c[1]) + '/৫২ = ' + fr(c[1], 52) + ' (প্যাকেটে ৪ রঙ × ১৩টি তাস)'); });
  var NS = [];
  each([10, 20, 25, 30, 40, 50, 100], function (N) { each(range(2, 7), function (k) { NS.push([N, k]); }); });
  each(lim(NS, 30), function (c) { var m = Math.floor(c[0] / c[1]); pq('১ থেকে ' + b(c[0]) + ' পর্যন্ত সংখ্যাগুলো থেকে দৈবভাবে একটি সংখ্যা নিলে সেটি ' + b(c[1]) + ' দ্বারা বিভাজ্য হওয়ার সম্ভাবনা কত?', m, c[0], [fr(1, c[1]) === fr(m, c[0]) ? fr(m + 1, c[0]) : fr(1, c[1]), fr(m, c[0] - 1)], b(c[1]) + '-এর গুণিতক ' + b(m) + 'টি → ' + fr(m, c[0])); });
  [[10, 4], [20, 8], [30, 10], [50, 15], [25, 9]].forEach(function (c) { pq('১ থেকে ' + b(c[0]) + ' পর্যন্ত সংখ্যাগুলো থেকে দৈবভাবে একটি নিলে সেটি মৌলিক সংখ্যা হওয়ার সম্ভাবনা কত?', c[1], c[0], [fr(c[1] + 1, c[0]), fr(c[1] - 1, c[0])], b(c[0]) + ' পর্যন্ত মৌলিক সংখ্যা ' + b(c[1]) + 'টি (১ মৌলিক নয়)'); });
  each(range(5, 19).map(function (x) { return x * 5; }), function (p) {
    var a = (100 - p) / 100;
    T.q('কোনো ঘটনা ঘটার সম্ভাবনা ' + b((p / 100).toFixed(2)) + ' হলে ঘটনাটি না ঘটার সম্ভাবনা কত?', b(a.toFixed(2)), [b((p / 100).toFixed(2)), b(Math.min(0.99, a + 0.1).toFixed(2)), b(Math.max(0.01, a - 0.1).toFixed(2)), '১'], TB, 'P(না ঘটা) = ১ − P(ঘটা)');
  });
  T.table(
    'নিশ্চিত ঘটনার সম্ভাবনা কত?|১|০|১/২|অসীম\n' +
    'অসম্ভব ঘটনার সম্ভাবনা কত?|০|১|−১|১/২\n' +
    'কোনো ঘটনার সম্ভাবনার মান কোন সীমার মধ্যে থাকে?|০ থেকে ১|−১ থেকে ১|০ থেকে ১০০|১ থেকে অসীম\n' +
    'একটি নিরপেক্ষ মুদ্রা নিক্ষেপে হেড পাওয়ার সম্ভাবনা কত?|১/২|১|১/৪|০\n' +
    'P(A) + P(A নয়) = ?|১|০|P(A)|২\n' +
    'দুটি ছক্কা একসঙ্গে নিক্ষেপে মোট কতগুলো সম্ভাব্য ফল?|৩৬|১২|৬|২১\n' +
    'তিনটি মুদ্রা একসঙ্গে নিক্ষেপে মোট কতগুলো সম্ভাব্য ফল?|৮|৬|৯|৪'
  ).forEach(function (r) { T.q(r[0], r[1], [r[2], r[3], r[4]], TB, 'সম্ভাবনার মৌলিক ধারণা'); });

  /* ================= অসমতা ================= */
  var TQ = 'অসমতা', FLIP = { '<': '>', '>': '<', '≤': '≥', '≥': '≤' }, OPS4 = ['<', '>', '≤', '≥'];
  function ineq(q, op, k, alt, e) {
    var ans = 'x ' + op + ' ' + sn(k);
    var w = ['x ' + FLIP[op] + ' ' + sn(k), 'x ' + op + ' ' + sn(alt !== k ? alt : k + 1), 'x ' + op + ' ' + sn(k !== 0 ? -k : k - 1), 'x ' + FLIP[op] + ' ' + sn(k + 1)];
    T.q(q, ans, T.shuffle(w.slice(0, 3)).concat(w.slice(3)), TQ, e);
  }
  for (var j = 0; j < 45; j++) {
    var a = T.int(2, 9), kk = T.int(-8, 15), bb = T.int(-20, 20) || 7, op = T.pick(OPS4), cc = a * kk + bb, alt = (cc + bb) / a;
    ineq(cx(a) + pl(bb) + ' ' + op + ' ' + sn(cc) + ' হলে—', op, kk, alt === Math.round(alt) ? alt : kk + 2, cx(a) + ' ' + op + ' ' + sn(cc - bb) + ' → ' + b(a) + ' দিয়ে ভাগ (ধনাত্মক, তাই চিহ্ন একই) → x ' + op + ' ' + sn(kk));
  }
  for (j = 0; j < 40; j++) {
    a = T.int(2, 9); kk = T.int(-8, 12); bb = T.int(-15, 15) || 5; op = T.pick(OPS4); cc = -a * kk + bb;
    var q2 = cx(-a) + pl(bb) + ' ' + op + ' ' + sn(cc) + ' হলে—';
    T.q(q2, 'x ' + FLIP[op] + ' ' + sn(kk), T.shuffle(['x ' + op + ' ' + sn(kk), 'x ' + FLIP[op] + ' ' + sn(-kk || kk + 1), 'x ' + op + ' ' + sn(-kk || kk - 1)]).concat(['x ' + FLIP[op] + ' ' + sn(kk + 1)]), TQ, cx(-a) + ' ' + op + ' ' + sn(cc - bb) + ' → −' + b(a) + ' দিয়ে ভাগ করায় চিহ্ন উল্টে যায় → x ' + FLIP[op] + ' ' + sn(kk));
  }
  var CI = [];
  each(range(-6, 4), function (L) { each(range(L + 2, 10), function (U) { each([['<', '<'], ['≤', '<'], ['<', '≤'], ['≤', '≤']], function (o) { CI.push([L, U, o[0], o[1]]); }); }); });
  each(lim(CI, 30), function (c) {
    var n = 0, list = [];
    for (var x = c[0]; x <= c[1]; x++) if ((c[2] === '<' ? x > c[0] : x >= c[0]) && (c[3] === '<' ? x < c[1] : x <= c[1])) { n++; list.push(x); }
    T.num(sn(c[0]) + ' ' + c[2] + ' x ' + c[3] + ' ' + sn(c[1]) + ' হলে x-এর কয়টি পূর্ণসাংখ্যিক মান সম্ভব?', n, TQ, 'মানগুলো: ' + list.map(sn).join(', ') + ' (< হলে প্রান্ত বাদ, ≤ হলে প্রান্তসহ)', 'টি', [c[1] - c[0], c[1] - c[0] + 1, c[1] - c[0] - 1]);
  });
  var NL = [];
  each(range(2, 9), function (a) { each(range(1, 15), function (bq) { each(range(a + bq + 2, 80), function (c) { each(['<', '≤'], function (o) { var m = 0; for (var x = 1; x < 100; x++) if (o === '<' ? a * x + bq < c : a * x + bq <= c) m = x; if (m >= 2) NL.push([a, bq, c, o, m]); }); }); }); });
  each(lim(NL, 30), function (c) { T.num('x স্বাভাবিক সংখ্যা এবং ' + b(c[0]) + 'x + ' + b(c[1]) + ' ' + c[3] + ' ' + b(c[2]) + ' হলে x-এর বৃহত্তম মান কত?', c[4], TQ, b(c[0]) + 'x ' + c[3] + ' ' + b(c[2] - c[1]) + ' → x ' + c[3] + ' ' + b(rd((c[2] - c[1]) / c[0])) + '; বৃহত্তম স্বাভাবিক মান ' + b(c[4]), '', [c[4] + 1, c[4] - 1]); });
  var TR = [];
  each(range(3, 20), function (p) { each(range(p + 1, 22), function (q) { TR.push([p, q]); }); });
  each(lim(TR, 30), function (c) {
    var lo = c[1] - c[0], hi = c[1] + c[0], v = T.int(lo + 1, hi - 1);
    T.q('একটি ত্রিভুজের দুই বাহু ' + b(c[0]) + ' সেমি ও ' + b(c[1]) + ' সেমি। তৃতীয় বাহুর দৈর্ঘ্য নিচের কোনটি হতে পারে?', b(v) + ' সেমি', T.shuffle([b(hi) + ' সেমি', b(lo) + ' সেমি', b(hi + T.int(1, 6)) + ' সেমি']), TQ, 'তৃতীয় বাহু দুই বাহুর অন্তর (' + b(lo) + ') ও যোগফলের (' + b(hi) + ') মাঝে থাকতে হবে, সমান হলেও চলবে না');
  });
  each(lim(TR, 15), function (c) {
    var lo = c[1] - c[0], hi = c[1] + c[0];
    T.q('একটি ত্রিভুজের দুই বাহু ' + b(c[0]) + ' সেমি ও ' + b(c[1]) + ' সেমি এবং তৃতীয় বাহু x সেমি হলে x-এর সীমা কোনটি?', b(lo) + ' < x < ' + b(hi), [b(lo) + ' ≤ x ≤ ' + b(hi), '০ < x < ' + b(hi), b(c[0]) + ' < x < ' + b(c[1]), b(lo) + ' < x < ' + b(c[1])], TQ, '|a − b| < x < a + b');
  });
  each(lim(range(2, 12), 8), function (a) { T.q('|x| < ' + b(a) + ' হলে—', '−' + b(a) + ' < x < ' + b(a), ['x < ' + b(a), 'x < −' + b(a) + ' অথবা x > ' + b(a), '০ < x < ' + b(a)], TQ, '|x| < a ⇔ −a < x < a'); });
  each(lim(range(2, 12), 8), function (a) { T.q('|x| > ' + b(a) + ' হলে—', 'x < −' + b(a) + ' অথবা x > ' + b(a), ['−' + b(a) + ' < x < ' + b(a), 'x > ' + b(a), 'x > −' + b(a)], TQ, '|x| > a ⇔ x < −a অথবা x > a'); });
  var AB = [];
  each(range(1, 9), function (c) { each(range(1, 6), function (a) { AB.push([c, a]); }); });
  each(lim(AB, 12), function (c) { T.q('|x − ' + b(c[0]) + '| < ' + b(c[1]) + ' হলে—', sn(c[0] - c[1]) + ' < x < ' + sn(c[0] + c[1]), [sn(-c[1]) + ' < x < ' + sn(c[1]), sn(c[1] - c[0]) + ' < x < ' + sn(c[1] + c[0] + 1), 'x < ' + sn(c[0] + c[1])], TQ, '−' + b(c[1]) + ' < x − ' + b(c[0]) + ' < ' + b(c[1]) + '; সবখানে ' + b(c[0]) + ' যোগ'); });

  /* ================= ত্রিকোণমিতি ================= */
  var TT = 'ত্রিকোণমিতি', ANG = ['০°', '৩০°', '৪৫°', '৬০°', '৯০°'], UND = 'অসংজ্ঞায়িত';
  var TV = {
    sin: ['০', '১/২', '১/√২', '√৩/২', '১'], cos: ['১', '√৩/২', '১/√২', '১/২', '০'], tan: ['০', '১/√৩', '১', '√৩', UND],
    cosec: [UND, '২', '√২', '২/√৩', '১'], sec: ['১', '২/√৩', '√২', '২', UND], cot: [UND, '√৩', '১', '১/√৩', '০']
  };
  var VPOOL = ['০', '১', '১/২', '১/√২', '√৩/২', '√৩', '১/√৩', '২', '√২', '২/√৩'];
  Object.keys(TV).forEach(function (f) {
    TV[f].forEach(function (v, i) {
      T.q(f + ' ' + ANG[i] + ' = ?', v, T.shuffle(VPOOL.concat(v === UND ? [] : [UND])), TT, f + '-এর মান: ' + ANG.map(function (a, k) { return a + ' → ' + TV[f][k]; }).join(', '));
      if (v !== UND && TV[f].indexOf(v) === i) T.q(f + ' θ = ' + v + ' হলে θ = ? (০° ≤ θ ≤ ৯০°)', ANG[i], ANG, TT, f + ' ' + ANG[i] + ' = ' + v);
    });
  });
  T.table(
    'sin²৩০° + cos²৩০° = ?|১\n' +
    'sin ৩০° + cos ৬০° = ?|১\n' +
    'sin ৬০° cos ৩০° + cos ৬০° sin ৩০° = ?|১\n' +
    'tan ৪৫° + cot ৪৫° = ?|২\n' +
    'sin ৩০° × cos ৬০° = ?|১/৪\n' +
    'tan ৩০° × tan ৬০° = ?|১\n' +
    'sin²৪৫° = ?|১/২\n' +
    '২ sin ৩০° cos ৩০° = ?|√৩/২\n' +
    'cos²৬০° − sin²৬০° = ?|−১/২\n' +
    'cos ০° + sin ৯০° = ?|২\n' +
    'tan²৬০° = ?|৩\n' +
    '৪ sin²৬০° = ?|৩\n' +
    'sin ৪৫° × cos ৪৫° = ?|১/২\n' +
    '১ − cos²৩০° = ?|১/৪\n' +
    'cosec²৪৫° = ?|২\n' +
    'sin ০° + cos ০° = ?|১\n' +
    'sec²৪৫° − tan²৪৫° = ?|১\n' +
    'sin ৬০° × cos ৬০° = ?|√৩/৪\n' +
    'tan ৪৫° × sin ৯০° = ?|১\n' +
    '২ cos²৪৫° = ?|১\n' +
    'sin²৬০° + cos²৩০° = ?|৩/২'
  ).forEach(function (r) { T.q(r[0], r[1], T.shuffle(['০', '১', '২', '৩', '১/২', '১/৪', '৩/৪', '√৩/২', '−১/২', '√৩', '৩/২', '√৩/৪'].filter(function (x) { return x !== r[1]; })), TT, 'মানের ছক থেকে বসিয়ে হিসাব'); });
  T.table(
    'sin²θ + cos²θ = ?|১|০|২|tan²θ\n' +
    'sec²θ − tan²θ = ?|১|০|−১|২\n' +
    'cosec²θ − cot²θ = ?|১|০|−১|sec²θ\n' +
    'tan θ = ?|sin θ ÷ cos θ|cos θ ÷ sin θ|sin θ × cos θ|১ ÷ sin θ\n' +
    'sin (৯০° − θ) = ?|cos θ|sin θ|tan θ|−cos θ\n' +
    'cos (৯০° − θ) = ?|sin θ|cos θ|cot θ|−sin θ\n' +
    'tan (৯০° − θ) = ?|cot θ|tan θ|sec θ|−tan θ\n' +
    'π রেডিয়ান = কত ডিগ্রি?|১৮০°|৩৬০°|৯০°|৫৭.৩°\n' +
    '১° = কত মিনিট?|৬০′|১০০′|৩৬০′|৩০′\n' +
    'ভূমি থেকে ওপরের কোনো বস্তুর দিকে তাকালে চোখের রেখা অনুভূমিকের সঙ্গে যে কোণ তৈরি করে তাকে কী বলে?|উন্নতি কোণ|অবনতি কোণ|সম্পূরক কোণ|প্রবৃদ্ধ কোণ\n' +
    'উঁচু স্থান থেকে নিচের কোনো বস্তুর দিকে তাকালে যে কোণ তৈরি হয় তাকে কী বলে?|অবনতি কোণ|উন্নতি কোণ|পূরক কোণ|সরল কোণ\n' +
    'সূর্যের উন্নতি কোণ কত হলে কোনো খুঁটির ছায়ার দৈর্ঘ্য খুঁটির উচ্চতার সমান হয়?|৪৫°|৩০°|৬০°|৯০°\n' +
    'সূর্যের উন্নতি কোণ বাড়লে খুঁটির ছায়ার দৈর্ঘ্যের কী হয়?|কমে|বাড়ে|অপরিবর্তিত থাকে|দ্বিগুণ হয়\n' +
    'cosec θ কোনটির বিপরীত (উল্টো) অনুপাত?|sin θ|cos θ|tan θ|cot θ\n' +
    'sec θ কোনটির বিপরীত (উল্টো) অনুপাত?|cos θ|sin θ|tan θ|cot θ'
  ).forEach(function (r) { T.q(r[0], r[1], [r[2], r[3], r[4]], TT, 'ত্রিকোণমিতির মৌলিক সম্পর্ক'); });
  [['৩০°', 'π/৬'], ['৪৫°', 'π/৪'], ['৬০°', 'π/৩'], ['৯০°', 'π/২'], ['১২০°', '২π/৩'], ['১৩৫°', '৩π/৪'], ['১৫০°', '৫π/৬'], ['১৮০°', 'π'], ['২৭০°', '৩π/২'], ['৩৬০°', '২π']].forEach(function (r, i, all) {
    var others = all.filter(function (x) { return x !== r; });
    T.q(r[0] + ' = কত রেডিয়ান?', r[1], T.shuffle(others.map(function (x) { return x[1]; })), TT, '১৮০° = π রেডিয়ান; ' + r[0] + ' = ' + r[1]);
    T.q(r[1] + ' রেডিয়ান = কত ডিগ্রি?', r[0], T.shuffle(others.map(function (x) { return x[0]; })), TT, 'π রেডিয়ান = ১৮০°');
  });
  var TRP = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41], [12, 35, 37]];
  each(TRP, function (t) {
    var A = t[0], B = t[1], H = t[2], R = { sin: [A, H], cos: [B, H], tan: [A, B], cosec: [H, A], sec: [H, B], cot: [B, A] };
    var pool = Object.keys(R).map(function (f) { return fr(R[f][0], R[f][1]); });
    each(lim([['sin', 'cos'], ['sin', 'tan'], ['cos', 'sin'], ['tan', 'sin'], ['tan', 'cos'], ['cos', 'tan'], ['sin', 'sec'], ['tan', 'cosec']], 5), function (p) {
      var ans = fr(R[p[1]][0], R[p[1]][1]);
      T.q('θ একটি সূক্ষ্মকোণ এবং ' + p[0] + ' θ = ' + fr(R[p[0]][0], R[p[0]][1]) + ' হলে ' + p[1] + ' θ = ?', ans, T.shuffle(pool), TT, 'বাহু তিনটি ' + b(A) + ', ' + b(B) + ', ' + b(H) + ' (অতিভুজ ' + b(H) + ') → ' + p[1] + ' θ = ' + ans);
    });
  });
  function hq(q, k, r, unit, e) {
    var ans = sur(k, r) + unit;
    var w = [[k, r === 3 ? 1 : 3], [k * 2, r], [k, r === 2 ? 1 : 2], [Math.max(1, Math.round(k / 2)), r], [k * 3, 1]].map(function (x) { return sur(x[0], x[1]) + unit; });
    T.q(q, ans, w, TT, e);
  }
  var HD = range(1, 20).map(function (x) { return x * 6; });
  each(lim(HD, 8), function (d) { hq('একটি মিনারের পাদদেশ থেকে ' + b(d) + ' মিটার দূরের একটি বিন্দু থেকে মিনারের চূড়ার উন্নতি কোণ ৬০°। মিনারের উচ্চতা কত?', d, 3, ' মিটার', 'উচ্চতা = দূরত্ব × tan ৬০° = ' + b(d) + '√৩'); });
  each(lim(HD, 8), function (d) { hq('একটি গাছের গোড়া থেকে ' + b(d) + ' মিটার দূরে দাঁড়িয়ে গাছের চূড়ার উন্নতি কোণ ৩০° পাওয়া গেল। গাছের উচ্চতা কত?', d / 3, 3, ' মিটার', 'উচ্চতা = ' + b(d) + ' × tan ৩০° = ' + b(d) + '/√৩ = ' + b(d / 3) + '√৩'); });
  each(lim(HD, 6), function (d) { hq('একটি দালানের পাদদেশ থেকে ' + b(d) + ' মিটার দূরে দালানের ছাদের উন্নতি কোণ ৪৫°। দালানের উচ্চতা কত?', d, 1, ' মিটার', 'tan ৪৫° = ১, তাই উচ্চতা = দূরত্ব'); });
  each(lim(HD, 8), function (h) { hq(b(h) + ' মিটার উঁচু একটি খুঁটির ছায়ার দৈর্ঘ্য কত, যখন সূর্যের উন্নতি কোণ ৩০°?', h, 3, ' মিটার', 'ছায়া = উচ্চতা ÷ tan ৩০° = ' + b(h) + '√৩'); });
  each(lim(HD, 8), function (h) { hq(b(h) + ' মিটার উঁচু একটি খুঁটির ছায়ার দৈর্ঘ্য কত, যখন সূর্যের উন্নতি কোণ ৬০°?', h / 3, 3, ' মিটার', 'ছায়া = ' + b(h) + ' ÷ √৩ = ' + b(h / 3) + '√৩'); });
  each(lim(HD, 8), function (L) { hq(b(L) + ' মিটার লম্বা একটি মই ভূমির সঙ্গে ৩০° কোণ করে একটি দেয়ালের চূড়া স্পর্শ করেছে। দেয়ালের উচ্চতা কত?', L / 2, 1, ' মিটার', 'উচ্চতা = মই × sin ৩০° = ' + b(L) + ' ÷ ২'); });
  each(lim(HD, 8), function (L) { hq(b(L) + ' মিটার লম্বা একটি মই ভূমির সঙ্গে ৬০° কোণ করে দেয়ালে ঠেকানো। দেয়াল থেকে মইয়ের গোড়ার দূরত্ব কত?', L / 2, 1, ' মিটার', 'দূরত্ব = মই × cos ৬০° = ' + b(L) + ' ÷ ২'); });
  each(lim(HD, 8), function (L) { hq(b(L) + ' মিটার লম্বা একটি মই ভূমির সঙ্গে ৬০° কোণ করে একটি দেয়ালের চূড়া স্পর্শ করেছে। দেয়ালের উচ্চতা কত?', L / 2, 3, ' মিটার', 'উচ্চতা = মই × sin ৬০° = ' + b(L) + ' × √৩/২'); });
  each(lim(HD, 8), function (h) { hq('একটি ঘুড়ি ভূমি থেকে ' + b(h) + ' মিটার উঁচুতে উড়ছে; ঘুড়ির সুতা ভূমির সঙ্গে ৩০° কোণ তৈরি করেছে। সুতার দৈর্ঘ্য কত? (সুতা টানটান)', h * 2, 1, ' মিটার', 'sin ৩০° = উচ্চতা ÷ সুতা → সুতা = ' + b(h) + ' × ২'); });
  each(lim(HD, 6), function (h) { hq('একটি ঘুড়ি ভূমি থেকে ' + b(h) + ' মিটার উঁচুতে উড়ছে; ঘুড়ির সুতা ভূমির সঙ্গে ৬০° কোণ তৈরি করেছে। সুতার দৈর্ঘ্য কত? (সুতা টানটান)', h * 2 / 3, 3, ' মিটার', 'সুতা = ' + b(h) + ' ÷ sin ৬০° = ' + b(h * 2) + '/√৩ = ' + b(h * 2 / 3) + '√৩'); });

  /* ================= পরিমিতি: ত্রিভুজ ও চতুর্ভুজ ================= */
  var T2 = 'পরিমিতি: ত্রিভুজ ও চতুর্ভুজ', SQ = ' বর্গসেমি', SM = ' বর্গমিটার';
  var TB2 = [];
  each(range(4, 30), function (bs) { each(range(3, 24), function (h) { if ((bs * h) % 2 === 0) TB2.push([bs, h]); }); });
  each(lim(TB2, 35), function (c) { T.num('একটি ত্রিভুজের ভূমি ' + b(c[0]) + ' সেমি ও উচ্চতা ' + b(c[1]) + ' সেমি হলে ক্ষেত্রফল কত?', c[0] * c[1] / 2, T2, '½ × ভূমি × উচ্চতা', SQ, [c[0] * c[1]]); });
  each(lim(TB2, 15), function (c) { T.num('একটি ত্রিভুজের ক্ষেত্রফল ' + b(c[0] * c[1] / 2) + ' বর্গসেমি ও ভূমি ' + b(c[0]) + ' সেমি হলে উচ্চতা কত?', c[1], T2, 'উচ্চতা = ২ × ক্ষেত্রফল ÷ ভূমি', ' সেমি', [c[1] / 2, c[1] * 2]); });
  var HER = [];
  for (var x1 = 3; x1 <= 30; x1++) for (var x2 = x1; x2 <= 30; x2++) for (var x3 = x2; x3 < x1 + x2 && x3 <= 30; x3++) {
    var p16 = (x1 + x2 + x3) * (-x1 + x2 + x3) * (x1 - x2 + x3) * (x1 + x2 - x3), ar = Math.sqrt(p16) / 4;
    if (ar === Math.round(ar) && ar > 0 && x1 * x1 + x2 * x2 !== x3 * x3) HER.push([x1, x2, x3, ar]);
  }
  each(lim(HER, 30).concat([[13, 14, 15, 84]]), function (c) {
    var s = (c[0] + c[1] + c[2]) / 2;
    T.num('একটি ত্রিভুজের তিন বাহু ' + b(c[0]) + ', ' + b(c[1]) + ' ও ' + b(c[2]) + ' সেমি হলে ক্ষেত্রফল কত?', c[3], T2, 'হেরনের সূত্র: s = ' + b(s) + '; √(' + b(s) + ' × ' + b(s - c[0]) + ' × ' + b(s - c[1]) + ' × ' + b(s - c[2]) + ') = ' + b(c[3]), SQ, [s * 2, c[0] * c[1] / 2]);
  });
  each(TRP.concat([[6, 8, 10], [9, 12, 15], [10, 24, 26], [15, 20, 25], [12, 16, 20]]), function (t) { T.num('একটি ত্রিভুজের তিন বাহু ' + b(t[0]) + ', ' + b(t[1]) + ' ও ' + b(t[2]) + ' সেমি। ত্রিভুজটির ক্ষেত্রফল কত?', t[0] * t[1] / 2, T2, b(t[0]) + '² + ' + b(t[1]) + '² = ' + b(t[2]) + '², তাই সমকোণী: ½ × ' + b(t[0]) + ' × ' + b(t[1]), SQ, [t[0] * t[1], t[1] * t[2] / 2]); });
  each(range(1, 15).map(function (x) { return x * 2; }), function (a) {
    T.q('একটি সমবাহু ত্রিভুজের প্রতিটি বাহু ' + b(a) + ' সেমি হলে ক্ষেত্রফল কত?', sur(a * a / 4, 3) + SQ, [sur(a * a / 2, 3) + SQ, b(a * a / 4) + SQ, sur(a * a, 3) + SQ, sur(a * a / 4, 2) + SQ], T2, '(√৩/৪) × ' + b(a) + '² = ' + sur(a * a / 4, 3));
    T.q('একটি সমবাহু ত্রিভুজের প্রতিটি বাহু ' + b(a) + ' সেমি হলে উচ্চতা কত?', sur(a / 2, 3) + ' সেমি', [sur(a, 3) + ' সেমি', b(a / 2) + ' সেমি', sur(a / 2, 2) + ' সেমি', b(a) + ' সেমি'], T2, '(√৩/২) × ' + b(a));
  });
  var RC = [];
  each(range(5, 40), function (l) { each(range(3, l - 1), function (w) { RC.push([l, w]); }); });
  each(lim(RC, 20), function (c) { T.num('একটি আয়তক্ষেত্রের দৈর্ঘ্য ' + b(c[0]) + ' মিটার ও পরিসীমা ' + b(2 * (c[0] + c[1])) + ' মিটার হলে প্রস্থ কত?', c[1], T2, 'প্রস্থ = পরিসীমা ÷ ২ − দৈর্ঘ্য = ' + b(c[0] + c[1]) + ' − ' + b(c[0]), ' মিটার', [2 * (c[0] + c[1]) - c[0], c[0] + c[1]]); });
  each(lim(RC, 20), function (c) { T.num('একটি আয়তক্ষেত্রের ক্ষেত্রফল ' + b(c[0] * c[1]) + ' বর্গমিটার ও দৈর্ঘ্য ' + b(c[0]) + ' মিটার হলে পরিসীমা কত?', 2 * (c[0] + c[1]), T2, 'প্রস্থ = ' + b(c[0] * c[1]) + ' ÷ ' + b(c[0]) + ' = ' + b(c[1]) + '; পরিসীমা = ২(' + b(c[0]) + ' + ' + b(c[1]) + ')', ' মিটার', [c[0] + c[1], c[1]]); });
  each(lim(RC, 15), function (c) { var r = T.int(2, 9) * 5; T.num(b(c[0]) + ' মিটার দৈর্ঘ্য ও ' + b(c[1]) + ' মিটার প্রস্থের একটি জমির চারদিকে প্রতি মিটার ' + b(r) + ' টাকা দরে বেড়া দিতে কত খরচ হবে?', 2 * (c[0] + c[1]) * r, T2, 'পরিসীমা ' + b(2 * (c[0] + c[1])) + ' মিটার × ' + b(r), ' টাকা', [c[0] * c[1] * r, (c[0] + c[1]) * r]); });
  each(range(1, 15).map(function (x) { return x * 2; }), function (d) { T.num('একটি বর্গক্ষেত্রের কর্ণের দৈর্ঘ্য ' + b(d) + ' সেমি হলে ক্ষেত্রফল কত?', d * d / 2, T2, 'কর্ণ² ÷ ২', SQ, [d * d, d * d / 4]); });
  each(lim(range(3, 30), 15), function (a) { T.num('একটি বর্গক্ষেত্রের ক্ষেত্রফল ' + b(a * a) + ' বর্গমিটার হলে পরিসীমা কত?', 4 * a, T2, 'বাহু = √' + b(a * a) + ' = ' + b(a) + '; পরিসীমা ৪ × ' + b(a), ' মিটার', [a, 2 * a]); });
  each(lim(range(3, 30), 12), function (a) { T.num('একটি বর্গক্ষেত্রের পরিসীমা ' + b(4 * a) + ' মিটার হলে ক্ষেত্রফল কত?', a * a, T2, 'বাহু ' + b(a) + '; ক্ষেত্রফল ' + b(a) + '²', SM, [4 * a * a, 16 * a * a]); });
  var RH = [];
  each(range(2, 15), function (p) { each(range(2, 15), function (q) { if (p !== q) RH.push([2 * p, 2 * q]); }); });
  each(lim(RH, 20), function (c) { T.num('একটি রম্বসের কর্ণ দুটি ' + b(c[0]) + ' সেমি ও ' + b(c[1]) + ' সেমি হলে ক্ষেত্রফল কত?', c[0] * c[1] / 2, T2, '½ × d₁ × d₂', SQ, [c[0] * c[1]]); });
  each([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [9, 12, 15], [12, 16, 20], [7, 24, 25]], function (t) { T.num('একটি রম্বসের কর্ণ দুটি ' + b(2 * t[0]) + ' সেমি ও ' + b(2 * t[1]) + ' সেমি হলে প্রতিটি বাহুর দৈর্ঘ্য কত?', t[2], T2, 'কর্ণ দুটি পরস্পরকে সমকোণে সমদ্বিখণ্ডিত করে: √(' + b(t[0]) + '² + ' + b(t[1]) + '²)', ' সেমি', [t[0] + t[1], 2 * t[2]]); });
  var TZ = [];
  each(range(4, 30), function (p) { each(range(p + 2, 40, 2), function (q) { each(range(3, 15), function (h) { if (((p + q) * h) % 2 === 0) TZ.push([p, q, h]); }); }); });
  each(lim(TZ, 25), function (c) { T.num('একটি ট্রাপিজিয়ামের সমান্তরাল বাহু দুটি ' + b(c[0]) + ' সেমি ও ' + b(c[1]) + ' সেমি এবং তাদের মধ্যবর্তী দূরত্ব ' + b(c[2]) + ' সেমি। ক্ষেত্রফল কত?', (c[0] + c[1]) * c[2] / 2, T2, '½ × (' + b(c[0]) + ' + ' + b(c[1]) + ') × ' + b(c[2]), SQ, [(c[0] + c[1]) * c[2]]); });
  each(lim(TB2, 15), function (c) { T.num('একটি সামান্তরিকের ভূমি ' + b(c[0]) + ' সেমি ও উচ্চতা ' + b(c[1]) + ' সেমি হলে ক্ষেত্রফল কত?', c[0] * c[1], T2, 'ভূমি × উচ্চতা', SQ, [c[0] * c[1] / 2, 2 * (c[0] + c[1])]); });
  var PT = [];
  each(range(20, 80, 5), function (l) { each(range(10, l - 5, 5), function (w) { each([1, 2, 3, 4, 5], function (p) { PT.push([l, w, p]); }); }); });
  each(lim(PT, 20), function (c) { var o = (c[0] + 2 * c[2]) * (c[1] + 2 * c[2]) - c[0] * c[1], ins = c[0] * c[1] - (c[0] - 2 * c[2]) * (c[1] - 2 * c[2]); T.num(b(c[0]) + ' মিটার দৈর্ঘ্য ও ' + b(c[1]) + ' মিটার প্রস্থের একটি বাগানের বাইরে চারদিকে ' + b(c[2]) + ' মিটার চওড়া একটি রাস্তা আছে। রাস্তার ক্ষেত্রফল কত?', o, T2, '(' + b(c[0] + 2 * c[2]) + ' × ' + b(c[1] + 2 * c[2]) + ') − (' + b(c[0]) + ' × ' + b(c[1]) + ')', SM, [ins, 2 * c[2] * (c[0] + c[1])]); });
  each(lim(PT, 20), function (c) { var o = (c[0] + 2 * c[2]) * (c[1] + 2 * c[2]) - c[0] * c[1], ins = c[0] * c[1] - (c[0] - 2 * c[2]) * (c[1] - 2 * c[2]); T.num(b(c[0]) + ' মিটার দৈর্ঘ্য ও ' + b(c[1]) + ' মিটার প্রস্থের একটি মাঠের ভেতরে চারদিকে ' + b(c[2]) + ' মিটার চওড়া একটি রাস্তা আছে। রাস্তার ক্ষেত্রফল কত?', ins, T2, '(' + b(c[0]) + ' × ' + b(c[1]) + ') − (' + b(c[0] - 2 * c[2]) + ' × ' + b(c[1] - 2 * c[2]) + ')', SM, [o, 2 * c[2] * (c[0] + c[1])]); });
  each(lim(PT, 12), function (c) { var v = c[2] * (c[0] + c[1]) - c[2] * c[2]; T.num(b(c[0]) + ' মিটার × ' + b(c[1]) + ' মিটার একটি মাঠের ঠিক মাঝ দিয়ে দৈর্ঘ্য ও প্রস্থ বরাবর ' + b(c[2]) + ' মিটার চওড়া দুটি রাস্তা আড়াআড়ি চলে গেছে। রাস্তা দুটির মোট ক্ষেত্রফল কত?', v, T2, 'w(l + b) − w² (মাঝের বর্গ একবারই গোনা হয়)', SM, [c[2] * (c[0] + c[1])]); });
  var FL = [];
  each(range(3, 12), function (l) { each(range(3, l), function (w) { each([50, 80, 100, 120, 150, 200, 250, 300, 400], function (r) { FL.push([l, w, r]); }); }); });
  each(lim(FL, 20), function (c) { T.num(b(c[0]) + ' মিটার দৈর্ঘ্য ও ' + b(c[1]) + ' মিটার প্রস্থের একটি ঘরের মেঝে প্রতি বর্গমিটার ' + b(c[2]) + ' টাকা দরে পাকা করতে কত খরচ হবে?', c[0] * c[1] * c[2], T2, 'ক্ষেত্রফল ' + b(c[0] * c[1]) + ' বর্গমিটার × ' + b(c[2]), ' টাকা', [2 * (c[0] + c[1]) * c[2]]); });
  var TL = [];
  each(range(3, 12), function (l) { each(range(3, l), function (w) { each([20, 25, 40, 50], function (s) { if ((l * 100) % s === 0 && (w * 100) % s === 0) TL.push([l, w, s]); }); }); });
  each(lim(TL, 15), function (c) { var n = (c[0] * 100 / c[2]) * (c[1] * 100 / c[2]); T.num(b(c[0]) + ' মিটার × ' + b(c[1]) + ' মিটার মেঝেতে ' + b(c[2]) + ' সেমি বাহুর বর্গাকার টাইলস বসাতে কয়টি টাইলস লাগবে?', n, T2, '(' + b(c[0] * 100) + ' ÷ ' + b(c[2]) + ') × (' + b(c[1] * 100) + ' ÷ ' + b(c[2]) + ')', 'টি', [n / 2, c[0] * c[1] * 100 / c[2]]); });
  each([10, 20, 25, 30, 40, 50], function (x) { T.num('একটি আয়তক্ষেত্রের দৈর্ঘ্য ' + b(x) + '% বাড়ানো ও প্রস্থ ' + b(x) + '% কমানো হলো। ক্ষেত্রফল শতকরা কত কমবে?', x * x / 100, T2, '(১ + x/১০০)(১ − x/১০০) = ১ − x²/১০০০০ → x²/১০০ %', '%', [0, x / 10]); });
  each([2, 3, 4, 5], function (k) { T.num('একটি বর্গক্ষেত্রের প্রতিটি বাহু ' + b(k) + ' গুণ করা হলে ক্ষেত্রফল কত গুণ হবে?', k * k, T2, 'বাহু k গুণ → ক্ষেত্রফল k² গুণ', ' গুণ', [k, 2 * k]); });

  /* ================= পরিমিতি: বৃত্ত ================= */
  var T3 = 'পরিমিতি: বৃত্ত', PI = 22 / 7;
  each(range(1, 15), function (k) { T.num('একটি বৃত্তের পরিধি ' + b(44 * k) + ' সেমি হলে ব্যাসার্ধ কত? (π = ২২/৭)', 7 * k, T3, 'r = পরিধি ÷ ২π = ' + b(44 * k) + ' × ৭ ÷ ৪৪', ' সেমি', [14 * k]); });
  each(range(1, 12), function (k) { T.num('একটি বৃত্তের ক্ষেত্রফল ' + b(154 * k * k) + ' বর্গসেমি হলে ব্যাসার্ধ কত? (π = ২২/৭)', 7 * k, T3, 'r² = ক্ষেত্রফল ÷ π = ' + b(49 * k * k), ' সেমি', [14 * k, 49 * k * k]); });
  each(range(1, 10), function (k) {
    var d = 14 * k;
    T.num('একটি বৃত্তের ব্যাস ' + b(d) + ' সেমি হলে পরিধি কত? (π = ২২/৭)', 44 * k, T3, 'πd = ২২/৭ × ' + b(d), ' সেমি', [88 * k, 154 * k * k]);
    T.num('একটি বৃত্তের ব্যাস ' + b(d) + ' সেমি হলে ক্ষেত্রফল কত? (π = ২২/৭)', 154 * k * k, T3, 'r = ' + b(7 * k) + '; πr²', SQ, [616 * k * k, 44 * k]);
    T.num(b(7 * k) + ' সেমি ব্যাসার্ধের একটি অর্ধবৃত্তের পরিসীমা কত? (π = ২২/৭)', 36 * k, T3, 'πr + ২r = ' + b(22 * k) + ' + ' + b(14 * k), ' সেমি', [22 * k, 44 * k]);
    T.num(b(7 * k) + ' সেমি ব্যাসার্ধের একটি অর্ধবৃত্তের ক্ষেত্রফল কত? (π = ২২/৭)', 77 * k * k, T3, 'πr²/২', SQ, [154 * k * k]);
  });
  var SC = [];
  each(range(1, 6), function (k) { each([30, 45, 60, 90, 120, 180, 270], function (th) { SC.push([7 * k, th]); }); });
  each(lim(SC, 22), function (c) { T.num(b(c[0]) + ' সেমি ব্যাসার্ধের বৃত্তে ' + b(c[1]) + '° কেন্দ্রস্থ কোণের বৃত্তকলার ক্ষেত্রফল কত? (π = ২২/৭)', rd(c[1] / 360 * PI * c[0] * c[0]), T3, '(θ/৩৬০) × πr² = (' + b(c[1]) + '/৩৬০) × ' + b(rd(PI * c[0] * c[0])), SQ, [rd(c[1] / 360 * 2 * PI * c[0])]); });
  each(lim(SC, 22), function (c) { T.num(b(c[0]) + ' সেমি ব্যাসার্ধের বৃত্তে ' + b(c[1]) + '° কেন্দ্রস্থ কোণের বৃত্তচাপের দৈর্ঘ্য কত? (π = ২২/৭)', rd(c[1] / 360 * 2 * PI * c[0]), T3, '(θ/৩৬০) × ২πr = (' + b(c[1]) + '/৩৬০) × ' + b(rd(2 * PI * c[0])), ' সেমি', [rd(c[1] / 360 * PI * c[0] * c[0])]); });
  var RG = [];
  each(range(2, 8), function (k1) { each(range(1, k1 - 1), function (k2) { RG.push([7 * k1, 7 * k2]); }); });
  each(lim(RG, 15), function (c) { var v = 22 / 7 * (c[0] * c[0] - c[1] * c[1]); T.num('দুটি সমকেন্দ্রিক বৃত্তের ব্যাসার্ধ ' + b(c[0]) + ' সেমি ও ' + b(c[1]) + ' সেমি। বৃত্ত দুটির মধ্যবর্তী বলয়ের ক্ষেত্রফল কত? (π = ২২/৭)', rd(v), T3, 'π(R² − r²) = ২২/৭ × (' + b(c[0] * c[0]) + ' − ' + b(c[1] * c[1]) + ')', SQ, [rd(22 / 7 * pw(c[0] - c[1], 2))]); });
  var WH = [];
  each(range(1, 6), function (k) { each(range(100, 2000, 50), function (rev) { var Dm = rev * 44 * k / 100; if (Dm === Math.round(Dm)) WH.push([7 * k, Dm, rev]); }); });
  each(lim(WH, 22), function (c) { T.num('একটি চাকার ব্যাসার্ধ ' + b(c[0]) + ' সেমি। ' + b(c[1]) + ' মিটার পথ যেতে চাকাটি কতবার ঘুরবে? (π = ২২/৭)', c[2], T3, 'পরিধি = ' + b(44 * c[0] / 7) + ' সেমি; ' + b(c[1] * 100) + ' ÷ ' + b(44 * c[0] / 7), ' বার', [c[2] * 2, c[2] / 2]); });
  each(lim(WH, 10), function (c) { T.num(b(c[0]) + ' সেমি ব্যাসার্ধের একটি চাকা ' + b(c[2]) + ' বার ঘুরলে কত মিটার পথ অতিক্রম করবে? (π = ২২/৭)', c[1], T3, 'পথ = ঘূর্ণন × পরিধি = ' + b(c[2]) + ' × ' + b(44 * c[0] / 7) + ' সেমি', ' মিটার', [c[1] / 2, c[1] * 2]); });
  each(range(1, 8), function (k) { T.num(b(14 * k) + ' সেমি বাহুর একটি বর্গের ভেতরে আঁকা সবচেয়ে বড় বৃত্তের ক্ষেত্রফল কত? (π = ২২/৭)', 154 * k * k, T3, 'ব্যাস = বাহু = ' + b(14 * k) + ', r = ' + b(7 * k), SQ, [616 * k * k, 196 * k * k]); });
  each(range(2, 12), function (r) { T.num(b(r) + ' সেমি ব্যাসার্ধের বৃত্তে অন্তর্লিখিত বর্গের ক্ষেত্রফল কত?', 2 * r * r, T3, 'বর্গের কর্ণ = ব্যাস = ' + b(2 * r) + '; ক্ষেত্রফল = কর্ণ²/২ = ২r²', SQ, [4 * r * r, r * r]); });
  [[10, 21], [20, 44], [25, 56.25], [50, 125], [100, 300]].forEach(function (x) { T.num('একটি বৃত্তের ব্যাসার্ধ ' + b(x[0]) + '% বাড়ালে ক্ষেত্রফল শতকরা কত বাড়বে?', x[1], T3, '(১ + ' + b(x[0]) + '/১০০)² − ১', '%', [x[0] * 2, x[0]]); });
  [[10, 19], [20, 36], [50, 75], [30, 51]].forEach(function (x) { T.num('একটি বৃত্তের ব্যাসার্ধ ' + b(x[0]) + '% কমালে ক্ষেত্রফল শতকরা কত কমবে?', x[1], T3, '১ − (১ − ' + b(x[0]) + '/১০০)²', '%', [x[0] * 2, x[0]]); });
  each([[1, 2], [2, 3], [3, 4], [1, 3], [3, 5], [2, 5], [4, 5]], function (r) {
    T.q('দুটি বৃত্তের ব্যাসার্ধের অনুপাত ' + b(r[0]) + ' : ' + b(r[1]) + ' হলে ক্ষেত্রফলের অনুপাত কত?', b(r[0] * r[0]) + ' : ' + b(r[1] * r[1]), [b(r[0]) + ' : ' + b(r[1]), b(2 * r[0]) + ' : ' + b(2 * r[1] + 1), b(r[0] * r[0] * r[0]) + ' : ' + b(r[1] * r[1] * r[1])], T3, 'ক্ষেত্রফল r²-এর সমানুপাতিক');
    T.q('দুটি বৃত্তের ব্যাসার্ধের অনুপাত ' + b(r[0]) + ' : ' + b(r[1]) + ' হলে পরিধির অনুপাত কত?', b(r[0]) + ' : ' + b(r[1]), [b(r[0] * r[0]) + ' : ' + b(r[1] * r[1]), b(r[1]) + ' : ' + b(r[0]), b(2 * r[0]) + ' : ' + b(r[1])], T3, 'পরিধি r-এর সমানুপাতিক');
  });
  T.q('কোনো বৃত্তের ক্ষেত্রফল ও পরিধির সংখ্যামান সমান হলে ব্যাসার্ধ কত?', '২', ['১', '৪', 'π', '২π'], T3, 'πr² = ২πr → r = ২');
  T.q('বৃত্তের পরিধি ও ব্যাসের অনুপাতকে কী বলা হয়?', 'π', ['২π', 'ব্যাসার্ধ', 'জ্যা', 'π/২'].slice(0, 4), T3, 'পরিধি ÷ ব্যাস = π ≈ ৩.১৪১৬');
  var MH = [];
  each(range(1, 4), function (k) { each([5, 10, 15, 20, 30, 45, 60], function (t) { MH.push([7 * k, t]); }); });
  each(lim(MH, 14), function (c) { T.num('একটি ঘড়ির মিনিটের কাঁটার দৈর্ঘ্য ' + b(c[0]) + ' সেমি। ' + b(c[1]) + ' মিনিটে কাঁটার অগ্রভাগ কত সেমি পথ অতিক্রম করে? (π = ২২/৭)', rd(c[1] / 60 * 2 * PI * c[0]), T3, 'এক ঘণ্টায় পুরো পরিধি; ' + b(c[1]) + ' মিনিটে (' + b(c[1]) + '/৬০) × ২πr', ' সেমি', [rd(c[1] / 60 * PI * c[0] * c[0])]); });

  /* ================= পরিমিতি: ঘনবস্তু ================= */
  var T4 = 'পরিমিতি: ঘনবস্তু', CU = ' ঘনসেমি';
  each(range(2, 20), function (a) {
    T.num(b(a) + ' সেমি ধারবিশিষ্ট একটি ঘনকের আয়তন কত?', a * a * a, T4, 'a³', CU, [6 * a * a, a * a]);
    T.num(b(a) + ' সেমি ধারবিশিষ্ট একটি ঘনকের সমগ্রতলের ক্ষেত্রফল কত?', 6 * a * a, T4, '৬a²', SQ, [a * a * a, 4 * a * a]);
  });
  each(lim(range(2, 15), 10), function (a) { T.num('একটি ঘনকের আয়তন ' + b(a * a * a) + ' ঘনসেমি হলে প্রতিটি ধারের দৈর্ঘ্য কত?', a, T4, 'ঘনমূল ' + b(a * a * a) + ' = ' + b(a), ' সেমি', [a * a]); });
  each(lim(range(2, 15), 10), function (a) { T.num('একটি ঘনকের সমগ্রতলের ক্ষেত্রফল ' + b(6 * a * a) + ' বর্গসেমি হলে ধারের দৈর্ঘ্য কত?', a, T4, '৬a² = ' + b(6 * a * a) + ' → a² = ' + b(a * a), ' সেমি', [a * a]); });
  each(lim(range(2, 15), 8), function (a) { T.q(b(a) + ' সেমি ধারবিশিষ্ট ঘনকের কর্ণের দৈর্ঘ্য কত?', sur(a, 3) + ' সেমি', [sur(a, 2) + ' সেমি', b(3 * a) + ' সেমি', sur(2 * a, 3) + ' সেমি', b(a) + ' সেমি'], T4, 'ঘনকের কর্ণ a√৩ (বর্গের কর্ণ a√২)'); });
  var CB = [];
  each(range(2, 15), function (l) { each(range(2, 12), function (w) { each(range(2, 10), function (h) { if (l > w) CB.push([l, w, h]); }); }); });
  each(lim(CB, 25), function (c) { T.num(b(c[0]) + ' সেমি × ' + b(c[1]) + ' সেমি × ' + b(c[2]) + ' সেমি মাপের একটি আয়তাকার ঘনবস্তুর আয়তন কত?', c[0] * c[1] * c[2], T4, 'দৈর্ঘ্য × প্রস্থ × উচ্চতা', CU, [2 * (c[0] * c[1] + c[1] * c[2] + c[2] * c[0])]); });
  each(lim(CB, 20), function (c) { T.num(b(c[0]) + ' সেমি × ' + b(c[1]) + ' সেমি × ' + b(c[2]) + ' সেমি মাপের একটি আয়তাকার ঘনবস্তুর সমগ্রতলের ক্ষেত্রফল কত?', 2 * (c[0] * c[1] + c[1] * c[2] + c[2] * c[0]), T4, '২(lb + bh + hl)', SQ, [c[0] * c[1] * c[2], c[0] * c[1] + c[1] * c[2] + c[2] * c[0]]); });
  each(lim(CB, 12), function (c) { T.num(b(c[0]) + ' মিটার দৈর্ঘ্য, ' + b(c[1]) + ' মিটার প্রস্থ ও ' + b(c[2]) + ' মিটার উচ্চতার একটি ঘরের চার দেয়ালের ক্ষেত্রফল কত?', 2 * c[2] * (c[0] + c[1]), T4, 'চার দেয়াল = ২ × উচ্চতা × (দৈর্ঘ্য + প্রস্থ)', SM, [2 * (c[0] * c[1] + c[1] * c[2] + c[2] * c[0]), c[2] * (c[0] + c[1])]); });
  var DI = [];
  for (var l1 = 1; l1 <= 20; l1++) for (var w1 = 1; w1 <= l1; w1++) for (var hh = 1; hh <= w1; hh++) { var dg = Math.sqrt(l1 * l1 + w1 * w1 + hh * hh); if (dg === Math.round(dg) && !(l1 === w1 && w1 === hh)) DI.push([l1, w1, hh, dg]); }
  each(lim(DI, 15), function (c) { T.num(b(c[0]) + ', ' + b(c[1]) + ' ও ' + b(c[2]) + ' সেমি মাপের একটি আয়তাকার ঘনবস্তুর কর্ণের দৈর্ঘ্য কত?', c[3], T4, '√(' + b(c[0] * c[0]) + ' + ' + b(c[1] * c[1]) + ' + ' + b(c[2] * c[2]) + ') = √' + b(c[3] * c[3]), ' সেমি', [c[0] + c[1] + c[2]]); });
  var TKM = [];
  each([1, 1.5, 2, 2.5, 3, 4, 5], function (l) { each([1, 1.5, 2, 2.5, 3], function (w) { each([1, 1.5, 2], function (h) { var v = l * w * h * 1000; if (v === Math.round(v)) TKM.push([l, w, h, v]); }); }); });
  each(lim(TKM, 15), function (c) { T.num(b(c[0]) + ' মিটার × ' + b(c[1]) + ' মিটার × ' + b(c[2]) + ' মিটার মাপের একটি পানির ট্যাংকে কত লিটার পানি ধরবে?', c[3], T4, 'আয়তন ' + b(rd(c[3] / 1000)) + ' ঘনমিটার × ১০০০', ' লিটার', [c[3] / 10, c[3] * 10]); });
  var TKC = [];
  each(range(10, 60, 5), function (l) { each(range(10, 50, 5), function (w) { each(range(10, 40, 5), function (h) { var v = l * w * h; if (v % 1000 === 0) TKC.push([l, w, h, v / 1000]); }); }); });
  each(lim(TKC, 12), function (c) { T.num('একটি বাক্সের ভেতরের মাপ ' + b(c[0]) + ' সেমি × ' + b(c[1]) + ' সেমি × ' + b(c[2]) + ' সেমি। এতে কত লিটার পানি ধরবে?', c[3], T4, '১ লিটার = ১০০০ ঘনসেমি; ' + b(c[3] * 1000) + ' ÷ ১০০০', ' লিটার', [c[3] * 10, c[3] * 1000]); });
  var BR = [];
  each([[20, 10, 5], [25, 12.5, 8], [24, 12, 8], [20, 10, 10]], function (br) { each(range(2, 12), function (l) { each([20, 25, 30, 40, 50], function (t) { each([100, 150, 200, 250, 300], function (h) { var n = (l * 100) * t * h / (br[0] * br[1] * br[2]); if (Math.abs(n - Math.round(n)) < 1e-9) BR.push([l, t, h / 100, br, Math.round(n)]); }); }); }); });
  each(lim(BR, 15), function (c) { T.num(b(c[0]) + ' মিটার লম্বা, ' + b(c[2]) + ' মিটার উঁচু ও ' + b(c[1]) + ' সেমি পুরু একটি দেয়াল তৈরিতে ' + b(c[3][0]) + ' সেমি × ' + b(c[3][1]) + ' সেমি × ' + b(c[3][2]) + ' সেমি মাপের কয়টি ইট লাগবে? (মসলার জায়গা বাদ না দিয়ে)', c[4], T4, 'দেয়ালের আয়তন ÷ একটি ইটের আয়তন', 'টি', [c[4] / 2, c[4] * 2]); });
  each(range(1, 4), function (k) { each([2, 3, 5, 6, 8, 10, 12, 15, 20], function (h) {
    var r = 7 * k;
    if (T.r() < 0.5) T.num(b(r) + ' সেমি ব্যাসার্ধ ও ' + b(h) + ' সেমি উচ্চতাবিশিষ্ট একটি বেলনের আয়তন কত? (π = ২২/৭)', 154 * k * k * h, T4, 'πr²h = ' + b(154 * k * k) + ' × ' + b(h), CU, [44 * k * h, 154 * k * k * h / 3]);
    else T.num(b(r) + ' সেমি ব্যাসার্ধ ও ' + b(h) + ' সেমি উচ্চতাবিশিষ্ট একটি বেলনের বক্রতলের ক্ষেত্রফল কত? (π = ২২/৭)', 44 * k * h, T4, '২πrh = ' + b(44 * k) + ' × ' + b(h), SQ, [44 * k * (r + h), 154 * k * k * h]);
    if (T.r() < 0.35) T.num(b(r) + ' সেমি ব্যাসার্ধ ও ' + b(h) + ' সেমি উচ্চতাবিশিষ্ট একটি বেলনের সমগ্রতলের ক্ষেত্রফল কত? (π = ২২/৭)', 44 * k * (r + h), T4, '২πr(r + h) = ' + b(44 * k) + ' × ' + b(r + h), SQ, [44 * k * h]);
  }); });
  var CN = [];
  each([[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 12, 15], [20, 21, 29], [12, 16, 20], [15, 20, 25], [21, 20, 29], [24, 7, 25]], function (t) { CN.push(t); });
  each(CN, function (t) { T.num(b(t[0]) + ' সেমি ব্যাসার্ধ ও ' + b(t[1]) + ' সেমি উচ্চতাবিশিষ্ট একটি কোণকের হেলানো উচ্চতা কত?', t[2], T4, 'l = √(r² + h²) = √(' + b(t[0] * t[0]) + ' + ' + b(t[1] * t[1]) + ')', ' সেমি', [t[0] + t[1]]); });
  each([[7, 24, 25], [21, 20, 29], [14, 48, 50], [28, 21, 35], [7, 24, 25]], function (t) {
    T.num(b(t[0]) + ' সেমি ব্যাসার্ধ ও ' + b(t[1]) + ' সেমি উচ্চতাবিশিষ্ট একটি কোণকের বক্রতলের ক্ষেত্রফল কত? (π = ২২/৭)', rd(22 / 7 * t[0] * t[2]), T4, 'হেলানো উচ্চতা ' + b(t[2]) + '; πrl', SQ, [22 / 7 * t[0] * t[1]]);
    T.num(b(t[0]) + ' সেমি ব্যাসার্ধ ও ' + b(t[1]) + ' সেমি উচ্চতাবিশিষ্ট একটি কোণকের আয়তন কত? (π = ২২/৭)', rd(22 / 7 * t[0] * t[0] * t[1] / 3), T4, '⅓πr²h', CU, [22 / 7 * t[0] * t[0] * t[1]]);
  });
  each(range(1, 6).map(function (x) { return x * 3; }), function (r) {
    T.q(b(r) + ' সেমি ব্যাসার্ধের একটি গোলকের আয়তন কত?', b(4 * r * r * r / 3) + 'π' + CU, [b(4 * r * r) + 'π' + CU, b(r * r * r) + 'π' + CU, b(4 * r * r * r) + 'π' + CU, b(2 * r * r * r / 3) + 'π' + CU], T4, '(৪/৩)πr³ = (৪/৩) × ' + b(r * r * r) + 'π');
    T.q(b(r) + ' সেমি ব্যাসার্ধের একটি গোলকের পৃষ্ঠতলের ক্ষেত্রফল কত?', b(4 * r * r) + 'π' + SQ, [b(r * r) + 'π' + SQ, b(4 * r * r * r / 3) + 'π' + SQ, b(2 * r * r) + 'π' + SQ, b(3 * r * r) + 'π' + SQ], T4, '৪πr²');
    T.q(b(r) + ' সেমি ব্যাসার্ধের একটি নিরেট অর্ধগোলকের সমগ্রতলের ক্ষেত্রফল কত?', b(3 * r * r) + 'π' + SQ, [b(2 * r * r) + 'π' + SQ, b(4 * r * r) + 'π' + SQ, b(r * r) + 'π' + SQ], T4, 'বক্রতল ২πr² + সমতল πr² = ৩πr²');
    T.q(b(r) + ' সেমি ব্যাসার্ধের একটি অর্ধগোলকের আয়তন কত?', b(2 * r * r * r / 3) + 'π' + CU, [b(4 * r * r * r / 3) + 'π' + CU, b(r * r * r / 3) + 'π' + CU, b(r * r * r) + 'π' + CU, b(2 * r * r) + 'π' + CU], T4, '(২/৩)πr³');
  });
  each(range(1, 5), function (k) { T.num(b(7 * k) + ' সেমি ব্যাসার্ধের একটি গোলকের পৃষ্ঠতলের ক্ষেত্রফল কত? (π = ২২/৭)', 616 * k * k, T4, '৪πr² = ৪ × ২২/৭ × ' + b(49 * k * k), SQ, [154 * k * k, 462 * k * k]); });
  var ML = [];
  each(range(2, 6), function (sm) { each(range(2, 5), function (m) { ML.push([sm * m, sm]); }); });
  each(ML, function (c) { T.num(b(c[0]) + ' সেমি ধারের একটি ধাতব ঘনক গলিয়ে ' + b(c[1]) + ' সেমি ধারের কয়টি ঘনক তৈরি করা যাবে?', pw(c[0] / c[1], 3), T4, 'গলালে আয়তন অপরিবর্তিত: ' + b(c[0]) + '³ ÷ ' + b(c[1]) + '³', 'টি', [c[0] / c[1], pw(c[0] / c[1], 2)]); });
  each([[6, 1], [6, 2], [6, 3], [9, 3], [12, 3], [12, 4], [10, 2], [8, 2], [8, 4], [15, 5]], function (c) { T.num(b(c[0]) + ' সেমি ব্যাসার্ধের একটি ধাতব গোলক গলিয়ে ' + b(c[1]) + ' সেমি ব্যাসার্ধের কয়টি গোলক তৈরি করা যাবে?', pw(c[0] / c[1], 3), T4, 'সংখ্যা = (R/r)³ = (' + b(c[0]) + '/' + b(c[1]) + ')³', 'টি', [c[0] / c[1], pw(c[0] / c[1], 2)]); });
  each([2, 3, 4, 5], function (k) {
    T.num('একটি ঘনকের প্রতিটি ধার ' + b(k) + ' গুণ করা হলে আয়তন কত গুণ হবে?', k * k * k, T4, 'আয়তন ধারের ঘনের সমানুপাতিক', ' গুণ', [k * k, k]);
    T.num('একটি গোলকের ব্যাসার্ধ ' + b(k) + ' গুণ করা হলে পৃষ্ঠতলের ক্ষেত্রফল কত গুণ হবে?', k * k, T4, 'তল ব্যাসার্ধের বর্গের সমানুপাতিক', ' গুণ', [k * k * k, k]);
  });
  T.table(
    '১ ঘনমিটার = কত লিটার?|১০০০ লিটার|১০০ লিটার|১০,০০০ লিটার|১০ লিটার\n' +
    '১ লিটার = কত ঘনসেমি?|১০০০ ঘনসেমি|১০০ ঘনসেমি|১০ ঘনসেমি|১০,০০০ ঘনসেমি\n' +
    'একই ভূমি ও উচ্চতার কোণক ও বেলনের আয়তনের অনুপাত কত?|১ : ৩|১ : ২|২ : ৩|৩ : ১\n' +
    'কোনো বস্তু গলিয়ে নতুন বস্তু তৈরি করলে কোনটি অপরিবর্তিত থাকে?|আয়তন|সমগ্রতলের ক্ষেত্রফল|বক্রতলের ক্ষেত্রফল|কর্ণের দৈর্ঘ্য\n' +
    'একটি ঘনকের কয়টি তল?|৬টি|৮টি|১২টি|৪টি\n' +
    'একটি ঘনকের কয়টি ধার (প্রান্ত)?|১২টি|৬টি|৮টি|১০টি\n' +
    'একটি ঘনকের কয়টি শীর্ষবিন্দু?|৮টি|৬টি|১২টি|৪টি\n' +
    'কোণকের হেলানো উচ্চতার সূত্র কোনটি?|√(r² + h²)|r + h|√(h² − r²)|πrh\n' +
    'বেলনের বক্রতলের ক্ষেত্রফলের সূত্র কোনটি?|২πrh|πr²h|২πr(r + h)|πrl\n' +
    'গোলকের আয়তনের সূত্র কোনটি?|(৪/৩)πr³|৪πr²|(২/৩)πr³|πr²h'
  ).forEach(function (r) { T.q(r[0], r[1], [r[2], r[3], r[4]], T4, 'ঘনবস্তুর মৌলিক তথ্য'); });

  /* ================= মুখে মুখে হিসাব ================= */
  var TM = 'মুখে মুখে হিসাব';
  each(lim(range(12, 99).filter(function (n) { return n % 10; }), 40), function (n) { var t = Math.floor(n / 10), u = n % 10; T.num(b(n) + ' × ১১ = ?', n * 11, TM, b(t) + ' | ' + b(t + u) + ' | ' + b(u) + (t + u > 9 ? ' → হাতের ১ বাঁয়ে যোগ' : '') + ' = ' + b(n * 11), '', [n * 11 + 10, n * 11 - 10, n * 11 + 100]); });
  each(lim(range(12, 400, 4), 25), function (n) { T.num(b(n) + ' × ২৫ = ?', n * 25, TM, b(n) + ' × ১০০ ÷ ৪ = ' + b(n * 100) + ' ÷ ৪', '', [n * 25 + 100, n * 25 - 25]); });
  each(lim(range(16, 400, 8), 20), function (n) { T.num(b(n) + ' × ১২৫ = ?', n * 125, TM, b(n) + ' × ১০০০ ÷ ৮', '', [n * 125 + 1000, n * 125 - 125]); });
  each(lim(range(12, 99), 25), function (n) { T.num(b(n) + ' × ৯৯ = ?', n * 99, TM, b(n * 100) + ' − ' + b(n), '', [n * 99 + 100, n * 99 - 100, n * 99 + 99]); });
  each(lim(range(101, 999), 12), function (n) { T.num(b(n) + ' × ৯৯৯ = ?', n * 999, TM, b(n * 1000) + ' − ' + b(n), '', [n * 999 + 1000, n * 999 - 1000]); });
  var NB = [];
  each(range(85, 115), function (x) { each(range(x, 115), function (y) { if (x !== 100 && y !== 100) NB.push([x, y]); }); });
  each(lim(NB, 40), function (c) { var dx = c[0] - 100, dy = c[1] - 100, left = c[0] + dy, right = dx * dy; T.num(b(c[0]) + ' × ' + b(c[1]) + ' = ?', c[0] * c[1], TM, '১০০ থেকে পার্থক্য ' + sn(dx) + ' ও ' + sn(dy) + '; ' + b(c[0]) + (dy < 0 ? ' − ' + b(-dy) : ' + ' + b(dy)) + ' = ' + b(left) + ', তারপর (' + sn(dx) + ') × (' + sn(dy) + ') = ' + sn(right) + ' → ' + b(left) + ' × ১০০ ' + (right < 0 ? '− ' + b(-right) : '+ ' + b(right)), '', [c[0] * c[1] + 100, c[0] * c[1] - 100, c[0] * c[1] + 10]); });
  var DS = [];
  each(range(2, 15).map(function (x) { return x * 10; }), function (m) { each(range(1, 6), function (d) { DS.push([m, d]); }); });
  each(lim(DS, 30), function (c) { T.num(b(c[0] - c[1]) + ' × ' + b(c[0] + c[1]) + ' = ?', c[0] * c[0] - c[1] * c[1], TM, '(a − b)(a + b) = a² − b² = ' + b(c[0] * c[0]) + ' − ' + b(c[1] * c[1]), '', [c[0] * c[0], c[0] * c[0] + c[1] * c[1]]); });
  each(range(1, 19).map(function (x) { return x * 10 + 5; }), function (n) { var t = Math.floor(n / 10); T.num(b(n) + '² = ?', n * n, TM, b(t) + ' × ' + b(t + 1) + ' = ' + b(t * (t + 1)) + ', পাশে ২৫', '', [n * n + 100, n * n - 100, t * t * 100 + 25]); });
  each(range(41, 59).filter(function (n) { return n !== 50; }), function (n) { var d = n - 50; T.num(b(n) + '² = ?', n * n, TM, '২৫ ' + (d < 0 ? '− ' + b(-d) : '+ ' + b(d)) + ' = ' + b(25 + d) + ' | ' + b(d * d).padStart(2, '০') + ' → ' + b(n * n), '', [n * n + 100, n * n - 100]); });
  each(range(90, 110).filter(function (n) { return n !== 100; }), function (n) { var d = n - 100; T.num(b(n) + '² = ?', n * n, TM, b(n) + (d < 0 ? ' − ' + b(-d) : ' + ' + b(d)) + ' = ' + b(n + d) + ' | ' + b(d * d).padStart(2, '০') + ' → ' + b(n * n), '', [n * n + 100, n * n - 100, n * n + 10]); });
  var CYC = { 2: [2, 4, 8, 6], 3: [3, 9, 7, 1], 4: [4, 6], 7: [7, 9, 3, 1], 8: [8, 4, 2, 6], 9: [9, 1] };
  var UD = [];
  each(Object.keys(CYC), function (k) { each(range(10, 100), function (e) { UD.push([+k, e]); }); });
  each(lim(UD, 40), function (c) {
    var cy = CYC[c[0]], m = c[1] % cy.length, ans = cy[(m + cy.length - 1) % cy.length];
    var base = c[0] + 10 * T.int(0, 2);
    var w = cy.filter(function (x) { return x !== ans; }).concat([0, 1, 5, 2, 3, 7].filter(function (x) { return x !== ans && cy.indexOf(x) === -1; }));
    T.q(b(base) + sup(c[1]) + '-এর একক স্থানীয় অঙ্ক কত?', b(ans), w.map(b), TM, 'একক অঙ্ক ' + b(c[0]) + '-এর চক্র: ' + cy.map(b).join(', ') + ' (দৈর্ঘ্য ' + b(cy.length) + '); ' + b(c[1]) + ' ÷ ' + b(cy.length) + ' ভাগশেষ ' + b(m) + (m === 0 ? ' → চক্রের শেষ অঙ্ক' : ''));
  });
  each(lim(range(40, 980, 20), 20), function (n) { T.num(b(n) + '-এর ১৫% = ?', n * 15 / 100, TM, '১০% = ' + b(n / 10) + ', ৫% = তার অর্ধেক ' + b(n / 20) + '; যোগ = ' + b(n * 15 / 100), '', [n / 10, n / 20, n / 5]); });

  /* ================= সমীকরণ ================= */
  var TE = 'সমীকরণ';
  for (j = 0; j < 45; j++) {
    a = T.int(2, 12); var xv = T.int(-10, 30) || 4; bb = T.int(-30, 30) || 9; cc = a * xv + bb;
    iq(cx(a) + pl(bb) + ' = ' + sn(cc) + ' হলে x = ?', xv, TE, cx(a) + ' = ' + sn(cc) + (bb < 0 ? ' + ' + b(-bb) : ' − ' + b(bb)) + ' = ' + sn(cc - bb) + ' → x = ' + sn(xv), '', [(cc + bb) / a === Math.round((cc + bb) / a) ? (cc + bb) / a : xv + 3]);
  }
  for (j = 0; j < 25; j++) {
    a = T.int(2, 9); var c2 = T.int(1, a - 1) || 1; xv = T.int(-8, 20) || 6; bb = T.int(-20, 20); var dd = a * xv + bb - c2 * xv;
    iq(cx(a) + (bb ? pl(bb) : '') + ' = ' + cx(c2) + (dd ? pl(dd) : '') + ' হলে x = ?', xv, TE, '(' + b(a) + ' − ' + b(c2) + ')x = ' + sn(dd) + (bb < 0 ? ' + ' + b(-bb) : bb ? ' − ' + b(bb) : '') + ' → ' + cx(a - c2) + ' = ' + sn(dd - bb), '', [xv + 1, -xv]);
  }
  for (j = 0; j < 20; j++) {
    a = T.int(2, 9); xv = a * T.int(1, 12); bb = T.int(1, 20); cc = xv / a + bb;
    T.num('x/' + b(a) + ' + ' + b(bb) + ' = ' + b(cc) + ' হলে x = ?', xv, TE, 'x/' + b(a) + ' = ' + b(cc - bb) + ' → x = ' + b(cc - bb) + ' × ' + b(a), '', [cc - bb, (cc + bb) * a]);
  }
  for (j = 0; j < 30; j++) {
    var kq = T.int(2, 9), n0 = T.int(3, 40), pq2 = T.int(1, 30), sgn = T.r() < 0.5 ? 1 : -1, res = kq * n0 + sgn * pq2;
    if (res <= 0) continue;
    T.num('কোনো সংখ্যার ' + b(kq) + ' গুণ' + (sgn > 0 ? '-এর সঙ্গে ' + b(pq2) + ' যোগ' : ' থেকে ' + b(pq2) + ' বিয়োগ') + ' করলে ' + b(res) + ' হয়। সংখ্যাটি কত?', n0, TE, b(kq) + 'x ' + (sgn > 0 ? '+ ' : '− ') + b(pq2) + ' = ' + b(res) + ' → x = ' + b(n0), '', [(res + sgn * pq2) / kq === Math.round((res + sgn * pq2) / kq) ? (res + sgn * pq2) / kq : n0 + 2]);
  }
  each(lim(range(5, 200), 15), function (n) { var S = 2 * n + 1; T.num('দুটি ক্রমিক স্বাভাবিক সংখ্যার যোগফল ' + b(S) + '। বড় সংখ্যাটি কত?', n + 1, TE, 'x + (x + ১) = ' + b(S) + ' → x = ' + b(n), '', [n, n + 2]); });
  each(lim(range(5, 150), 15), function (n) { var S = 3 * n; T.num('তিনটি ক্রমিক স্বাভাবিক সংখ্যার যোগফল ' + b(S) + '। মাঝের সংখ্যাটি কত?', n, TE, 'মাঝের সংখ্যা = যোগফল ÷ ৩', '', [n + 1, n - 1]); });
  each(lim(range(3, 60), 15), function (m) { var x = 2 * m, S = 3 * x + 6; T.num('তিনটি ক্রমিক জোড় সংখ্যার যোগফল ' + b(S) + '। সবচেয়ে বড় সংখ্যাটি কত?', x + 4, TE, 'x + (x + ২) + (x + ৪) = ' + b(S) + ' → x = ' + b(x), '', [x, x + 2, x + 6]); });
  each(lim(range(3, 60), 10), function (m) { var x = 2 * m + 1, S = 3 * x + 6; T.num('তিনটি ক্রমিক বিজোড় সংখ্যার যোগফল ' + b(S) + '। সবচেয়ে ছোট সংখ্যাটি কত?', x, TE, 'x + (x + ২) + (x + ৪) = ' + b(S) + ' → ৩x = ' + b(S - 6), '', [x + 2, x + 4]); });
  var AG = [];
  each(range(3, 8), function (k) { each(range(2, k - 1), function (m) { each(range(2, 20), function (n) { var S = n * (m - 1) / (k - m); if (S === Math.round(S) && S >= 3 && S <= 25) AG.push([k, m, n, S]); }); }); });
  each(lim(AG, 20), function (c) { T.num('পিতার বর্তমান বয়স পুত্রের বয়সের ' + b(c[0]) + ' গুণ। ' + b(c[2]) + ' বছর পর পিতার বয়স পুত্রের বয়সের ' + b(c[1]) + ' গুণ হবে। পুত্রের বর্তমান বয়স কত?', c[3], TE, b(c[0]) + 'x + ' + b(c[2]) + ' = ' + b(c[1]) + '(x + ' + b(c[2]) + ') → x = ' + b(c[3]) + '; পিতার বয়স ' + b(c[0] * c[3]), ' বছর', [c[0] * c[3], c[3] + c[2]]); });
  var SIM = [];
  each(range(5, 60), function (x) { each(range(1, x - 1), function (y) { SIM.push([x, y]); }); });
  each(lim(SIM, 20), function (c) { T.num('দুটি সংখ্যার যোগফল ' + b(c[0] + c[1]) + ' এবং অন্তর ' + b(c[0] - c[1]) + '। বড় সংখ্যাটি কত?', c[0], TE, '(যোগফল + অন্তর) ÷ ২ = (' + b(c[0] + c[1]) + ' + ' + b(c[0] - c[1]) + ') ÷ ২', '', [c[1], c[0] + c[1]]); });
  each(lim(SIM, 15), function (c) { T.num('দুটি সংখ্যার যোগফল ' + b(c[0] + c[1]) + ' এবং অন্তর ' + b(c[0] - c[1]) + '। ছোট সংখ্যাটি কত?', c[1], TE, '(যোগফল − অন্তর) ÷ ২', '', [c[0], c[0] - c[1]]); });
  for (j = 0; j < 20; j++) {
    var x0 = T.int(1, 12), y0 = T.int(1, 12), p1 = T.int(1, 5), q1 = T.int(1, 5), p2 = T.int(1, 5), q2 = T.int(1, 5);
    if (p1 * q2 === p2 * q1) continue;
    T.num(cx(p1) + ' + ' + cx(q1, 'y') + ' = ' + b(p1 * x0 + q1 * y0) + ' এবং ' + cx(p2) + ' + ' + cx(q2, 'y') + ' = ' + b(p2 * x0 + q2 * y0) + ' হলে x = ?', x0, TE, 'অপনয়ন পদ্ধতিতে y বাদ দিয়ে x = ' + b(x0) + ', y = ' + b(y0), '', [y0 !== x0 ? y0 : x0 + 2, x0 + 1]);
  }
  var QR = [];
  each(range(1, 12), function (p) { each(range(p + 1, 13), function (q) { QR.push([p, q]); }); });
  each(lim(QR, 25), function (c) {
    var S = c[0] + c[1], Pd = c[0] * c[1], eq = 'x² − ' + b(S) + 'x + ' + b(Pd) + ' = ০';
    T.q(eq + ' সমীকরণের মূলদ্বয় কী?', b(c[0]) + ', ' + b(c[1]), ['−' + b(c[0]) + ', −' + b(c[1]), b(c[0] + 1) + ', ' + b(c[1] - 1 === c[0] + 1 ? c[1] + 1 : c[1] - 1), b(S) + ', ' + b(Pd), b(c[0]) + ', −' + b(c[1])], TE, '(x − ' + b(c[0]) + ')(x − ' + b(c[1]) + ') = ০; যোগফল ' + b(S) + ', গুণফল ' + b(Pd));
  });
  each(lim(QR, 15), function (c) { var S = c[0] + c[1], Pd = c[0] * c[1]; T.num('x² − ' + b(S) + 'x + ' + b(Pd) + ' = ০ সমীকরণের একটি মূল ' + b(c[0]) + ' হলে অপর মূলটি কত?', c[1], TE, 'মূলদ্বয়ের যোগফল = ' + b(S) + ' → অপর মূল ' + b(S) + ' − ' + b(c[0]), '', [Pd, S]); });

  /* ================= সেট ================= */
  var TST = 'সেট';
  each(range(0, 8), function (n) {
    var el = 'abcdefgh'.slice(0, n).split(''), st = n ? '{' + el.join(', ') + '}' : '∅';
    T.num('A = ' + st + ' হলে A-এর উপসেট কয়টি?', pw(2, n), TST, 'n উপাদানের সেটের উপসেট ২ⁿ = ২' + sup(n), 'টি', [pw(2, n) - 1, 2 * n || 2]);
    if (n >= 1) T.num('A = ' + st + ' হলে A-এর প্রকৃত উপসেট কয়টি?', pw(2, n) - 1, TST, 'প্রকৃত উপসেট = ২ⁿ − ১ (A নিজে বাদ)', 'টি', [pw(2, n), 2 * n]);
  });
  each([2, 4, 8, 16, 32, 64], function (v) { var n = Math.round(Math.log(v) / Math.log(2)); T.num('কোনো সেট A-এর শক্তি সেট P(A)-এর উপাদান সংখ্যা ' + b(v) + ' হলে A-এর উপাদান সংখ্যা কত?', n, TST, '২ⁿ = ' + b(v) + ' → n = ' + b(n), '', [v / 2, n + 1]); });
  var UN = [];
  each(range(5, 40), function (a) { each(range(5, 40), function (c) { each(range(1, Math.min(a, c) - 1), function (i) { UN.push([a, c, i]); }); }); });
  each(lim(UN, 20), function (c) { T.num('n(A) = ' + b(c[0]) + ', n(B) = ' + b(c[1]) + ' এবং n(A ∩ B) = ' + b(c[2]) + ' হলে n(A ∪ B) = ?', c[0] + c[1] - c[2], TST, 'n(A ∪ B) = n(A) + n(B) − n(A ∩ B)', '', [c[0] + c[1], c[0] + c[1] + c[2]]); });
  each(lim(UN, 15), function (c) { T.num('n(A) = ' + b(c[0]) + ', n(B) = ' + b(c[1]) + ' এবং n(A ∪ B) = ' + b(c[0] + c[1] - c[2]) + ' হলে n(A ∩ B) = ?', c[2], TST, 'n(A ∩ B) = n(A) + n(B) − n(A ∪ B)', '', [c[0] + c[1] - c[2], c[2] + 1]); });
  var VN = [], SUBJ = [['বাংলা', 'ইংরেজি'], ['গণিত', 'বিজ্ঞান'], ['ফুটবল', 'ক্রিকেট'], ['চা', 'কফি'], ['আম', 'কাঁঠাল']];
  each(range(30, 120, 10), function (N) { each(range(10, N - 5, 5), function (a) { each(range(10, N - 5, 5), function (c) { each(range(2, Math.min(a, c) - 2, 2), function (i) { if (a + c - i <= N) VN.push([N, a, c, i]); }); }); }); });
  each(lim(VN, 25), function (c) { var s = T.pick(SUBJ); T.num('একটি দলের ' + b(c[0]) + ' জনের মধ্যে ' + b(c[1]) + ' জন ' + s[0] + ' পছন্দ করে, ' + b(c[2]) + ' জন ' + s[1] + ' পছন্দ করে এবং ' + b(c[3]) + ' জন দুটোই পছন্দ করে। কতজন কোনোটিই পছন্দ করে না?', c[0] - (c[1] + c[2] - c[3]), TST, 'অন্তত একটি পছন্দ = ' + b(c[1]) + ' + ' + b(c[2]) + ' − ' + b(c[3]) + ' = ' + b(c[1] + c[2] - c[3]) + '; বাকি ' + b(c[0]) + ' − ' + b(c[1] + c[2] - c[3]), ' জন', [c[0] - c[1] - c[2], c[1] + c[2] - c[3]].filter(function (v) { return v >= 0; })); });
  each(lim(VN, 15), function (c) { var s = T.pick(SUBJ); T.num(b(c[0]) + ' জন শিক্ষার্থীর মধ্যে ' + b(c[1]) + ' জন ' + s[0] + 'য় এবং ' + b(c[2]) + ' জন ' + s[1] + 'য় পাস করেছে; ' + b(c[3]) + ' জন উভয় বিষয়ে পাস করেছে। কতজন শুধু ' + s[0] + 'য় পাস করেছে?', c[1] - c[3], TST, 'শুধু A = n(A) − n(A ∩ B)', ' জন', [c[1], c[1] + c[2] - c[3]]); });
  for (j = 0; j < 30; j++) {
    var A = T.shuffle(range(1, 9)).slice(0, T.int(3, 5)).sort(function (p, q) { return p - q; }), B2 = T.shuffle(range(1, 9)).slice(0, T.int(3, 5)).sort(function (p, q) { return p - q; });
    var U = range(1, 9).filter(function (x) { return A.indexOf(x) > -1 || B2.indexOf(x) > -1; }), I = A.filter(function (x) { return B2.indexOf(x) > -1; }), D1 = A.filter(function (x) { return B2.indexOf(x) === -1; }), D2 = B2.filter(function (x) { return A.indexOf(x) === -1; });
    var opn = T.pick([['A ∪ B', U], ['A ∩ B', I], ['A − B', D1], ['B − A', D2]]);
    T.q('A = ' + setStr(A) + ' এবং B = ' + setStr(B2) + ' হলে ' + opn[0] + ' = ?', setStr(opn[1]), T.shuffle([setStr(U), setStr(I), setStr(D1), setStr(D2), setStr(A)]), TST, 'A ∪ B = ' + setStr(U) + '; A ∩ B = ' + setStr(I) + '; A − B = ' + setStr(D1));
  }

  /* ================= লগারিদম ================= */
  var TL2 = 'লগারিদম';
  var LG = [];
  each([2, 3, 4, 5, 6, 7, 8, 9, 10], function (s) { each(range(-3, 6), function (e) { if (e !== 0 && pw(s, Math.abs(e)) <= 100000) LG.push([s, e]); }); });
  each(lim(LG, 40), function (c) {
    var N = pw(c[0], Math.abs(c[1])), arg = c[1] > 0 ? b(N) : '(১/' + b(N) + ')';
    iq('log' + sub(c[0]) + ' ' + arg + ' = ?', c[1], TL2, arg + ' = ' + b(c[0]) + sup(c[1]) + ', তাই লগ = ' + sn(c[1]), '', [N / c[0], c[1] * 2]);
  });
  [[2, 8, 6], [2, 4, 4], [3, 27, 6], [3, 9, 4], [2, 32, 10], [5, 125, 6], [2, 16, 8], [3, 81, 8]].forEach(function (c) { T.num('log√' + b(c[0]) + ' ' + b(c[1]) + ' = ?', c[2], TL2, '√' + b(c[0]) + ' = ' + b(c[0]) + '^(১/২); ' + b(c[1]) + ' = (√' + b(c[0]) + ')' + sup(c[2]), '', [c[2] / 2, c[2] + 1]); });
  each(lim(LG.filter(function (c) { return c[1] >= 2; }), 15), function (c) { var N = pw(c[0], c[1]); T.num('logₓ ' + b(N) + ' = ' + b(c[1]) + ' হলে x = ?', c[0], TL2, 'x' + sup(c[1]) + ' = ' + b(N) + ' → x = ' + b(c[0]), '', [N / c[1], c[0] * 2]); });
  each(lim(LG.filter(function (c) { return c[1] >= 1; }), 15), function (c) { var N = pw(c[0], c[1]); T.num('log' + sub(c[0]) + ' x = ' + b(c[1]) + ' হলে x = ?', N, TL2, 'x = ' + b(c[0]) + sup(c[1]), '', [c[0] * c[1], N / c[0]]); });
  T.table(
    'log ১ = ? (যেকোনো বৈধ ভিত্তিতে)|০|১|অসংজ্ঞায়িত|১০\n' +
    'logₐ a = ?|১|০|a|অসংজ্ঞায়িত\n' +
    'log (mn) = ?|log m + log n|log m × log n|log m − log n|n log m\n' +
    'log (m/n) = ?|log m − log n|log m ÷ log n|log m + log n|log (m − n)\n' +
    'log mʳ = ?|r log m|(log m)ʳ|log (rm)|m log r\n' +
    'logₐ b × log_b a = ?|১|০|ab|a/b\n' +
    'সাধারণ লগারিদমের ভিত্তি কত?|১০|e|২|১\n' +
    'স্বাভাবিক লগারিদমের ভিত্তি কোনটি?|e|১০|২|π\n' +
    'log₁₀ ১০০০ = ?|৩|২|১০০|৪\n' +
    'log₁₀ ০.০১ = ?|−২|২|০.০১|−১\n' +
    'ঋণাত্মক সংখ্যার লগারিদম সম্পর্কে কোনটি সত্য?|বাস্তব সংখ্যায় সংজ্ঞায়িত নয়|সবসময় ঋণাত্মক|সবসময় শূন্য|সবসময় ১'
  ).forEach(function (r) { T.q(r[0], r[1], [r[2], r[3], r[4]], TL2, 'লগারিদমের নিয়ম'); });
  [['log ৪', '০.৬০২০', 'log ৪ = ২ log ২'], ['log ৮', '০.৯০৩০', 'log ৮ = ৩ log ২'], ['log ৫', '০.৬৯৯০', 'log ৫ = log ১০ − log ২'], ['log ২০', '১.৩০১০', 'log ২০ = log ২ + log ১০'], ['log ২৫', '১.৩৯৮০', 'log ২৫ = ২ log ৫ = ২(১ − ০.৩০১০)'], ['log ৫০', '১.৬৯৯০', 'log ৫০ = log ১০০ − log ২'], ['log ১৬', '১.২০৪০', 'log ১৬ = ৪ log ২'], ['log ০.২', '−০.৬৯৯০', 'log ০.২ = log ২ − log ১০']].forEach(function (r, i, all) {
    T.q('log ২ = ০.৩০১০ হলে ' + r[0] + ' = ? (ভিত্তি ১০)', r[1], T.shuffle(all.filter(function (x) { return x !== r; }).map(function (x) { return x[1]; })), TL2, r[2]);
  });

  /* ================= পরিসংখ্যান ================= */
  var TSt = 'পরিসংখ্যান';
  for (j = 0; j < 45; j++) {
    var n5 = T.int(5, 7), L5 = []; for (var t5 = 0; t5 < n5; t5++) L5.push(T.int(10, 95));
    var sm = L5.reduce(function (p, q) { return p + q; }, 0), fix = sm % n5; L5[0] -= fix; if (L5[0] < 1) L5[0] += n5; sm = L5.reduce(function (p, q) { return p + q; }, 0);
    if (sm % n5) continue;
    var srt = L5.slice().sort(function (p, q) { return p - q; }), med = n5 % 2 ? srt[(n5 - 1) / 2] : (srt[n5 / 2 - 1] + srt[n5 / 2]) / 2;
    if (j % 2) T.num(L5.map(b).join(', ') + ' সংখ্যাগুলোর গাণিতিক গড় কত?', sm / n5, TSt, 'যোগফল ' + b(sm) + ' ÷ ' + b(n5), '', [med !== sm / n5 ? med : sm / n5 + 2]);
    else T.num(L5.map(b).join(', ') + ' সংখ্যাগুলোর মধ্যক কত?', med, TSt, 'মানের ক্রমে সাজিয়ে: ' + srt.map(b).join(', ') + (n5 % 2 ? ' → মাঝের পদ' : ' → মাঝের দুই পদের গড়'), '', [sm / n5 !== med ? rd(sm / n5) : med + 2, L5[Math.floor(n5 / 2)]]);
  }
  for (j = 0; j < 20; j++) {
    var base = T.shuffle(range(2, 30)).slice(0, 5), modeV = base[0], L6 = T.shuffle(base.concat([modeV, modeV]));
    T.q(L6.map(b).join(', ') + ' উপাত্তের প্রচুরক কত?', b(modeV), T.shuffle(base.slice(1).map(b)), TSt, 'সবচেয়ে বেশিবার (' + b(3) + ' বার) আছে ' + b(modeV));
  }
  for (j = 0; j < 12; j++) {
    var L7 = T.shuffle(range(5, 99)).slice(0, 6), mxv = Math.max.apply(null, L7), mnv = Math.min.apply(null, L7);
    T.num(L7.map(b).join(', ') + ' উপাত্তের পরিসর কত?', mxv - mnv, TSt, 'পরিসর = সর্বোচ্চ − সর্বনিম্ন = ' + b(mxv) + ' − ' + b(mnv), '', [mxv - mnv + 1, mxv]);
  }
  each(lim(range(5, 99).filter(function (n) { return n % 2; }), 8), function (n) { T.num('১ থেকে ' + b(n) + ' পর্যন্ত স্বাভাবিক সংখ্যাগুলোর গড় কত?', (n + 1) / 2, TSt, 'গড় = (প্রথম + শেষ) ÷ ২', '', [n / 2 + 1, (n - 1) / 2]); });
  each(lim(range(5, 50), 6), function (n) { T.num('প্রথম ' + b(n) + 'টি জোড় সংখ্যার গড় কত?', n + 1, TSt, 'n(n + ১) ÷ n = n + ১', '', [n, n + 2]); });
  each(lim(range(5, 50), 6), function (n) { T.num('প্রথম ' + b(n) + 'টি বিজোড় সংখ্যার গড় কত?', n, TSt, 'n² ÷ n = n', '', [n + 1, n - 1]); });
  for (j = 0; j < 20; j++) {
    var n8 = T.int(4, 7), L8 = []; for (var t8 = 0; t8 < n8; t8++) L8.push(T.int(10, 90));
    var miss = T.int(10, 90), tot8 = L8.reduce(function (p, q) { return p + q; }, 0) + miss;
    if (tot8 % (n8 + 1)) continue;
    T.num(L8.map(b).join(', ') + ' এবং x — এই ' + b(n8 + 1) + 'টি সংখ্যার গড় ' + b(tot8 / (n8 + 1)) + ' হলে x = ?', miss, TSt, 'মোট = গড় × সংখ্যা = ' + b(tot8) + '; x = ' + b(tot8) + ' − ' + b(tot8 - miss), '', [tot8 / (n8 + 1)]);
  }

  /* ================= অংশীদারি ও মিশ্রণ ================= */
  var TPm = 'অংশীদারি ও মিশ্রণ';
  for (j = 0; j < 40; j++) {
    var c1 = T.int(2, 15) * 1000, c3 = T.int(2, 15) * 1000; if (c1 === c3) continue;
    var g = gcd(c1, c3), r1 = c1 / g, r2 = c3 / g, prof = (r1 + r2) * T.int(2, 40) * 10;
    if (prof % (r1 + r2)) continue;
    var who = T.r() < 0.5;
    T.num('ক ও খ যথাক্রমে ' + b(c1) + ' টাকা ও ' + b(c3) + ' টাকা মূলধন নিয়ে ব্যবসা শুরু করল। বছর শেষে ' + b(prof) + ' টাকা লাভ হলে ' + (who ? 'ক' : 'খ') + ' কত টাকা পাবে?', prof * (who ? r1 : r2) / (r1 + r2), TPm, 'মূলধনের অনুপাত ' + b(r1) + ' : ' + b(r2) + '; ' + b(prof) + ' × ' + b(who ? r1 : r2) + '/' + b(r1 + r2), ' টাকা', [prof / 2, prof * (who ? r2 : r1) / (r1 + r2)]);
  }
  for (j = 0; j < 20; j++) {
    var cc1 = T.int(2, 10) * 1000, cc2 = T.int(2, 10) * 1000, cc3 = T.int(2, 10) * 1000, gg = gcd(gcd(cc1, cc2), cc3), s1 = cc1 / gg, s2 = cc2 / gg, s3 = cc3 / gg, sumR = s1 + s2 + s3, pr3 = sumR * T.int(5, 50) * 10;
    T.num('ক, খ ও গ যথাক্রমে ' + b(cc1) + ', ' + b(cc2) + ' ও ' + b(cc3) + ' টাকা দিয়ে ব্যবসা করে ' + b(pr3) + ' টাকা লাভ করল। গ-এর অংশ কত?', pr3 * s3 / sumR, TPm, 'অনুপাত ' + b(s1) + ' : ' + b(s2) + ' : ' + b(s3) + '; ' + b(pr3) + ' × ' + b(s3) + '/' + b(sumR), ' টাকা', [Math.round(pr3 / 3), pr3 * s1 / sumR]);
  }
  for (j = 0; j < 25; j++) {
    var k1 = T.int(2, 10) * 1000, t1 = T.int(3, 12), k2 = T.int(2, 10) * 1000, t2 = T.int(3, 12); if (k1 * t1 === k2 * t2) continue;
    var gx = gcd(k1 * t1, k2 * t2), a1 = k1 * t1 / gx, a2 = k2 * t2 / gx, pf = (a1 + a2) * T.int(1, 30) * 100;
    if ((a1 + a2) > 40) continue;
    T.num('ক ' + b(k1) + ' টাকা ' + b(t1) + ' মাসের জন্য এবং খ ' + b(k2) + ' টাকা ' + b(t2) + ' মাসের জন্য বিনিয়োগ করল। মোট লাভ ' + b(pf) + ' টাকা হলে ক-এর অংশ কত?', pf * a1 / (a1 + a2), TPm, 'মূলধন × সময়ের অনুপাত ' + b(k1 * t1) + ' : ' + b(k2 * t2) + ' = ' + b(a1) + ' : ' + b(a2), ' টাকা', [pf * k1 / (k1 + k2) === Math.round(pf * k1 / (k1 + k2)) ? pf * k1 / (k1 + k2) : pf / 2, pf * a2 / (a1 + a2)]);
  }
  var AL = [];
  each(range(20, 80, 5), function (p1) { each(range(p1 + 10, 120, 5), function (p2) { each(range(p1 + 5, p2 - 5, 5), function (pm) { AL.push([p1, p2, pm]); }); }); });
  each(lim(AL, 30), function (c) {
    var x = c[1] - c[2], y = c[2] - c[0], g2 = gcd(x, y), ans = b(x / g2) + ' : ' + b(y / g2);
    if (x === y) return;
    T.q('কেজিপ্রতি ' + b(c[0]) + ' টাকা ও ' + b(c[1]) + ' টাকা দামের দুই রকম চাল কী অনুপাতে মেশালে মিশ্রণের দাম কেজিপ্রতি ' + b(c[2]) + ' টাকা হবে?', ans, [b(y / g2) + ' : ' + b(x / g2), b(c[0] / gcd(c[0], c[1])) + ' : ' + b(c[1] / gcd(c[0], c[1])), b(x / g2 + 1) + ' : ' + b(y / g2), b(x / g2) + ' : ' + b(y / g2 + 1)], TPm, 'বর্জন-পদ্ধতি: (দামি − গড়) : (গড় − সস্তা) = ' + b(x) + ' : ' + b(y));
  });
  var MW = [];
  each(range(10, 80, 5), function (V) { each([[2, 1], [3, 1], [3, 2], [4, 1], [5, 1], [5, 3], [7, 3], [4, 3]], function (r) { if (V % (r[0] + r[1])) return; var milk = V * r[0] / (r[0] + r[1]), water = V - milk; each(range(r[1] + 1, r[0] + 4), function (c) { var nw = milk * c / r[0], x = nw - water; if (x > 0 && x === Math.round(x) && gcd(r[0], c) === 1) MW.push([V, r, c, x]); }); }); });
  each(lim(MW, 20), function (c) { T.num(b(c[0]) + ' লিটার দুধ ও পানির মিশ্রণে দুধ ও পানির অনুপাত ' + b(c[1][0]) + ' : ' + b(c[1][1]) + '। আর কত লিটার পানি মেশালে অনুপাত ' + b(c[1][0]) + ' : ' + b(c[2]) + ' হবে?', c[3], TPm, 'দুধ ' + b(c[0] * c[1][0] / (c[1][0] + c[1][1])) + ' লিটার (অপরিবর্তিত); নতুন পানি = দুধ × ' + b(c[2]) + '/' + b(c[1][0]) + '; বাড়তি পানি = ' + b(c[3]), ' লিটার', [c[3] * 2, c[0] * c[1][1] / (c[1][0] + c[1][1])]); });
  for (j = 0; j < 20; j++) {
    var m1k = T.int(2, 20), pp1 = T.int(20, 80), m2k = T.int(2, 20), pp2 = T.int(pp1 + 5, 120), tot = m1k * pp1 + m2k * pp2;
    if (tot % (m1k + m2k)) continue;
    T.num(b(m1k) + ' কেজি চাল কেজিপ্রতি ' + b(pp1) + ' টাকা এবং ' + b(m2k) + ' কেজি চাল কেজিপ্রতি ' + b(pp2) + ' টাকা দরে মেশানো হলো। মিশ্রণের কেজিপ্রতি দাম কত?', tot / (m1k + m2k), TPm, 'মোট দাম ' + b(tot) + ' ÷ মোট ওজন ' + b(m1k + m2k), ' টাকা', [(pp1 + pp2) / 2 === Math.round((pp1 + pp2) / 2) ? (pp1 + pp2) / 2 : pp1 + 3]);
  }
});
