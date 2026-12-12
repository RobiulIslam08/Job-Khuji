/* ===================== প্রশ্নব্যাংক ইঞ্জিন =====================
 * প্রতিটি বিষয়ে অন্তত ১০০০ (সর্বোচ্চ ৬০০০) প্রশ্ন তৈরি হয় তিন উৎস থেকে:
 *   ১) পাঠের অনুশীলনী (হাতে লেখা, ব্যাখ্যাসহ)
 *   ২) যাচাইকৃত তথ্যছক থেকে প্রশ্ন (যেমন দেশ–রাজধানী, লেখক–গ্রন্থ)
 *   ৩) গাণিতিক প্রশ্ন — মান হিসাব করে উত্তর নির্ণয়, তাই উত্তর সবসময় নির্ভুল
 * একই বীজ (seed) থেকে প্রতিবার একই প্রশ্ন তৈরি হয়, আর id প্রশ্নের লেখা থেকে আসে — ফলে অগ্রগতি সংরক্ষণ করা যায়।
 */
(function (root) {
  var MIN = 1000, TARGET = 6000; // MIN: প্রস্তুত বিষয়ে ন্যূনতম; TARGET: সস্তা ফোনের কথা ভেবে প্রতি বিষয়ে সর্বোচ্চ
  var builders = {};
  var cache = {};

  function hash(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }
  function rng(seed) {
    var s = (typeof seed === 'string' ? parseInt(hash(seed), 36) : seed) % 2147483647 || 7;
    return function () { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; };
  }
  function bn(x) { return String(x).replace(/\d/g, function (d) { return '০১২৩৪৫৬৭৮৯'[d]; }); }

  function makeTools(r) {
    var out = [];
    var T = {
      r: r,
      bn: bn,
      int: function (a, b) { return a + Math.floor(r() * (b - a + 1)); },
      pick: function (arr) { return arr[Math.floor(r() * arr.length)]; },
      shuffle: function (a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(r() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; },
      /** টেক্সট থেকে ছক: প্রতি লাইনে একটি সারি, কলাম '|' দিয়ে আলাদা */
      table: function (text) {
        return String(text).split('\n').map(function (l) { return l.trim(); }).filter(function (l) { return l && l.charAt(0) !== '#'; })
          .map(function (l) { return l.split('|').map(function (c) { return c.trim(); }); });
      },
      /** সরাসরি প্রশ্ন যোগ */
      q: function (q, ans, wrongs, t, e) {
        var w = [];
        (wrongs || []).forEach(function (x) { x = String(x); if (x && x !== String(ans) && w.indexOf(x) === -1) w.push(x); });
        if (w.length < 3) return;
        out.push({ q: q, ans: String(ans), w: w.slice(0, 3), t: t, e: e || '' });
      },
      /** ছকের এক কলাম জিজ্ঞেস করে অন্য কলাম উত্তর; বিকল্প আসে একই কলামের ভিন্ন মান থেকে */
      fwd: function (rows, ki, vi, tpl, t, eTpl, filter) {
        var vals = uniq(rows.map(function (x) { return x[vi]; }).filter(Boolean)), has = pairs(rows, ki, vi);
        rows.forEach(function (row) {
          if (!row[ki] || !row[vi] || (filter && !filter(row))) return;
          var kv = has[row[ki]];
          var pool = vals.filter(function (v) { return v !== row[vi] && !kv[v]; });
          T.q(tpl(row), row[vi], T.shuffle(pool).slice(0, 3), t, eTpl ? eTpl(row) : '');
        });
      },
      /** উল্টো প্রশ্ন: কোনটির মান এটি? বিকল্প হলো যেসব সারির মান ভিন্ন */
      rev: function (rows, ki, vi, tpl, t, eTpl, filter) {
        var has = pairs(rows, ki, vi), keys = uniq(rows.filter(function (x) { return x[vi]; }).map(function (x) { return x[ki]; }));
        rows.forEach(function (row) {
          if (!row[ki] || !row[vi] || (filter && !filter(row))) return;
          // যে কী-এর কোনো সারিতেই এই মান নেই, কেবল সেগুলোই ভুল বিকল্প হতে পারে
          var pool = keys.filter(function (k) { return k !== row[ki] && !has[k][row[vi]]; });
          T.q(tpl(row), row[ki], T.shuffle(pool).slice(0, 3), t, eTpl ? eTpl(row) : '');
        });
      },
      /** সংখ্যার উত্তর; ভুল বিকল্প কাছাকাছি মান থেকে তৈরি */
      num: function (q, ans, t, e, unit, extra) {
        unit = unit || '';
        var A = Number(ans), fmt = function (v) { return bn(round(v)) + unit; };
        var step = Math.abs(A) < 10 ? 1 : Math.max(1, Math.round(Math.abs(A) * 0.1));
        if (String(ans).indexOf('.') !== -1 && Math.abs(A) < 10) step = 0.5;
        var cand = (extra || []).concat([A + step, A - step, A + 2 * step, A * 2, A - 2 * step, A + 3 * step, A / 2]);
        var w = [];
        T.shuffle(cand.slice(0, (extra || []).length)).concat(T.shuffle(cand.slice((extra || []).length))).forEach(function (v) {
          if (!isFinite(v) || (v < 0 && A >= 0) || round(v) === round(A)) return; // ঋণাত্মক উত্তরে ঋণাত্মক ভুল বিকল্পও চলে
          if (Number.isInteger(A) && !Number.isInteger(round(v))) return;
          var s = fmt(v);
          if (w.indexOf(s) === -1) w.push(s);
        });
        T.q(q, fmt(A), w, t, e);
      },
      out: out
    };
    return T;
  }
  function round(v) { return Math.round(v * 100) / 100; }
  function html(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function uniq(a) { var s = Object.create(null), o = []; a.forEach(function (x) { if (!s[x]) { s[x] = 1; o.push(x); } }); return o; }
  // কী → তার সব মানের সেট (একই কী-এর একাধিক সঠিক মান থাকলে সেগুলো ভুল বিকল্প হিসেবে বসবে না)
  function pairs(rows, ki, vi) { var s = Object.create(null); rows.forEach(function (x) { var k = x[ki]; (s[k] = s[k] || Object.create(null))[x[vi]] = 1; }); return s; }

  function add(sid, fn) { (builders[sid] = builders[sid] || []).push(fn); delete cache[sid]; }

  function build(sid) {
    if (cache[sid]) return cache[sid];
    var subject = (root.PREP || []).find(function (s) { return s.id === sid; });
    // প্যাক এখনো নামেনি (packs.js-এর খসড়া বিষয়): খালি ফল, ক্যাশে রাখা হয় না
    if (subject && subject.loaded === false) return [];
    var seen = {}, lessonQs = [], groups = {}, order = [];
    function key(q, a) { return (q + '§' + a).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(); }
    if (subject) subject.lessons.forEach(function (l) {
      (l.quiz || []).forEach(function (q, i) {
        var k = key(q.q, q.o[q.a]); if (seen[k]) return; seen[k] = 1;
        lessonQs.push({ id: l.id + ':' + i, q: q.q, o: q.o, a: q.a, e: q.e || '', t: l.title, lesson: l.id, subject: sid, src: 'lesson' });
      });
    });
    (builders[sid] || []).forEach(function (fn, bi) {
      var r = rng(sid + ':' + bi);
      var T = makeTools(r);
      fn(T);
      T.out.forEach(function (x) {
        var k = key(x.q, x.ans); if (seen[k]) return; seen[k] = 1;
        var opts = T.shuffle([x.ans].concat(x.w));
        var a = opts.indexOf(x.ans);
        // ছকের তথ্য সাধারণ লেখা; পাতায় বসানোর আগে HTML-চিহ্ন নিরাপদ করা হয়
        var item = { id: 'qb:' + sid + ':' + hash(k), q: html(x.q), o: opts.map(html), a: a, e: html(x.e || ''), t: x.t || 'বিবিধ', subject: sid, src: 'bank' };
        if (!groups[item.t]) { groups[item.t] = []; order.push(item.t); }
        groups[item.t].push(item);
      });
    });
    // পাঠের প্রশ্ন সবগুলো, তারপর প্রতিটি টপিক থেকে পালাক্রমে — যাতে সব অধ্যায় সমানভাবে আসে
    var res = lessonQs.slice(0, TARGET), gi = 0, guard = 0;
    while (res.length < TARGET && guard < 100000) {
      var any = false;
      for (var i = 0; i < order.length && res.length < TARGET; i++) {
        var g = groups[order[(gi + i) % order.length]];
        if (g.length) { res.push(g.shift()); any = true; }
      }
      if (!any) break;
      guard++;
    }
    var left = 0; order.forEach(function (t) { left += groups[t].length; });
    res.extra = left;
    cache[sid] = res;
    return res;
  }

  function all(sids) {
    var ids = sids || (root.PREP || []).map(function (s) { return s.id; });
    var out = [];
    ids.forEach(function (id) { [].push.apply(out, build(id)); });
    return out;
  }
  function topics(sid) {
    var m = {}, o = [];
    build(sid).forEach(function (q) { if (!m[q.t]) { m[q.t] = 0; o.push(q.t); } m[q.t]++; });
    return o.map(function (t) { return { t: t, n: m[t] }; });
  }

  root.QB = { add: add, build: build, all: all, topics: topics, MIN: MIN, TARGET: TARGET, hash: hash, rng: rng };
})(typeof window !== 'undefined' ? window : global);
