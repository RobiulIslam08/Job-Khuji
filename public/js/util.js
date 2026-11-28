/* সাধারণ সহায়ক ফাংশন */
(function () {
  var BN = '০১২৩৪৫৬৭৮৯';
  var MONTHS = ['জানুয়ারি', 'ফেব্রুয়ারি', 'মার্চ', 'এপ্রিল', 'মে', 'জুন', 'জুলাই', 'আগস্ট', 'সেপ্টেম্বর', 'অক্টোবর', 'নভেম্বর', 'ডিসেম্বর'];
  var DAYS = ['রবিবার', 'সোমবার', 'মঙ্গলবার', 'বুধবার', 'বৃহস্পতিবার', 'শুক্রবার', 'শনিবার'];
  var TZ_OFFSET = 6 * 60; // বাংলাদেশ সময় (UTC+6)

  function bn(x) { return String(x).replace(/\d/g, function (d) { return BN[d]; }); }

  // বাংলাদেশ সময় অনুযায়ী তারিখের অংশগুলো
  function bdParts(date) {
    var d = new Date(date);
    var t = new Date(d.getTime() + (TZ_OFFSET + d.getTimezoneOffset()) * 60000);
    return { y: t.getFullYear(), m: t.getMonth(), d: t.getDate(), w: t.getDay(), h: t.getHours(), min: t.getMinutes() };
  }
  function fmtDate(date, withDay) {
    if (!date) return '—';
    var p = bdParts(date);
    return (withDay ? DAYS[p.w] + ', ' : '') + bn(p.d) + ' ' + MONTHS[p.m] + ' ' + bn(p.y);
  }
  function fmtTime(date) {
    var p = bdParts(date);
    var h = p.h % 12 || 12;
    var part = p.h < 6 ? 'রাত' : p.h < 12 ? 'সকাল' : p.h < 16 ? 'দুপুর' : p.h < 18 ? 'বিকাল' : p.h < 20 ? 'সন্ধ্যা' : 'রাত';
    return part + ' ' + bn(h) + ':' + bn(String(p.min).padStart(2, '0'));
  }
  function daysLeft(date) { return Math.ceil((new Date(date) - Date.now()) / 86400000); }
  function ago(date) {
    var s = (Date.now() - new Date(date)) / 1000;
    if (s < 60) return 'এইমাত্র';
    if (s < 3600) return bn(Math.floor(s / 60)) + ' মিনিট আগে';
    if (s < 86400) return bn(Math.floor(s / 3600)) + ' ঘণ্টা আগে';
    if (s < 86400 * 30) return bn(Math.floor(s / 86400)) + ' দিন আগে';
    return fmtDate(date);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function icon(name, cls) { return '<svg class="i ' + (cls || '') + '" aria-hidden="true"><use href="#i-' + name + '"/></svg>'; }

  var store = {
    get: function (k, def) { try { var v = localStorage.getItem('ck_' + k); return v == null ? def : JSON.parse(v); } catch (e) { return def; } },
    set: function (k, v) { try { localStorage.setItem('ck_' + k, JSON.stringify(v)); } catch (e) {} }
  };

  var toastTimer;
  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 2800);
  }

  function shuffle(a) {
    a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }
  function todayKey() { var p = bdParts(Date.now()); return p.y + '-' + (p.m + 1) + '-' + p.d; }
  function dayNumber(ts) { return Math.floor((ts + TZ_OFFSET * 60000) / 86400000); }

  /* পাঠের কনটেন্ট লেখার সহায়ক (content/*.js ফাইলে ব্যবহৃত) */
  window.H = {
    box: function (kind, title, html, ic) { return '<div class="box ' + kind + '"><div class="t">' + (ic ? '<svg class="i" aria-hidden="true"><use href="#i-' + ic + '"/></svg>' : '') + title + '</div>' + html + '</div>'; },
    mn: function (html, title) { return H.box('mn', title || 'স্মরণসূত্র', html, 'brain'); },
    tip: function (html, title) { return H.box('tip', title || 'পরীক্ষার্থীর জন্য পরামর্শ', html, 'bulb'); },
    ex: function (html, title) { return H.box('ex', title || 'দৃষ্টান্ত', html, 'pen'); },
    key: function (html, title) { return H.box('key', title || 'সারকথা', html, 'award'); },
    warn: function (html, title) { return H.box('warn', title || 'সতর্কতা', html, 'info'); },
    tbl: function (head, rows) {
      return '<div class="tbl-wrap"><table class="tbl"><thead><tr>' + head.map(function (h) { return '<th>' + h + '</th>'; }).join('') +
        '</tr></thead><tbody>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table></div>';
    },
    fig: function (svg, cap) { return '<figure>' + svg + (cap ? '<figcaption>' + cap + '</figcaption>' : '') + '</figure>'; },
    pills: function (arr) { return '<div class="pills">' + arr.map(function (p) { return '<span>' + (Array.isArray(p) ? '<b>' + p[0] + '</b> ' + p[1] : p) + '</span>'; }).join('') + '</div>'; },
    tl: function (evs) { return '<div class="timeline">' + evs.map(function (e) { return '<div class="ev"><b class="y">' + e[0] + '</b>' + e[1] + '</div>'; }).join('') + '</div>'; },
    f: function (s) { return '<div class="formula-block">' + s + '</div>'; }
  };

  /* বিদ্যমান বিষয়ে নতুন পাঠ যোগ করা (content/*2.js ফাইলে ব্যবহৃত) */
  window.addLessons = function (sid, lessons) {
    var s = (window.PREP || []).find(function (x) { return x.id === sid; });
    if (s) [].push.apply(s.lessons, lessons);
  };

  window.U = { bn: bn, fmtDate: fmtDate, fmtTime: fmtTime, daysLeft: daysLeft, ago: ago, esc: esc, icon: icon, store: store, toast: toast, shuffle: shuffle, todayKey: todayKey, dayNumber: dayNumber, LETTERS: ['ক', 'খ', 'গ', 'ঘ', 'ঙ'] };
})();
