/* প্রশ্নব্যাংক: ডিপ্লোমা কম্পিউটার টেকনোলজি — ভাগ ২
 * ডাটাবেজ, নেটওয়ার্কিং, সাবনেটিং, ওয়েব, সফটওয়্যার ইঞ্জিনিয়ারিং, হার্ডওয়্যার, নিরাপত্তা, Excel, নতুন প্রযুক্তি, ইতিহাস ও সংক্ষিপ্ত রূপ।
 * হিসাবের উত্তর (সাবনেট, SQL সমষ্টি, Excel সূত্র, সিজার সাইফার ইত্যাদি) কোডেই গণনা করা হয়।
 */
(function () {
  /* বাংলা সম্বন্ধ পদ: ব্যঞ্জনান্তে “ের”, স্বরান্তে “র”, ইংরেজি/সংখ্যার পরে “-এর” */
  function er(w) { w = String(w); var c = w.slice(-1); if (/[A-Za-z0-9)\]%²³'"”]/.test(c)) return w + '-এর'; if (c === 'ং') return w.slice(0, -1) + 'ঙের'; if (c === 'ৎ') return w.slice(0, -1) + 'তের'; if (/[ািীুূৃেৈোৌঅআইঈউঊঋএঐওঔ]/.test(c)) return w + 'র'; return w + 'ের'; }

  function pad(s, w) { s = String(s); while (s.length < w) s = '0' + s; return s; }
  function bin(n, w) { return pad(n.toString(2), w || 0); }
  function r2(v) { return Math.round(v * 100) / 100; }
  function range(a, z, s) { var o = []; for (var i = a; i <= z; i += (s || 1)) o.push(i); return o; }
  function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }

  function tools(T) {
    function opt(q, ans, cands, t, e) {
      var w = [], A = String(ans);
      cands.forEach(function (c) { if (c === undefined || c === null) return; c = String(c); if (c && c !== A && w.indexOf(c) < 0) w.push(c); });
      T.q(q, A, w, t, e);
    }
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
    /* [প্রশ্ন, উত্তর, [ভুল১, ভুল২, ভুল৩, …], ব্যাখ্যা?] তালিকা থেকে প্রশ্ন */
    function list(rows, t) { rows.forEach(function (x) { opt(x[0], x[1], T.shuffle(x[2]), t, x[3] || ''); }); }
    return { opt: opt, num: num, lim: lim, list: list };
  }

  /* ================= ডাটাবেজ ও SQL ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, list = X.list;
    var t = 'ডাটাবেজ ও SQL';
    var CMD = T.table(`
CREATE|DDL
ALTER|DDL
DROP|DDL
TRUNCATE|DDL
RENAME|DDL
INSERT|DML
UPDATE|DML
DELETE|DML
MERGE|DML
GRANT|DCL
REVOKE|DCL
COMMIT|TCL
ROLLBACK|TCL
SAVEPOINT|TCL
`);
    T.fwd(CMD, 0, 1, function (r) { return 'SQL-এর ' + r[0] + ' কমান্ড কোন শ্রেণির?'; }, t, function (r) { return r[0] + ' = ' + r[1] + '। DDL কাঠামো, DML তথ্য, DCL অনুমতি, TCL লেনদেন।'; });
    T.rev(CMD, 0, 1, function (r) { return 'নিচের কোনটি ' + r[1] + ' কমান্ড?'; }, t, function (r) { return r[0] + ' = ' + r[1] + '।'; });
    for (var k = 0; k < 70; k++) {
      var n = T.int(5, 7), vals = [], nulls = 0;
      for (var i = 0; i < n; i++) { if (T.r() < 0.25 && nulls < 2) { vals.push(null); nulls++; } else vals.push(T.int(10, 99)); }
      if (!nulls) vals[T.int(0, n - 1)] = null;
      var nn = vals.filter(function (v) { return v !== null; }), S = sum(nn), shown = vals.map(function (v) { return v === null ? 'NULL' : v; }).join(', ');
      var head = 'marks কলামের মানগুলো: ' + shown + '। ';
      var kind = k % 6;
      if (kind === 0) num(head + 'SELECT COUNT(marks) FROM result; এর ফল কত?', nn.length, t, 'COUNT(কলাম) NULL বাদ দিয়ে গোনে: ' + nn.length + '। COUNT(*) দিত ' + n + '।', [n, n - nn.length]);
      else if (kind === 1) num(head + 'SELECT COUNT(*) FROM result; এর ফল কত?', n, t, 'COUNT(*) সব সারি গোনে, NULL সহ: ' + n + '।', [nn.length, n - 1]);
      else if (kind === 2) num(head + 'SELECT SUM(marks) FROM result; এর ফল কত?', S, t, 'NULL বাদ দিয়ে যোগ: ' + S + '।', [S + 10, S - nn[0]]);
      else if (kind === 3) num(head + 'SELECT AVG(marks) FROM result; এর ফল কত?', r2(S / nn.length), t, 'AVG NULL বাদ দেয়: ' + S + ' ÷ ' + nn.length + ' = ' + r2(S / nn.length) + '। NULL-কে 0 ধরলে ভুলভাবে হতো ' + r2(S / n) + '।', [r2(S / n), r2(S / (nn.length - 1))]);
      else if (kind === 4) num(head + 'SELECT MAX(marks) FROM result; এর ফল কত?', Math.max.apply(null, nn), t, 'NULL বাদে সবচেয়ে বড় মান।', [Math.min.apply(null, nn), nn[nn.length - 1]]);
      else num(head + 'SELECT MIN(marks) FROM result; এর ফল কত?', Math.min.apply(null, nn), t, 'NULL বাদে সবচেয়ে ছোট মান (NULL-কে 0 ধরা হয় না)।', [0, Math.max.apply(null, nn), nn[0]]);
    }
    for (var c = 0; c < 40; c++) {
      var m = T.int(2, 15), p = T.int(2, 15), c1 = T.int(2, 8), c2 = T.int(2, 8);
      if (c % 2) num(m + ' সারির টেবিল A এবং ' + p + ' সারির টেবিল B — SELECT * FROM A CROSS JOIN B; কয়টি সারি দেবে?', m * p, t, 'কার্টেসিয়ান গুণফল: ' + m + ' × ' + p + ' = ' + (m * p) + '।', [m + p, Math.max(m, p), m * p - 1]);
      else num('টেবিল A-তে ' + c1 + 'টি ও টেবিল B-তে ' + c2 + 'টি কলাম। A CROSS JOIN B এর ফল-টেবিলের ডিগ্রি (কলাম সংখ্যা) কত?', c1 + c2, t, 'কলামগুলো পাশাপাশি জোড়া লাগে: ' + c1 + ' + ' + c2 + ' = ' + (c1 + c2) + '।', [c1 * c2, Math.max(c1, c2), c1 + c2 - 1]);
    }
    for (var d = 0; d < 20; d++) {
      var cols = T.int(3, 12), rows = T.int(10, 500);
      if (d % 2) num('একটি টেবিলে ' + cols + 'টি কলাম ও ' + rows + 'টি সারি আছে। টেবিলটির ডিগ্রি কত?', cols, t, 'ডিগ্রি = কলামের সংখ্যা; কার্ডিনালিটি = সারির সংখ্যা।', [rows, cols * rows, cols + rows]);
      else num('একটি টেবিলে ' + cols + 'টি কলাম ও ' + rows + 'টি সারি আছে। টেবিলটির কার্ডিনালিটি কত?', rows, t, 'কার্ডিনালিটি = সারির সংখ্যা; ডিগ্রি = কলামের সংখ্যা।', [cols, cols * rows, rows - 1]);
    }
    var NM = ['Rahim', 'Karim', 'Rina', 'Rashed', 'Salma', 'Sakib', 'Nasrin', 'Hasan', 'Habib', 'Tania', 'Anika', 'Babul', 'Jamal', 'Kamal', 'Mitu', 'Rafiq', 'Shirin', 'Sumon', 'Tareq', 'Nadia', 'Ratul', 'Mahi', 'Asif', 'Rumana', 'Sohel', 'Farid', 'Lima', 'Polash', 'Ruma', 'Dipu'];
    function likeRe(p) { return new RegExp('^' + p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*').replace(/_/g, '.') + '$'); }
    var MEAN = { s: 'দিয়ে শুরু', e: 'দিয়ে শেষ', two: 'দ্বিতীয় অক্ষর', has: 'ভেতরে আছে', len: 'ঠিক নির্দিষ্ট দৈর্ঘ্য' };
    var seenL = {};
    for (var l = 0; l < 90; l++) {
      var nm = T.pick(NM), ty = l % 5, pat;
      if (ty === 0) pat = nm[0] + '%';
      else if (ty === 1) pat = '%' + nm.slice(-2);
      else if (ty === 2) pat = '_' + nm[1] + '%';
      else if (ty === 3) { var st = T.int(1, nm.length - 3); pat = '%' + nm.substr(st, 2) + '%'; }
      else pat = nm[0] + new Array(nm.length).join('_');
      var re = likeRe(pat), bad = NM.filter(function (x) { return !re.test(x); });
      if (NM.filter(function (x) { return re.test(x); }).length < 1 || bad.length < 3) continue;
      var key = pat + nm; if (seenL[key]) continue; seenL[key] = 1;
      opt("কোন নামটি WHERE name LIKE '" + pat + "' শর্ত পূরণ করে?", nm, T.shuffle(bad), t, '% = যেকোনো সংখ্যক অক্ষর (শূন্যও), _ = ঠিক একটি অক্ষর। ' + nm + ' মিলে যায়।');
    }
    var NF = T.table(`
প্রতিটি ঘরে একক (atomic) মান থাকে, পুনরাবৃত্ত দল নেই|1NF
আংশিক নির্ভরতা (partial dependency) দূর করা হয়|2NF
ট্রানজিটিভ নির্ভরতা দূর করা হয়|3NF
প্রতিটি নির্ধারক (determinant) একটি ক্যান্ডিডেট কি|BCNF
বহুমানবিশিষ্ট নির্ভরতা (multivalued dependency) দূর করা হয়|4NF
`);
    T.fwd(NF, 0, 1, function (r) { return '“' + r[0] + '” — এটি কোন নরমাল ফর্মের শর্ত?'; }, t);
    T.rev(NF, 0, 1, function (r) { return er(r[1]) + ' মূল শর্ত কোনটি?'; }, t);
    var KY = T.table(`
প্রাইমারি কি|প্রতিটি সারিকে অনন্যভাবে চেনায়; NULL হতে পারে না
ফরেন কি|অন্য টেবিলের প্রাইমারি কি-কে নির্দেশ করে
ক্যান্ডিডেট কি|প্রাইমারি কি হওয়ার যোগ্য ন্যূনতম অনন্য কলাম-সেট
সুপার কি|সারিকে অনন্যভাবে চেনায় এমন যেকোনো কলাম-সেট (অতিরিক্ত কলামসহ)
অল্টারনেট কি|প্রাইমারি হিসেবে বাছাই না হওয়া ক্যান্ডিডেট কি
কম্পোজিট কি|একাধিক কলাম মিলে তৈরি কি
`);
    T.fwd(KY, 0, 1, function (r) { return 'ডাটাবেজে ' + r[0] + ' কী?'; }, t);
    T.rev(KY, 0, 1, function (r) { return '“' + r[1] + '” — এটি কোন কি?'; }, t);
    var MI = T.table(`
ER ডায়াগ্রামে সত্তা (entity)|আয়তক্ষেত্র
ER ডায়াগ্রামে বৈশিষ্ট্য (attribute)|উপবৃত্ত
ER ডায়াগ্রামে সম্পর্ক (relationship)|রম্বস
ER ডায়াগ্রামে বহুমানবিশিষ্ট বৈশিষ্ট্য|দুই রেখার উপবৃত্ত
ER ডায়াগ্রামে উৎপন্ন (derived) বৈশিষ্ট্য|ড্যাশ রেখার উপবৃত্ত
ER ডায়াগ্রামে দুর্বল সত্তা (weak entity)|দুই রেখার আয়তক্ষেত্র
`);
    T.fwd(MI, 0, 1, function (r) { return r[0] + ' কোন প্রতীকে আঁকা হয়?'; }, t);
    list([
      ['ACID-এর “A” কী বোঝায়?', 'Atomicity', ['Accuracy', 'Availability', 'Authorization'], 'হয় পুরো লেনদেন, নয় কিছুই না।'],
      ['ACID-এর “C” কী বোঝায়?', 'Consistency', ['Concurrency', 'Confidentiality', 'Commit']],
      ['ACID-এর “I” কী বোঝায়?', 'Isolation', ['Integrity', 'Indexing', 'Insertion']],
      ['ACID-এর “D” কী বোঝায়?', 'Durability', ['Distribution', 'Dependency', 'Deletion'], 'COMMIT হওয়া তথ্য বিদ্যুৎ গেলেও হারায় না।'],
      ['রিলেশনাল ডাটাবেজ মডেলের প্রবক্তা কে?', 'ই. এফ. কড', ['পিটার চেন', 'জেমস মার্টিন', 'চার্লস ব্যাবেজ'], '১৯৭০, IBM।'],
      ['ER মডেলের প্রবক্তা কে?', 'পিটার চেন', ['ই. এফ. কড', 'রেমন্ড বয়েস', 'ল্যারি এলিসন'], '১৯৭৬।'],
      ['দুই টেবিলে কেবল মিলে যাওয়া সারি দেয় কোন JOIN?', 'INNER JOIN', ['LEFT JOIN', 'FULL JOIN', 'CROSS JOIN']],
      ['বাঁ টেবিলের সব সারি এবং ডানের মিলে যাওয়া সারি দেয় কোন JOIN?', 'LEFT JOIN', ['INNER JOIN', 'RIGHT JOIN', 'CROSS JOIN'], 'ডানে মিল না থাকলে সেখানে NULL বসে।'],
      ['পুনরাবৃত্ত মান বাদ দিয়ে ফল দেখাতে কোন শব্দ ব্যবহৃত হয়?', 'DISTINCT', ['UNIQUE', 'GROUP', 'DIFFERENT']],
      ['SELECT-এর ফল সাজাতে কোন ক্লজ ব্যবহৃত হয়?', 'ORDER BY', ['GROUP BY', 'SORT BY', 'ARRANGE BY'], 'ডিফল্ট ক্রম ASC।'],
      ['ORDER BY-এর ডিফল্ট ক্রম কোনটি?', 'ASC (ছোট থেকে বড়)', ['DESC (বড় থেকে ছোট)', 'এলোমেলো', 'ইনসার্ট করার ক্রম']],
      ['সমষ্টি ফাংশনের ফল দিয়ে গ্রুপ ছাঁকতে কোন ক্লজ?', 'HAVING', ['WHERE', 'ORDER BY', 'LIMIT']],
      ['গ্রুপ তৈরির আগে সারি ছাঁকতে কোন ক্লজ?', 'WHERE', ['HAVING', 'GROUP BY', 'ORDER BY']],
      ['SELECT কোয়েরির ক্লজগুলোর সঠিক লেখার ক্রম কোনটি?', 'SELECT → FROM → WHERE → GROUP BY → HAVING → ORDER BY', ['SELECT → WHERE → FROM → GROUP BY → ORDER BY → HAVING', 'SELECT → FROM → GROUP BY → WHERE → HAVING → ORDER BY', 'SELECT → FROM → WHERE → ORDER BY → GROUP BY → HAVING']],
      ['সংরক্ষিত কোয়েরি, যা ভার্চুয়াল টেবিলের মতো কাজ করে, তাকে কী বলে?', 'ভিউ (View)', ['ইনডেক্স', 'ট্রিগার', 'কার্সর']],
      ['টেবিলে দ্রুত খোঁজার জন্য কী তৈরি করা হয়?', 'ইনডেক্স', ['ভিউ', 'ট্রিগার', 'স্কিমা']],
      ['টেবিলে INSERT/UPDATE হলে স্বয়ংক্রিয়ভাবে চলা প্রক্রিয়াকে কী বলে?', 'ট্রিগার', ['ভিউ', 'ইনডেক্স', 'সিকোয়েন্স']],
      ['ডাটাবেজের সামগ্রিক কাঠামোর বর্ণনাকে কী বলে?', 'স্কিমা', ['ইনস্ট্যান্স', 'টাপল', 'ডোমেইন'], 'কোনো মুহূর্তের প্রকৃত তথ্য হলো ইনস্ট্যান্স।'],
      ['কোনটি RDBMS সফটওয়্যার নয়?', 'MongoDB', ['MySQL', 'Oracle', 'PostgreSQL'], 'MongoDB একটি NoSQL (ডকুমেন্ট) ডাটাবেজ।'],
      ['টেবিলের একটি সারিকে আর কী বলে?', 'টাপল (রেকর্ড)', ['অ্যাট্রিবিউট', 'ডোমেইন', 'ডিগ্রি']],
      ['টেবিলের একটি কলামকে আর কী বলে?', 'অ্যাট্রিবিউট (ফিল্ড)', ['টাপল', 'কার্ডিনালিটি', 'রেকর্ড']],
      ["UPDATE student SET gpa = 4.00; লিখলে (WHERE ছাড়া) কী হবে?", 'সব সারির gpa 4.00 হয়ে যাবে', ['কেবল প্রথম সারি বদলাবে', 'ত্রুটি দেখাবে', 'কিছুই বদলাবে না'], 'WHERE না দিলে UPDATE/DELETE সব সারিতে কাজ করে।'],
      ['NULL মানের সারি খুঁজতে সঠিক শর্ত কোনটি?', 'WHERE phone IS NULL', ['WHERE phone = NULL', 'WHERE phone == NULL', "WHERE phone = 'NULL'"]],
      ['কোনটি DELETE ও TRUNCATE-এর সঠিক পার্থক্য?', 'DELETE-এ WHERE দেওয়া যায় ও ROLLBACK সম্ভব; TRUNCATE সব সারি মোছে (DDL)', ['দুটোই টেবিলের কাঠামো মুছে ফেলে', 'TRUNCATE-এ WHERE দেওয়া যায়', 'DELETE হলো DDL কমান্ড']]
    ], t);
  });

  /* ================= নেটওয়ার্কিং ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim, list = X.list;
    var t = 'নেটওয়ার্কিং';
    var PT = T.table(`
FTP (ডেটা)|20
FTP (নিয়ন্ত্রণ)|21
SSH|22
Telnet|23
SMTP|25
DNS|53
DHCP (সার্ভার)|67
DHCP (ক্লায়েন্ট)|68
TFTP|69
HTTP|80
POP3|110
NTP|123
IMAP|143
SNMP|161
LDAP|389
HTTPS|443
MySQL|3306
RDP (রিমোট ডেস্কটপ)|3389
`);
    T.fwd(PT, 0, 1, function (r) { return r[0] + ' কোন ডিফল্ট পোর্ট নম্বর ব্যবহার করে?'; }, t, function (r) { return r[0] + ' = পোর্ট ' + r[1] + '।'; });
    T.rev(PT, 0, 1, function (r) { return 'পোর্ট ' + r[1] + ' সাধারণত কোন প্রোটোকলের?'; }, t, function (r) { return 'পোর্ট ' + r[1] + ' = ' + r[0] + '।'; });
    var LY = T.table(`
রাউটার|নেটওয়ার্ক (৩য়)
সুইচ|ডেটা লিংক (২য়)
ব্রিজ|ডেটা লিংক (২য়)
হাব|ফিজিক্যাল (১ম)
রিপিটার|ফিজিক্যাল (১ম)
MAC ঠিকানা|ডেটা লিংক (২য়)
IP ঠিকানা|নেটওয়ার্ক (৩য়)
ICMP|নেটওয়ার্ক (৩য়)
TCP|ট্রান্সপোর্ট (৪র্থ)
UDP|ট্রান্সপোর্ট (৪র্থ)
HTTP|অ্যাপ্লিকেশন (৭ম)
FTP|অ্যাপ্লিকেশন (৭ম)
SMTP|অ্যাপ্লিকেশন (৭ম)
DNS|অ্যাপ্লিকেশন (৭ম)
এনক্রিপশন ও ডেটা সংকোচন|প্রেজেন্টেশন (৬ষ্ঠ)
ASCII, JPEG-এর মতো ডেটা-রূপ রূপান্তর|প্রেজেন্টেশন (৬ষ্ঠ)
সংযোগ (সেশন) শুরু, বজায় রাখা ও শেষ করা|সেশন (৫ম)
বিট, ভোল্টেজ ও তারের সংকেত|ফিজিক্যাল (১ম)
ফ্রেম তৈরি ও ত্রুটি শনাক্তকরণ|ডেটা লিংক (২য়)
পথ নির্ধারণ (রাউটিং)|নেটওয়ার্ক (৩য়)
প্রান্ত থেকে প্রান্তে নির্ভরযোগ্য পৌঁছানো ও প্রবাহ নিয়ন্ত্রণ|ট্রান্সপোর্ট (৪র্থ)
ডেটার একক “সেগমেন্ট”|ট্রান্সপোর্ট (৪র্থ)
ডেটার একক “প্যাকেট”|নেটওয়ার্ক (৩য়)
ডেটার একক “ফ্রেম”|ডেটা লিংক (২য়)
`);
    T.fwd(LY, 0, 1, function (r) { return 'OSI মডেলে “' + r[0] + '” কোন স্তরের সঙ্গে যুক্ত?'; }, t, function (r) { return r[0] + ' → ' + r[1] + ' স্তর।'; });
    var LN = ['Physical', 'Data Link', 'Network', 'Transport', 'Session', 'Presentation', 'Application'], BN = ['১ম', '২য়', '৩য়', '৪র্থ', '৫ম', '৬ষ্ঠ', '৭ম'];
    LN.forEach(function (nm, i) {
      opt('OSI মডেলের নিচ থেকে ' + BN[i] + ' স্তর কোনটি?', nm, LN.filter(function (x) { return x !== nm; }).sort(function (a, b) { return Math.abs(LN.indexOf(a) - i) - Math.abs(LN.indexOf(b) - i); }), t, 'নিচ থেকে: Physical, Data Link, Network, Transport, Session, Presentation, Application।');
      opt('OSI মডেলের ওপর থেকে ' + BN[6 - i] + ' স্তর কোনটি?', nm, LN.filter(function (x) { return x !== nm; }).sort(function (a, b) { return Math.abs(LN.indexOf(a) - i) - Math.abs(LN.indexOf(b) - i); }), t, 'ওপর থেকে: Application, Presentation, Session, Transport, Network, Data Link, Physical।');
    });
    range(4, 30).forEach(function (n) {
      num(n + 'টি কম্পিউটার মেশ টপোলজিতে যুক্ত করতে কয়টি সংযোগ (তার) লাগবে?', n * (n - 1) / 2, t, 'n(n − 1)/2 = ' + n + ' × ' + (n - 1) + ' ÷ 2 = ' + (n * (n - 1) / 2) + '।', [n * (n - 1), n, n - 1]);
      if (n % 2 === 0) num(n + 'টি কম্পিউটারের মেশ টপোলজিতে প্রতিটি কম্পিউটারে কয়টি পোর্ট লাগবে?', n - 1, t, 'প্রত্যেকে বাকি সবার সঙ্গে যুক্ত: n − 1 = ' + (n - 1) + '।', [n, n * (n - 1) / 2, n - 2]);
      if (n % 3 === 0) num(n + 'টি কম্পিউটার স্টার টপোলজিতে একটি সুইচে যুক্ত করতে কয়টি তার লাগবে?', n, t, 'প্রতিটি কম্পিউটার থেকে কেন্দ্রে একটি করে: ' + n + '।', [n - 1, n * (n - 1) / 2, n + 1]);
    });
    for (var d = 0; d < 50; d++) {
      var sp = T.pick([1, 2, 4, 5, 8, 10, 16, 20, 25, 40, 50, 100]), sz = T.pick([5, 10, 20, 25, 40, 50, 100, 200, 250, 500]), sec = r2(sz * 8 / sp);
      if (d % 2) num(sp + ' Mbps গতির সংযোগে ' + sz + ' MB ফাইল নামাতে আদর্শ অবস্থায় কত সেকেন্ড লাগবে? (1 বাইট = 8 বিট)', sec, t, sz + ' MB = ' + (sz * 8) + ' Mb; ' + (sz * 8) + ' ÷ ' + sp + ' = ' + sec + ' সেকেন্ড।', [r2(sz / sp), r2(sz * sp / 8), r2(sec * 2)], ' সেকেন্ড');
      else num(sp * 8 + ' Mbps গতি সমান কত MBps (মেগাবাইট প্রতি সেকেন্ড)?', sp, t, '8 বিট = 1 বাইট: ' + (sp * 8) + ' ÷ 8 = ' + sp + ' MBps।', [sp * 64, sp * 8, sp * 2]);
    }
    var AB = T.table(`
OSI|Open Systems Interconnection
TCP|Transmission Control Protocol
UDP|User Datagram Protocol
IP|Internet Protocol
ARP|Address Resolution Protocol
ICMP|Internet Control Message Protocol
DHCP|Dynamic Host Configuration Protocol
DNS|Domain Name System
NAT|Network Address Translation
SNMP|Simple Network Management Protocol
SMTP|Simple Mail Transfer Protocol
IMAP|Internet Message Access Protocol
POP3|Post Office Protocol version 3
FTP|File Transfer Protocol
TFTP|Trivial File Transfer Protocol
NTP|Network Time Protocol
SSH|Secure Shell
MAC|Media Access Control
CSMA/CD|Carrier Sense Multiple Access with Collision Detection
CSMA/CA|Carrier Sense Multiple Access with Collision Avoidance
VLAN|Virtual Local Area Network
WLAN|Wireless Local Area Network
UTP|Unshielded Twisted Pair
STP|Shielded Twisted Pair
CIDR|Classless Inter-Domain Routing
APIPA|Automatic Private IP Addressing
IEEE|Institute of Electrical and Electronics Engineers
ARPANET|Advanced Research Projects Agency Network
ISP|Internet Service Provider
NIC|Network Interface Card
`);
    T.fwd(AB, 0, 1, function (r) { return r[0] + '-এর পূর্ণরূপ কী?'; }, t);
    T.rev(AB, 0, 1, function (r) { return '“' + r[1] + '”-এর সংক্ষিপ্ত রূপ কোনটি?'; }, t);
    var NT = T.table(`
IEEE 802.3|ইথারনেট (তারযুক্ত LAN)
IEEE 802.11|ওয়াই-ফাই (তারহীন LAN)
IEEE 802.15.1|ব্লুটুথ
IEEE 802.16|ওয়াইম্যাক্স
IEEE 802.5|টোকেন রিং
`);
    T.fwd(NT, 0, 1, function (r) { return r[0] + ' মান কোন প্রযুক্তির?'; }, t);
    T.rev(NT, 0, 1, function (r) { return r[1] + ' কোন IEEE মান অনুসরণ করে?'; }, t);
    var TM = T.table(`
রেডিও সম্প্রচার|সিমপ্লেক্স
টেলিভিশন সম্প্রচার|সিমপ্লেক্স
কীবোর্ড থেকে CPU-তে তথ্য|সিমপ্লেক্স
ওয়াকি-টকি|হাফ-ডুপ্লেক্স
মোবাইল ফোনে কথা বলা|ফুল-ডুপ্লেক্স
টেলিফোনে কথা বলা|ফুল-ডুপ্লেক্স
`);
    T.fwd(TM, 0, 1, function (r) { return r[0] + ' কোন ট্রান্সমিশন মোডের উদাহরণ?'; }, t, function (r) { return 'সিমপ্লেক্স এক দিকে; হাফ-ডুপ্লেক্স দুই দিকে পালাক্রমে; ফুল-ডুপ্লেক্স একসঙ্গে দুই দিকে।'; });
    list([
      ['UTP ক্যাবলের সংযোগে কোন কানেক্টর ব্যবহৃত হয়?', 'RJ-45', ['RJ-11', 'BNC', 'VGA']],
      ['টেলিফোন লাইনে কোন কানেক্টর ব্যবহৃত হয়?', 'RJ-11', ['RJ-45', 'BNC', 'HDMI']],
      ['কোঅ্যাক্সিয়াল ক্যাবলে কোন কানেক্টর ব্যবহৃত হয়?', 'BNC', ['RJ-45', 'RJ-11', 'USB']],
      ['কোন মাধ্যমে আলোর পূর্ণ অভ্যন্তরীণ প্রতিফলন কাজে লাগানো হয়?', 'অপটিক্যাল ফাইবার', ['কোঅ্যাক্সিয়াল ক্যাবল', 'টুইস্টেড পেয়ার', 'মাইক্রোওয়েভ']],
      ['ইথারনেটে সংঘর্ষ (collision) সামলাতে কোন পদ্ধতি ব্যবহৃত হয়?', 'CSMA/CD', ['CSMA/CA', 'টোকেন পাসিং', 'পোলিং'], 'ওয়াই-ফাই ব্যবহার করে CSMA/CA।'],
      ['ওয়াই-ফাই নেটওয়ার্কে সংঘর্ষ এড়াতে কোন পদ্ধতি ব্যবহৃত হয়?', 'CSMA/CA', ['CSMA/CD', 'ALOHA', 'টোকেন রিং']],
      ['TCP সংযোগ স্থাপনের ধাপগুলোর সঠিক ক্রম কোনটি?', 'SYN → SYN-ACK → ACK', ['ACK → SYN → SYN-ACK', 'SYN → ACK → FIN', 'SYN-ACK → SYN → ACK']],
      ['ping কমান্ড কোন প্রোটোকল ব্যবহার করে?', 'ICMP', ['TCP', 'ARP', 'SMTP']],
      ['IP ঠিকানা থেকে MAC ঠিকানা বের করে কোন প্রোটোকল?', 'ARP', ['RARP', 'DNS', 'DHCP']],
      ['কোন প্রোটোকল স্বয়ংক্রিয়ভাবে যন্ত্রকে IP ঠিকানা দেয়?', 'DHCP', ['DNS', 'ARP', 'NAT']],
      ['প্রাইভেট IP-কে পাবলিক IP-তে রূপান্তর করে কোনটি?', 'NAT', ['DNS', 'DHCP', 'ARP']],
      ['মেইলবক্স থেকে ই-মেইল নামিয়ে আনতে কোন প্রোটোকল?', 'POP3', ['SMTP', 'SNMP', 'FTP'], 'IMAP-ও আনতে পারে; পাঠায় SMTP।'],
      ['ইন্টারনেটের সূচনা কোন নেটওয়ার্ক থেকে?', 'ARPANET', ['NSFNET', 'Ethernet', 'Usenet'], '১৯৬৯ সালে যুক্তরাষ্ট্রে।'],
      ['TCP/IP মডেলে কয়টি স্তর?', '৪টি', ['৭টি', '৫টি', '৩টি']],
      ['বড় নেটওয়ার্কে ভিন্ন প্রোটোকলের দুটি নেটওয়ার্ক যুক্ত করে কোন যন্ত্র?', 'গেটওয়ে', ['হাব', 'রিপিটার', 'সুইচ']],
      ['ডিজিটাল সংকেতকে অ্যানালগে ও অ্যানালগকে ডিজিটালে রূপান্তর করে কোন যন্ত্র?', 'মডেম', ['রাউটার', 'হাব', 'রিপিটার']],
      ['দুর্বল হয়ে যাওয়া সংকেত পুনরায় শক্তিশালী করে কোন যন্ত্র?', 'রিপিটার', ['ব্রিজ', 'গেটওয়ে', 'মডেম']],
      ['কোন টপোলজিতে প্রধান তারটি কাটা পড়লে পুরো নেটওয়ার্ক অচল হয়?', 'বাস', ['স্টার', 'মেশ', 'ট্রি']],
      ['কোন টপোলজিতে টোকেন পাসিং পদ্ধতি ব্যবহৃত হয়?', 'রিং', ['বাস', 'স্টার', 'মেশ']],
      ['সবচেয়ে নির্ভরযোগ্য কিন্তু সবচেয়ে ব্যয়বহুল টপোলজি কোনটি?', 'মেশ', ['বাস', 'স্টার', 'রিং']],
      ['একটি ভবন বা ক্যাম্পাসের ভেতরের নেটওয়ার্ক কোনটি?', 'LAN', ['MAN', 'WAN', 'PAN']],
      ['ব্লুটুথ দিয়ে তৈরি ব্যক্তিগত নেটওয়ার্ক কোনটি?', 'PAN', ['LAN', 'MAN', 'WAN']],
      ['একটি শহরজুড়ে বিস্তৃত নেটওয়ার্ক কোনটি?', 'MAN', ['LAN', 'PAN', 'SAN']],
      ['MAC ঠিকানা কত বিটের?', '৪৮ বিট', ['৩২ বিট', '৬৪ বিট', '১২৮ বিট']],
      ['পোর্ট নম্বর কত বিটের?', '১৬ বিট', ['৮ বিট', '৩২ বিট', '৪৮ বিট'], 'তাই পোর্ট 0 থেকে 65535।']
    ], t);
  });

  /* ================= IP ও সাবনেটিং ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim, list = X.list;
    var t = 'সাবনেটিং';
    function ip(n) { return [n >>> 24, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join('.'); }
    function mask(p) { return p === 0 ? 0 : (0xFFFFFFFF << (32 - p)) >>> 0; }
    function net(a, p) { return (a & mask(p)) >>> 0; }
    function bc(a, p) { return (net(a, p) | (~mask(p) >>> 0)) >>> 0; }
    function cls(o) { return o < 128 ? 'A' : o < 192 ? 'B' : o < 224 ? 'C' : o < 240 ? 'D' : 'E'; }
    for (var i = 0; i < 160; i++) {
      var o1 = T.pick([T.int(1, 126), T.int(128, 191), T.int(192, 223), 10, 172, 192]);
      if (o1 === 127) o1 = 126;
      var c = cls(o1), pmin = c === 'A' ? 8 : c === 'B' ? 16 : 24, p = T.int(Math.max(pmin, 20), 30);
      if (T.r() < 0.25) p = T.int(pmin, 30);
      var a = ((o1 << 24) >>> 0) + (T.int(0, 255) << 16) + (T.int(0, 255) << 8) + T.int(1, 254);
      a = a >>> 0;
      var N = net(a, p), B = bc(a, p), hosts = Math.pow(2, 32 - p) - 2, A = ip(a) + '/' + p, kind = i % 5;
      var Nm = net(a, Math.max(p - 1, 1)), Np = net(a, Math.min(p + 1, 31)), zero = ip((a & 0xFFFFFF00) >>> 0);
      if (kind === 0) opt(A + ' ঠিকানার নেটওয়ার্ক ঠিকানা কোনটি?', ip(N), [ip(Nm), ip(Np), ip(B), zero, ip(N + 1)], t, 'মাস্ক ' + ip(mask(p)) + '; ঠিকানা AND মাস্ক = ' + ip(N) + '।');
      else if (kind === 1) opt(A + ' ঠিকানার ব্রডকাস্ট ঠিকানা কোনটি?', ip(B), [ip(bc(a, Math.max(p - 1, 1))), ip(bc(a, Math.min(p + 1, 31))), ip(N), ip(B - 1), ip((a | 255) >>> 0)], t, 'সাবনেটের শেষ ঠিকানা (হোস্ট বিট সব 1): ' + ip(B) + '।');
      else if (kind === 2) opt(A + ' সাবনেটের প্রথম ব্যবহারযোগ্য হোস্ট কোনটি?', ip(N + 1), [ip(N), ip(Nm + 1), ip(Np + 1), ip(B - 1)], t, 'নেটওয়ার্ক ঠিকানা ' + ip(N) + ' + 1 = ' + ip(N + 1) + '।');
      else if (kind === 3) opt(A + ' সাবনেটের শেষ ব্যবহারযোগ্য হোস্ট কোনটি?', ip(B - 1), [ip(B), ip(bc(a, Math.max(p - 1, 1)) - 1), ip(N + 1), ip(bc(a, Math.min(p + 1, 31)) - 1)], t, 'ব্রডকাস্ট ' + ip(B) + ' − 1 = ' + ip(B - 1) + '।');
      else num(A + ' সাবনেটে কয়টি ব্যবহারযোগ্য হোস্ট পাওয়া যাবে?', hosts, t, 'হোস্ট বিট 32 − ' + p + ' = ' + (32 - p) + '; 2^' + (32 - p) + ' − 2 = ' + hosts + '।', [hosts + 2, hosts * 2 + 2, (hosts + 2) / 2 - 2]);
    }
    for (var p2 = 8; p2 <= 30; p2++) {
      var mk = ip(mask(p2)), h = Math.pow(2, 32 - p2) - 2;
      opt('/' + p2 + ' প্রিফিক্সের সাবনেট মাস্ক কোনটি?', mk, [ip(mask(p2 - 1)), ip(mask(p2 + 1)), ip(mask(p2 + 2)), ip(mask(p2 - 2))], t, 'বাঁ থেকে ' + p2 + 'টি 1: ' + mk + '।');
      opt('সাবনেট মাস্ক ' + mk + ' এর CIDR প্রিফিক্স কোনটি?', '/' + p2, ['/' + (p2 - 1), '/' + (p2 + 1), '/' + (p2 + 2), '/' + (p2 - 2)], t, 'মাস্কে মোট 1-এর সংখ্যা ' + p2 + '।');
      if (p2 >= 16) num('সাবনেট মাস্ক ' + mk + ' হলে প্রতিটি সাবনেটে কয়টি ব্যবহারযোগ্য হোস্ট?', h, t, 'হোস্ট বিট ' + (32 - p2) + '; 2^' + (32 - p2) + ' − 2 = ' + h + '।', [h + 2, (h + 2) * 2 - 2, (h + 2) / 2 - 2]);
    }
    [128, 192, 224, 240, 248, 252].forEach(function (m) {
      num('মাস্কের শেষ অক্টেট ' + m + ' হলে প্রতিটি সাবনেটের ব্লকের আকার কত?', 256 - m, t, '256 − ' + m + ' = ' + (256 - m) + '।', [m, 255 - m, (256 - m) * 2]);
    });
    lim(range(2, 4000), 70).forEach(function (H) {
      var hb = 0; while (Math.pow(2, hb) - 2 < H) hb++;
      var pf = 32 - hb;
      opt('প্রতিটি সাবনেটে কমপক্ষে ' + H + 'টি হোস্ট লাগবে। এই শর্তে সবচেয়ে বড় (সবচেয়ে বেশি সাবনেট দেয়) প্রিফিক্স কোনটি?', '/' + pf, ['/' + (pf + 1), '/' + (pf - 1), '/' + (pf + 2), '/' + (pf - 2)], t, '2^' + hb + ' − 2 = ' + (Math.pow(2, hb) - 2) + ' ≥ ' + H + ' কিন্তু 2^' + (hb - 1) + ' − 2 = ' + (Math.pow(2, hb - 1) - 2) + ' যথেষ্ট নয়; প্রিফিক্স 32 − ' + hb + ' = /' + pf + '।');
    });
    lim(range(2, 64), 40).forEach(function (S) {
      var sb = 0; while (Math.pow(2, sb) < S) sb++;
      if (24 + sb > 30) return;
      opt('একটি C শ্রেণির নেটওয়ার্ককে কমপক্ষে ' + S + 'টি সাবনেটে ভাগ করতে কোন মাস্ক লাগবে?', ip(mask(24 + sb)), [ip(mask(24 + sb + 1)), ip(mask(24 + sb - 1)), ip(mask(16 + sb)), ip(mask(24 + sb + 2))], t, '2^' + sb + ' = ' + Math.pow(2, sb) + ' ≥ ' + S + ' → ' + sb + ' বিট ধার → /' + (24 + sb) + ' = ' + ip(mask(24 + sb)) + '।');
    });
    lim(range(2, 1000), 30).forEach(function (S) {
      var sb = 0; while (Math.pow(2, sb) < S) sb++;
      if (16 + sb > 30) return;
      opt('একটি B শ্রেণির নেটওয়ার্ককে কমপক্ষে ' + S + 'টি সাবনেটে ভাগ করতে কোন প্রিফিক্স লাগবে?', '/' + (16 + sb), ['/' + (16 + sb + 1), '/' + (16 + sb - 1), '/' + (24 + sb > 30 ? 30 : 24 + sb), '/' + (16 + sb + 2)], t, '2^' + sb + ' ≥ ' + S + ' → /16 + ' + sb + ' = /' + (16 + sb) + '।');
    });
    range(25, 30).forEach(function (pp) { num('একটি C শ্রেণির নেটওয়ার্কে /' + pp + ' প্রিফিক্স ব্যবহার করলে কয়টি সাবনেট পাওয়া যাবে?', Math.pow(2, pp - 24), t, 'ধার করা বিট ' + (pp - 24) + ' → 2^' + (pp - 24) + ' = ' + Math.pow(2, pp - 24) + '।', [Math.pow(2, 32 - pp), Math.pow(2, pp - 24) - 2, pp - 24]); });
    range(17, 24).forEach(function (pp) { num('একটি B শ্রেণির নেটওয়ার্কে /' + pp + ' প্রিফিক্স ব্যবহার করলে কয়টি সাবনেট পাওয়া যাবে?', Math.pow(2, pp - 16), t, 'ধার করা বিট ' + (pp - 16) + ' → 2^' + (pp - 16) + ' = ' + Math.pow(2, pp - 16) + '।', [Math.pow(2, pp - 16) - 2, Math.pow(2, 32 - pp) - 2, pp - 16]); });
    var CL = ['A', 'B', 'C', 'D', 'E'];
    lim(range(1, 255).filter(function (x) { return x !== 127; }), 60).forEach(function (o) {
      var c = cls(o), q = o + '.' + T.int(0, 255) + '.' + T.int(0, 255) + '.' + T.int(1, 254);
      opt('IP ঠিকানা ' + q + ' কোন শ্রেণির?', c, T.shuffle(CL.filter(function (x) { return x !== c; })), t, 'প্রথম অক্টেট ' + o + ': A 1–126, B 128–191, C 192–223, D 224–239, E 240–255।');
    });
    function rnd() { return T.int(0, 255); }
    function priv() { var k = T.int(0, 2); return k === 0 ? '10.' + rnd() + '.' + rnd() + '.' + T.int(1, 254) : k === 1 ? '172.' + T.int(16, 31) + '.' + rnd() + '.' + T.int(1, 254) : '192.168.' + rnd() + '.' + T.int(1, 254); }
    function pub() { var k = T.int(0, 6); return ['172.' + T.int(32, 40) + '.', '172.' + T.int(1, 15) + '.', '192.169.', '192.167.', '11.' + rnd() + '.', '9.' + rnd() + '.', '173.16.'][k] + rnd() + '.' + T.int(1, 254); }
    for (var pv = 0; pv < 50; pv++) {
      if (pv % 2) opt('নিচের কোনটি প্রাইভেট IP ঠিকানা?', priv(), [pub(), pub(), pub(), pub()], t, 'প্রাইভেট পরিসর: 10.0.0.0/8, 172.16.0.0–172.31.255.255, 192.168.0.0/16।');
      else opt('নিচের কোনটি প্রাইভেট IP ঠিকানা নয়?', pub(), [priv(), priv(), priv(), priv()], t, 'প্রাইভেট পরিসর: 10.0.0.0/8, 172.16.0.0–172.31.255.255, 192.168.0.0/16।');
    }
    // IPv6 সংক্ষেপ
    function h4(x) { return pad(x.toString(16), 4); }
    function runs(g) { var r = [], s = -1; for (var i = 0; i <= 8; i++) { if (i < 8 && g[i] === 0) { if (s < 0) s = i; } else if (s >= 0) { r.push([s, i - s]); s = -1; } } return r; }
    function comp(g, strip, pick) {
      var s = g.map(function (x) { return strip ? x.toString(16) : h4(x); }), R = runs(g).filter(function (x) { return x[1] >= (pick === 'one' ? 1 : 2); });
      if (!R.length) return s.join(':');
      var best = pick === 'short' ? R.reduce(function (a, b) { return b[1] < a[1] ? b : a; }) : R.reduce(function (a, b) { return b[1] > a[1] ? b : a; });
      return s.slice(0, best[0]).join(':') + '::' + s.slice(best[0] + best[1]).join(':');
    }
    var seen6 = {};
    for (var v = 0; v < 70; v++) {
      var g = []; for (var j = 0; j < 8; j++) g.push(T.r() < 0.45 ? 0 : T.pick([T.int(1, 15), T.int(16, 255), T.int(256, 4095), T.int(4096, 65535)]));
      if (v % 4 === 0) { g[0] = 0x2001; g[1] = 0xdb8; }
      var R = runs(g).filter(function (x) { return x[1] >= 2; });
      if (!R.length) continue;
      var full = g.map(h4).join(':'); if (seen6[full]) continue; seen6[full] = 1;
      var ans = comp(g, true), lens = R.map(function (x) { return x[1]; });
      if (R.length > 1 && lens.filter(function (x) { return x === Math.max.apply(null, lens); }).length > 1) continue; // সমান দৈর্ঘ্যের দুই দল: এড়িয়ে যাই
      var both = R.length > 1 ? (function () { var s = g.map(function (x) { return x.toString(16); }), out = [], i = 0; R.forEach(function (r) { out = out.concat(s.slice(i, r[0])); out.push(''); i = r[0] + r[1]; }); out = out.concat(s.slice(i)); return out.join(':').replace(/:{3,}/g, '::'); })() : null;
      var trail = g.map(function (x) { var s = h4(x).replace(/0+$/, ''); return s || '0'; }).join(':');
      opt('IPv6 ঠিকানা ' + full + ' এর সবচেয়ে সংক্ষিপ্ত সঠিক রূপ কোনটি?', ans, [both, comp(g, false), R.length > 1 ? comp(g, true, 'short') : null, trail, g.map(function (x) { return x.toString(16); }).filter(function (x, i) { return x !== '0'; }).join(':')], t,
        'প্রতিটি দলের শুরুর শূন্য বাদ; পরপর শূন্য-দলের সবচেয়ে লম্বা অংশ একবারই :: দিয়ে।');
    }
    list([
      ['IPv6 ঠিকানায় কয়টি দল (group) থাকে?', '৮টি', ['৪টি', '৬টি', '১৬টি'], 'প্রতিটি দল ১৬ বিট: 8 × 16 = 128।'],
      ['IPv6-এর লুপব্যাক ঠিকানা কোনটি?', '::1', ['127.0.0.1', 'fe80::', '::']],
      ['IPv6-এ কোন ধরনের ঠিকানা নেই?', 'ব্রডকাস্ট', ['ইউনিকাস্ট', 'মাল্টিকাস্ট', 'এনিকাস্ট']],
      ['লুপব্যাক পরীক্ষার জন্য সংরক্ষিত IPv4 ঠিকানা কোনটি?', '127.0.0.1', ['0.0.0.0', '255.255.255.255', '169.254.0.1']],
      ['DHCP সার্ভার না পেলে Windows কম্পিউটার কোন পরিসরের ঠিকানা নেয়?', '169.254.x.x', ['10.x.x.x', '127.x.x.x', '192.168.x.x'], 'APIPA।'],
      ['D শ্রেণির IP ঠিকানা কী কাজে ব্যবহৃত হয়?', 'মাল্টিকাস্ট', ['পরীক্ষামূলক', 'বড় নেটওয়ার্ক', 'লুপব্যাক']],
      ['E শ্রেণির IP ঠিকানা কী কাজে সংরক্ষিত?', 'পরীক্ষামূলক (গবেষণা)', ['মাল্টিকাস্ট', 'প্রাইভেট নেটওয়ার্ক', 'লুপব্যাক']],
      ['A শ্রেণির ডিফল্ট সাবনেট মাস্ক কোনটি?', '255.0.0.0', ['255.255.0.0', '255.255.255.0', '255.255.255.255']],
      ['B শ্রেণির ডিফল্ট সাবনেট মাস্ক কোনটি?', '255.255.0.0', ['255.0.0.0', '255.255.255.0', '255.255.255.128']],
      ['দুই রাউটারের পয়েন্ট-টু-পয়েন্ট সংযোগে কোন প্রিফিক্স সবচেয়ে উপযুক্ত?', '/30', ['/24', '/28', '/16'], 'ঠিক ২টি ব্যবহারযোগ্য ঠিকানা।']
    ], t);
  });

  /* ================= ওয়েব প্রযুক্তি ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim, list = X.list;
    var t = 'ওয়েব প্রযুক্তি';
    var HS = T.table(`
200|OK — অনুরোধ সফল
201|Created — নতুন রিসোর্স তৈরি হয়েছে
204|No Content — সফল, কিন্তু ফেরত দেওয়ার কিছু নেই
301|Moved Permanently — স্থায়ীভাবে অন্য ঠিকানায় সরানো
302|Found — অস্থায়ীভাবে অন্য ঠিকানায়
304|Not Modified — ক্যাশের কপিই চলবে
400|Bad Request — অনুরোধ ত্রুটিপূর্ণ
401|Unauthorized — পরিচয় যাচাই (লগইন) লাগবে
403|Forbidden — অনুমতি নেই
404|Not Found — পাতা পাওয়া যায়নি
405|Method Not Allowed — এই পদ্ধতি চলবে না
429|Too Many Requests — অল্প সময়ে অতিরিক্ত অনুরোধ
500|Internal Server Error — সার্ভারের অভ্যন্তরীণ ত্রুটি
502|Bad Gateway — মধ্যবর্তী সার্ভার ভুল সাড়া পেয়েছে
503|Service Unavailable — সার্ভার ব্যস্ত বা রক্ষণাবেক্ষণে
504|Gateway Timeout — মধ্যবর্তী সার্ভার সময়মতো সাড়া পায়নি
`);
    T.fwd(HS, 0, 1, function (r) { return 'HTTP স্ট্যাটাস কোড ' + r[0] + ' কী নির্দেশ করে?'; }, t, function () { return '2xx সফল, 3xx অন্য ঠিকানায়, 4xx ক্লায়েন্টের ভুল, 5xx সার্ভারের ভুল।'; });
    T.rev(HS, 0, 1, function (r) { return '“' + r[1] + '” — কোন HTTP স্ট্যাটাস কোড?'; }, t);
    var TG = T.table(`
<a>|হাইপারলিংক তৈরি
<img>|ছবি দেখানো
<p>|অনুচ্ছেদ
<br>|লাইন ভাঙা
<hr>|আনুভূমিক রেখা
<h1>|সবচেয়ে বড় শিরোনাম
<h6>|সবচেয়ে ছোট শিরোনাম
<b>|মোটা (bold) লেখা
<i>|বাঁকা (italic) লেখা
<u>|লেখার নিচে দাগ
<ul>|বিন্দুযুক্ত (unordered) তালিকা
<ol>|সংখ্যাযুক্ত (ordered) তালিকা
<li>|তালিকার একটি আইটেম
<table>|টেবিল তৈরি
<tr>|টেবিলের সারি
<td>|টেবিলের সাধারণ ঘর
<th>|টেবিলের শিরোনাম-ঘর
<form>|ফর্ম তৈরি
<input>|এক লাইনের ইনপুট ঘর
<textarea>|বহু লাইনের লেখার ঘর
<select>|ড্রপডাউন তালিকা
<button>|বোতাম
<title>|ব্রাউজারের ট্যাবে দেখানো নাম
<body>|পাতার দৃশ্যমান অংশ
<div>|ব্লক-স্তরের ধারক (container)
<span>|লাইনের ভেতরের ধারক
<link>|বাইরের CSS ফাইল যুক্ত করা
<script>|JavaScript যুক্ত করা
<style>|পাতার ভেতরে CSS লেখা
<meta>|পাতার মেটা-তথ্য (যেমন অক্ষর-এনকোডিং)
<iframe>|পাতার ভেতরে অন্য পাতা দেখানো
<video>|ভিডিও চালানো (HTML5)
<audio>|অডিও চালানো (HTML5)
<canvas>|স্ক্রিপ্ট দিয়ে ছবি আঁকার জায়গা (HTML5)
<nav>|নেভিগেশন লিংকের অংশ (HTML5)
<footer>|পাতা বা অংশের পাদদেশ (HTML5)
<sup>|ঊর্ধ্বলিপি (যেমন x²)
<sub>|নিম্নলিপি (যেমন H₂O)
`);
    T.fwd(TG, 0, 1, function (r) { return 'HTML-এ ' + r[0] + ' ট্যাগের কাজ কী?'; }, t);
    T.rev(TG, 0, 1, function (r) { return 'HTML-এ ' + er(r[1]) + ' জন্য কোন ট্যাগ ব্যবহৃত হয়?'; }, t);
    var AT = T.table(`
href|লিংকের গন্তব্য ঠিকানা
src|ছবি বা স্ক্রিপ্টের উৎস ফাইল
alt|ছবি না এলে দেখানোর বিকল্প লেখা
colspan|টেবিলের কলাম একত্র করা
rowspan|টেবিলের সারি একত্র করা
action|ফর্মের তথ্য কোন ঠিকানায় যাবে
method|ফর্ম পাঠানোর পদ্ধতি (GET বা POST)
placeholder|ইনপুট ঘরে আবছা ইঙ্গিত-লেখা
target="_blank"|লিংক নতুন ট্যাবে খোলা
`);
    T.fwd(AT, 0, 1, function (r) { return 'HTML-এ ' + r[0] + ' বৈশিষ্ট্যের (attribute) কাজ কী?'; }, t);
    T.rev(AT, 0, 1, function (r) { return 'HTML-এ ' + er(r[1]) + ' জন্য কোন বৈশিষ্ট্য ব্যবহৃত হয়?'; }, t);
    var CP = T.table(`
color|লেখার রং
background-color|পটভূমির রং
font-size|অক্ষরের আকার
font-family|অক্ষরের ধরন (ফন্ট)
font-weight|অক্ষর মোটা বা হালকা করা
text-align|লেখার অনুভূমিক সারিবদ্ধতা
margin|বর্ডারের বাইরের ফাঁকা জায়গা
padding|বর্ডার ও কনটেন্টের মাঝের ফাঁকা জায়গা
border|উপাদানের চারপাশের রেখা
display|উপাদান কীভাবে দেখাবে (block, inline, flex, none)
position|অবস্থানের ধরন (static, relative, absolute, fixed)
z-index|কোন উপাদান কার ওপরে থাকবে
opacity|স্বচ্ছতা
text-decoration|লেখার নিচে বা মাঝে দাগ
line-height|লাইনের উচ্চতা
cursor|মাউস পয়েন্টারের আকৃতি
`);
    T.fwd(CP, 0, 1, function (r) { return 'CSS-এর ' + r[0] + ' বৈশিষ্ট্য কী নিয়ন্ত্রণ করে?'; }, t);
    T.rev(CP, 0, 1, function (r) { return 'CSS-এ ' + r[1] + ' ঠিক করতে কোন বৈশিষ্ট্য ব্যবহৃত হয়?'; }, t);
    var SL = [['#menu', 'id = menu এমন একটি উপাদান'], ['.notice', 'class = notice এমন সব উপাদান'], ['*', 'পাতার সব উপাদান'], ['p', 'সব অনুচ্ছেদ (ট্যাগ সিলেক্টর)'], ['div p', 'div-এর ভেতরের সব অনুচ্ছেদ'], ['a:hover', 'মাউস রাখলে লিংক'], ['h1, h2', 'সব h1 ও সব h2']];
    T.fwd(SL, 0, 1, function (r) { return 'CSS সিলেক্টর ' + r[0] + ' কোন উপাদান বেছে নেয়?'; }, t);
    // JavaScript-এর রাশি: ফল কোডেই গণনা
    function show(v) { return typeof v === 'string' ? '"' + v + '"' : String(v); }
    var JX = [
      ['"A" + B', function (a, b) { return String(a) + b; }, function (a, b) { return a + b; }],
      ['"A" - B', function (a, b) { return a - b; }, function (a, b) { return String(a) + '-' + b; }],
      ['"A" * "B"', function (a, b) { return a * b; }, function (a, b) { return String(a) + b; }],
      ['A + B + "C"', function (a, b, c) { return String(a + b) + c; }, function (a, b, c) { return String(a) + b + c; }],
      ['"A" + B + C', function (a, b, c) { return String(a) + b + c; }, function (a, b, c) { return String(a) + (b + c); }],
      ['A + "B" - C', function (a, b, c) { return Number(String(a) + b) - c; }, function (a, b, c) { return String(a) + (b - c); }]
    ];
    for (var j = 0; j < 60; j++) {
      var x = JX[j % JX.length], a = T.int(1, 9), b = T.int(1, 9), c = T.int(1, 9);
      var ex = x[0].replace('A', a).replace('B', b).replace('C', c), v = x[1](a, b, c), w = x[2](a, b, c);
      opt('JavaScript-এ ' + ex + ' রাশির মান কী?', show(v), [show(w), typeof v === 'string' ? String(v) : '"' + v + '"', typeof w === 'string' ? String(w) : '"' + w + '"', 'NaN'], t,
        '+ চিহ্নের একপাশে স্ট্রিং থাকলে জোড়া লাগে (concatenation); − * / চিহ্নে স্ট্রিং সংখ্যায় রূপান্তরিত হয়। বাঁ থেকে ডানে: ' + show(v) + '।');
    }
    list([
      ['JavaScript-এ typeof 42 এর ফল কী?', '"number"', ['"integer"', '"string"', '"object"']],
      ['JavaScript-এ typeof "42" এর ফল কী?', '"string"', ['"number"', '"char"', '"object"']],
      ['JavaScript-এ typeof true এর ফল কী?', '"boolean"', ['"bool"', '"number"', '"string"']],
      ['JavaScript-এ typeof null এর ফল কী?', '"object"', ['"null"', '"undefined"', '"number"'], 'ভাষার একটি পুরোনো বৈশিষ্ট্য: null-এর typeof "object"।'],
      ['JavaScript-এ typeof undefined এর ফল কী?', '"undefined"', ['"null"', '"object"', '"string"']],
      ['JavaScript-এ typeof [1, 2] এর ফল কী?', '"object"', ['"array"', '"list"', '"number"'], 'অ্যারে চেনার জন্য Array.isArray() ব্যবহার করা হয়।'],
      ['JavaScript-এ typeof NaN এর ফল কী?', '"number"', ['"NaN"', '"undefined"', '"object"']],
      ['JavaScript-এ কোন রাশি true দেয়?', '"5" == 5', ['"5" === 5', 'null === undefined', 'NaN == NaN'], '== টাইপ বদলে তুলনা করে; === করে না; NaN কখনো নিজের সমান নয়।'],
      ['JavaScript-এ কোন রাশি false দেয়?', '"5" === 5', ['"5" == 5', 'null == undefined', '1 == true']],
      ['JavaScript-এ কোনটি পরিবর্তন করা যায় না এমন চলক ঘোষণা করে?', 'const', ['let', 'var', 'static']],
      ['ব্রাউজারে সতর্কবার্তার ছোট বাক্স দেখায় কোনটি?', 'alert()', ['console.log()', 'prompt.log()', 'echo()']],
      ['PHP-তে চলকের নামের শুরুতে কোন চিহ্ন বসে?', '$', ['#', '@', '&']],
      ['PHP-তে দুটি স্ট্রিং জোড়া লাগাতে কোন অপারেটর?', '. (ডট)', ['+', '&', '++']],
      ['PHP-তে ফর্মের POST তথ্য কোন চলকে পাওয়া যায়?', '$_POST', ['$_GET', '$_FORM', '$POST']],
      ['WWW-এর উদ্ভাবক কে?', 'টিম বার্নার্স-লি', ['ভিন্টন সার্ফ', 'মার্ক অ্যান্ড্রিসেন', 'বিল গেটস']],
      ['প্রথম জনপ্রিয় গ্রাফিক্যাল ওয়েব ব্রাউজার কোনটি?', 'Mosaic', ['Netscape Navigator', 'Internet Explorer', 'Opera'], '১৯৯৩ সালে।'],
      ['কোনটি ওয়েব সার্ভার সফটওয়্যার?', 'Apache', ['Chrome', 'MySQL', 'Photoshop']],
      ['LAMP স্ট্যাকে “M” কী?', 'MySQL', ['MongoDB', 'Mozilla', 'Microsoft']],
      ['CSS বক্স মডেলের ভেতর থেকে বাইরে সঠিক ক্রম কোনটি?', 'content → padding → border → margin', ['content → margin → border → padding', 'padding → content → border → margin', 'margin → border → padding → content']],
      ['একাধিক CSS নিয়মের সংঘর্ষে সাধারণত কোনটি সবচেয়ে শক্তিশালী?', 'inline স্টাইল', ['external CSS ফাইল', 'internal <style>', 'ব্রাউজারের ডিফল্ট']],
      ['ফর্মের পাসওয়ার্ড পাঠাতে কোন HTTP পদ্ধতি উপযুক্ত?', 'POST', ['GET', 'HEAD', 'OPTIONS']],
      ['URL-এর পূর্ণরূপ কী?', 'Uniform Resource Locator', ['Universal Resource Link', 'Uniform Reference Locator', 'Unique Resource Locator']],
      ['JSON-এর পূর্ণরূপ কী?', 'JavaScript Object Notation', ['Java Standard Object Notation', 'JavaScript Online Network', 'Java Serialized Object Name']],
      ['PHP-এর বর্তমান পূর্ণরূপ কী?', 'PHP: Hypertext Preprocessor', ['Personal Home Page Processor', 'Private Hypertext Program', 'Public Hosting Protocol']]
    ], t);
    var PH = ['Dhaka', 'Khulna', 'Rajshahi', 'Sylhet', 'Comilla', 'Bogura', 'Rangpur', 'Barishal', 'Gazipur', 'Jashore'];
    PH.forEach(function (w) {
      opt('PHP: echo strlen("' + w + '"); এর আউটপুট কী?', String(w.length), [String(w.length + 1), String(w.length - 1), String(w.length + 2)], t, 'strlen অক্ষর গোনে: ' + w.length + '।');
      opt('PHP: echo strtoupper("' + w.toLowerCase() + '"); এর আউটপুট কী?', w.toUpperCase(), [w, w.toLowerCase(), w[0].toLowerCase() + w.slice(1).toUpperCase()], t, 'strtoupper সব অক্ষর বড় হাতের করে।');
      opt('PHP: echo strrev("' + w + '"); এর আউটপুট কী?', w.split('').reverse().join(''), [w, w.slice(1) + w[0], w.split('').reverse().join('').toUpperCase()], t, 'strrev স্ট্রিং উল্টে দেয়।');
    });
    for (var ph = 0; ph < 30; ph++) {
      var pa = T.int(2, 50), pb = T.int(2, 9);
      if (ph % 3 === 0) opt('PHP: $a = ' + pa + '; $b = ' + pb + '; echo $a . $b; এর আউটপুট কী?', String(pa) + pb, [String(pa + pb), String(pa * pb), String(pa) + ' ' + pb], t, '. (ডট) স্ট্রিং জোড়া লাগায়: ' + pa + pb + '।');
      else if (ph % 3 === 1) opt('PHP: echo ' + pa + ' % ' + pb + '; এর আউটপুট কী?', String(pa % pb), [String(Math.floor(pa / pb)), String(r2(pa / pb)), String(pa % pb + 1)], t, 'ভাগশেষ: ' + (pa % pb) + '।');
      else { var dv = T.pick([2, 4, 5, 8, 10]), q = pa * dv + (T.r() < 0.7 ? T.int(1, dv - 1) : 0); opt('PHP: echo ' + q + ' / ' + dv + '; এর আউটপুট কী?', String(q / dv), [String(Math.floor(q / dv)), String(q % dv), String(q / dv + 1)], t, 'PHP-তে / দশমিকসহ ভাগফল দেয় (নিঃশেষে বিভাজ্য হলে পূর্ণসংখ্যা): ' + (q / dv) + '।'); }
    }
  });

  /* ================= সফটওয়্যার ইঞ্জিনিয়ারিং ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim, list = X.list;
    var t = 'সফটওয়্যার ইঞ্জিনিয়ারিং';
    for (var i = 0; i < 60; i++) {
      var N = T.int(4, 20), P = T.r() < 0.2 ? 2 : 1, E = T.int(N - P, N + 9), V = E - N + 2 * P;
      if (V < 1) continue;
      num('একটি কন্ট্রোল-ফ্লো গ্রাফে প্রান্ত E = ' + E + ', নোড N = ' + N + ' এবং সংযুক্ত অংশ P = ' + P + '। সাইক্লোম্যাটিক জটিলতা কত?', V, t, 'V(G) = E − N + 2P = ' + E + ' − ' + N + ' + ' + (2 * P) + ' = ' + V + '।', [E - N + P, E - N, E + N - 2 * P]);
    }
    for (var k = 0; k < 40; k++) {
      var ifs = T.int(1, 6), wh = T.int(0, 3), fo = T.int(0, 3), d = ifs + wh + fo;
      num('একটি ফাংশনে ' + ifs + 'টি if, ' + wh + 'টি while ও ' + fo + 'টি for আছে (কোনো যৌগিক শর্ত নেই)। সাইক্লোম্যাটিক জটিলতা কত?', d + 1, t, 'সিদ্ধান্তের বিন্দু + 1 = ' + d + ' + 1 = ' + (d + 1) + '।', [d, d + 2, ifs + 1]);
    }
    for (var p = 0; p < 30; p++) {
      var o = T.int(2, 10), m = o + T.int(1, 8), pe = m + T.int(2, 12), te = r2((o + 4 * m + pe) / 6);
      num('PERT-এ একটি কাজের আশাবাদী সময় ' + o + ' দিন, সম্ভাব্য সময় ' + m + ' দিন, হতাশাবাদী সময় ' + pe + ' দিন। প্রত্যাশিত সময় কত দিন?', te, t, '(o + 4m + p) ÷ 6 = (' + o + ' + ' + (4 * m) + ' + ' + pe + ') ÷ 6 = ' + te + ' দিন।', [r2((o + m + pe) / 3), m, r2((o + 2 * m + pe) / 4)], ' দিন');
    }
    var MD = T.table(`
ওয়াটারফল মডেল|ধাপগুলো একটির পর একটি; পেছনে ফেরা কঠিন
স্পাইরাল মডেল|প্রতিটি চক্রে ঝুঁকি বিশ্লেষণ
প্রোটোটাইপ মডেল|আগে নমুনা বানিয়ে ব্যবহারকারীর মত নেওয়া
ইনক্রিমেন্টাল মডেল|অল্প অল্প করে কার্যকর অংশ যোগ করা
V-মডেল|প্রতিটি উন্নয়ন-ধাপের বিপরীতে একটি পরীক্ষার ধাপ
এজাইল (স্ক্রাম)|ছোট ছোট স্প্রিন্টে কাজ ও গ্রাহকের সঙ্গে ক্রমাগত যোগাযোগ
RAD মডেল|পুনর্ব্যবহারযোগ্য উপাদান দিয়ে খুব দ্রুত তৈরি
`);
    T.fwd(MD, 0, 1, function (r) { return er(r[0]) + ' মূল বৈশিষ্ট্য কোনটি?'; }, t);
    T.rev(MD, 0, 1, function (r) { return '“' + r[1] + '” — কোন SDLC মডেলের বৈশিষ্ট্য?'; }, t);
    var TS = T.table(`
ইউনিট টেস্টিং|আলাদা ফাংশন বা মডিউল পরীক্ষা
ইন্টিগ্রেশন টেস্টিং|মডিউলগুলো জোড়া লাগিয়ে একসঙ্গে পরীক্ষা
সিস্টেম টেস্টিং|পুরো সফটওয়্যার প্রয়োজন অনুযায়ী চলে কি না
অ্যাকসেপট্যান্স টেস্টিং|গ্রাহক নিজে যাচাই করে গ্রহণ করেন
আলফা টেস্টিং|নির্মাতার প্রতিষ্ঠানে সম্ভাব্য ব্যবহারকারীদের দিয়ে পরীক্ষা
বেটা টেস্টিং|প্রকৃত ব্যবহারকারীর নিজের জায়গায় পরীক্ষা
ব্ল্যাক-বক্স টেস্টিং|ভেতরের কোড না দেখে ইনপুট-আউটপুট পরীক্ষা
হোয়াইট-বক্স টেস্টিং|কোডের ভেতরের পথ ও শর্ত পরীক্ষা
রিগ্রেশন টেস্টিং|নতুন পরিবর্তনে পুরোনো অংশ ভেঙেছে কি না
স্মোক টেস্টিং|নতুন বিল্ডের মৌলিক কাজগুলো চলে কি না — প্রাথমিক পরীক্ষা
স্ট্রেস টেস্টিং|স্বাভাবিকের চেয়ে বেশি চাপে সফটওয়্যার কেমন আচরণ করে
বাউন্ডারি ভ্যালু অ্যানালাইসিস|পরিসরের সীমার মান দিয়ে পরীক্ষা
`);
    T.fwd(TS, 0, 1, function (r) { return r[0] + ' কী?'; }, t);
    T.rev(TS, 0, 1, function (r) { return '“' + r[1] + '” — এটি কোন ধরনের টেস্টিং?'; }, t);
    var MT = T.table(`
সংশোধনমূলক (Corrective)|ত্রুটি (বাগ) সারানো
অভিযোজনমূলক (Adaptive)|নতুন পরিবেশ বা প্ল্যাটফর্মে মানানো
উৎকর্ষমূলক (Perfective)|নতুন সুবিধা যোগ বা কার্যক্ষমতা বাড়ানো
প্রতিরোধমূলক (Preventive)|ভবিষ্যতের সমস্যা ঠেকাতে কোড উন্নত করা
`);
    T.fwd(MT, 0, 1, function (r) { return r[0] + ' রক্ষণাবেক্ষণ কী?'; }, t);
    T.rev(MT, 0, 1, function (r) { return '“' + r[1] + '” — কোন ধরনের রক্ষণাবেক্ষণ?'; }, t);
    var UM = T.table(`
Use Case ডায়াগ্রাম|ব্যবহারকারী (actor) ও সিস্টেমের কাজের সম্পর্ক
Class ডায়াগ্রাম|ক্লাস, বৈশিষ্ট্য, মেথড ও তাদের সম্পর্ক
Sequence ডায়াগ্রাম|সময়ের ক্রমে অবজেক্টগুলোর বার্তা আদান-প্রদান
Activity ডায়াগ্রাম|কাজের প্রবাহ (ফ্লোচার্টের মতো)
State ডায়াগ্রাম|একটি অবজেক্টের অবস্থার পরিবর্তন
DFD|সিস্টেমে ডেটা কীভাবে প্রবাহিত হয়
গ্যান্ট চার্ট|সময়রেখায় প্রকল্পের কাজের সূচি
`);
    T.fwd(UM, 0, 1, function (r) { return r[0] + ' কী দেখায়?'; }, t);
    T.rev(UM, 0, 1, function (r) { return '“' + r[1] + '” দেখাতে কোন চিত্র ব্যবহৃত হয়?'; }, t);
    list([
      ['SDLC-এর প্রথম ধাপ কোনটি?', 'প্রয়োজন বিশ্লেষণ', ['কোডিং', 'টেস্টিং', 'রক্ষণাবেক্ষণ']],
      ['সফটওয়্যারের প্রয়োজনগুলো লিখিত থাকে কোন দলিলে?', 'SRS', ['DFD', 'UML', 'SQA']],
      ['SDLC-এর সাধারণত সবচেয়ে দীর্ঘ ও ব্যয়বহুল ধাপ কোনটি?', 'রক্ষণাবেক্ষণ', ['নকশা', 'কোডিং', 'প্রয়োজন বিশ্লেষণ']],
      ['স্পাইরাল মডেলের প্রবক্তা কে?', 'ব্যারি বোয়েম', ['উইনস্টন রয়েস', 'কেন শোয়েবার', 'ফ্রেডরিক ব্রুকস']],
      ['COCOMO মডেলের প্রবক্তা কে?', 'ব্যারি বোয়েম', ['অ্যালান অ্যালব্রেখট', 'টম ম্যাককেব', 'উইনস্টন রয়েস'], '১৯৮১ সালে।'],
      ['সাইক্লোম্যাটিক জটিলতার ধারণা কার?', 'টমাস ম্যাককেব', ['ব্যারি বোয়েম', 'এডসগার ডাইকস্ট্রা', 'ডোনাল্ড নুথ'], '১৯৭৬ সালে।'],
      ['ফাংশন পয়েন্ট পদ্ধতির প্রবক্তা কে?', 'অ্যালান অ্যালব্রেখট', ['ব্যারি বোয়েম', 'টমাস ম্যাককেব', 'জেমস মার্টিন'], 'IBM, ১৯৭৯।'],
      ['এজাইল ম্যানিফেস্টো কবে প্রকাশিত হয়?', '২০০১', ['১৯৯৫', '২০০৫', '১৯৮৮']],
      ['স্ক্রামে কে প্রক্রিয়া সহজ করেন ও বাধা দূর করেন?', 'স্ক্রাম মাস্টার', ['প্রোডাক্ট ওনার', 'প্রজেক্ট স্পনসর', 'টেস্টার']],
      ['স্ক্রামে কী বানানো হবে তার অগ্রাধিকার কে ঠিক করেন?', 'প্রোডাক্ট ওনার', ['স্ক্রাম মাস্টার', 'ডেভেলপমেন্ট টিম', 'গ্রাহক সেবা বিভাগ']],
      ['ভালো মডিউল নকশার বৈশিষ্ট্য কোনটি?', 'উচ্চ কোহেশন, নিম্ন কাপলিং', ['নিম্ন কোহেশন, উচ্চ কাপলিং', 'উচ্চ কোহেশন, উচ্চ কাপলিং', 'নিম্ন কোহেশন, নিম্ন কাপলিং']],
      ['“আমরা কি পণ্যটি ঠিকভাবে বানাচ্ছি?” — কোনটির প্রশ্ন?', 'ভেরিফিকেশন', ['ভ্যালিডেশন', 'ডিবাগিং', 'ডিপ্লয়মেন্ট']],
      ['“আমরা কি ঠিক পণ্যটি বানাচ্ছি?” — কোনটির প্রশ্ন?', 'ভ্যালিডেশন', ['ভেরিফিকেশন', 'রিফ্যাক্টরিং', 'কোড রিভিউ']],
      ['Git-এর স্রষ্টা কে?', 'লিনাস টরভাল্ডস', ['ব্রেন্ডান আইক', 'গুইডো ভ্যান রোসাম', 'রিচার্ড স্টলম্যান'], '২০০৫ সালে।'],
      ['PERT-এ প্রত্যাশিত সময়ের সূত্র কোনটি?', '(o + 4m + p) ÷ 6', ['(o + m + p) ÷ 3', '(o + 2m + p) ÷ 4', '(4o + m + p) ÷ 6']]
    ], t);
  });

  /* ================= হার্ডওয়্যার ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim, list = X.list;
    var t = 'হার্ডওয়্যার';
    var U = ['বাইট', 'KB', 'MB', 'GB', 'TB'];
    for (var i = 0; i < 70; i++) {
      var from = T.int(1, 4), to = from - 1, val = T.pick([1, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 32, 0.5, 1.5, 2.5, 0.25]), ans = val * 1024;
      if (i % 2) { var big = T.pick([512, 1024, 1536, 2048, 3072, 4096, 5120, 8192, 10240, 16384, 256]), f2 = T.int(1, 4);
        num(big + ' ' + U[f2 - 1] + ' = কত ' + U[f2] + '?', big / 1024, t, '1 ' + U[f2] + ' = 1024 ' + U[f2 - 1] + '; ' + big + ' ÷ 1024 = ' + (big / 1024) + '।', [big / 1000, big * 1024, big / 512], ' ' + U[f2]); }
      else num(val + ' ' + U[from] + ' = কত ' + U[to] + '?', ans, t, '1 ' + U[from] + ' = 1024 ' + U[to] + '; ' + val + ' × 1024 = ' + ans + '।', [val * 1000, val * 1024 * 1024, ans / 2], ' ' + U[to]);
    }
    [1, 2, 4, 8, 16, 32, 64].forEach(function (k) { num(k + ' KB = কত বিট?', k * 1024 * 8, t, k + ' × 1024 × 8 = ' + (k * 8192) + '।', [k * 1024, k * 8000, k * 1000 * 8]); });
    var RS = [[640, 480], [800, 600], [1024, 768], [1280, 720], [1366, 768], [1920, 1080]];
    RS.forEach(function (r) {
      [8, 16, 24].forEach(function (bpp) {
        var by = r[0] * r[1] * bpp / 8;
        num(r[0] + ' × ' + r[1] + ' রেজোলিউশনের একটি ' + bpp + '-বিট রঙের ছবি (সংকোচন ছাড়া) রাখতে কত বাইট লাগবে?', by, t, r[0] + ' × ' + r[1] + ' × ' + bpp + ' ÷ 8 = ' + by + ' বাইট।', [r[0] * r[1] * bpp, r[0] * r[1], by * 2]);
      });
    });
    [[1, 2], [2, 4], [4, 16], [8, 256], [16, 65536], [24, 16777216]].forEach(function (x) { num(x[0] + '-বিট রঙে সর্বোচ্চ কয়টি রং দেখানো যায়?', x[1], t, '2^' + x[0] + ' = ' + x[1] + '।', [x[0] * 2, Math.pow(2, x[0] - 1), x[1] - 1]); });
    for (var dk = 0; dk < 25; dk++) {
      var sf = T.pick([2, 4, 8, 16]), tr = T.pick([256, 512, 1024, 2048, 4096]), sc = T.pick([32, 64, 128, 256]), mb = sf * tr * sc * 512 / 1048576;
      num('একটি ডিস্কে ' + sf + 'টি পৃষ্ঠ (surface), প্রতি পৃষ্ঠে ' + tr + 'টি ট্র্যাক, প্রতি ট্র্যাকে ' + sc + 'টি সেক্টর ও প্রতি সেক্টরে 512 বাইট। মোট ধারণক্ষমতা কত MB?', mb, t, sf + ' × ' + tr + ' × ' + sc + ' × 512 = ' + (sf * tr * sc * 512) + ' বাইট = ' + mb + ' MB (1 MB = 1048576 বাইট)।', [mb * 2, mb / 2, sf * tr * sc * 512 / 1000000], ' MB');
    }
    [[3600, 8.33], [4200, 7.14], [5400, 5.56], [7200, 4.17], [10000, 3], [15000, 2]].forEach(function (x) {
      num(x[0] + ' RPM-এর একটি হার্ডডিস্কের গড় ঘূর্ণন বিলম্ব (rotational latency) প্রায় কত মিলিসেকেন্ড?', x[1], t, 'এক ঘূর্ণন = 60000 ÷ ' + x[0] + ' = ' + r2(60000 / x[0]) + ' ms; গড়ে অর্ধেক ঘূর্ণন = ' + x[1] + ' ms।', [r2(60000 / x[0]), r2(x[1] / 2), r2(x[1] + 2)], ' ms');
    });
    for (var pp = 0; pp < 20; pp++) {
      var ppm = T.pick([10, 15, 20, 25, 30, 40, 50]), mins = T.int(2, 12);
      num(ppm + ' PPM গতির একটি প্রিন্টারে ' + (ppm * mins) + ' পাতা ছাপতে কত মিনিট লাগবে?', mins, t, (ppm * mins) + ' ÷ ' + ppm + ' = ' + mins + ' মিনিট।', [mins * 2, ppm, mins + 5], ' মিনিট');
    }
    list([
      ['মাদারবোর্ডের CMOS ব্যাটারি সাধারণত কত ভোল্টের?', '৩ ভোল্ট', ['১.৫ ভোল্ট', '৫ ভোল্ট', '১২ ভোল্ট'], 'CR2032 লিথিয়াম কয়েন সেল।'],
      ['কম্পিউটারের তারিখ বারবার পেছনে চলে যায় — সম্ভাব্য কারণ কী?', 'CMOS ব্যাটারি দুর্বল', ['RAM নষ্ট', 'হার্ডডিস্ক ভরা', 'মনিটরের তার ঢিলা']],
      ['DDR3 RAM মডিউলে (DIMM) কয়টি পিন থাকে?', '২৪০', ['২৮৮', '১৮৪', '১৬৮']],
      ['DDR4 RAM মডিউলে (DIMM) কয়টি পিন থাকে?', '২৮৮', ['২৪০', '১৮৪', '২০৪']],
      ['DDR5 RAM মডিউলে (DIMM) কয়টি পিন থাকে?', '২৮৮', ['২৪০', '২৬০', '৩২০'], 'DDR4-এর সমান, তবে খাঁজের অবস্থান ভিন্ন।'],
      ['SATA III-এর সর্বোচ্চ তাত্ত্বিক গতি কত?', '৬ Gbps', ['৩ Gbps', '১.৫ Gbps', '১২ Gbps']],
      ['আধুনিক মাদারবোর্ডে SMPS-এর প্রধান সংযোগ কত পিনের?', '২৪ পিন', ['২০ পিন', '৮ পিন', '১৫ পিন']],
      ['কম্পিউটারের SMPS কোন ভোল্টেজগুলো দেয়?', '+৩.৩ V, +৫ V, +১২ V', ['+৫ V, +৯ V, +২৪ V', '+১.৫ V, +৩ V, +৬ V', '+১২ V, +২৪ V, +৪৮ V']],
      ['USB 2.0-এর সর্বোচ্চ তাত্ত্বিক গতি কত?', '৪৮০ Mbps', ['১২ Mbps', '৫ Gbps', '১০ Gbps']],
      ['USB 3.0 (USB 3.2 Gen 1)-এর সর্বোচ্চ তাত্ত্বিক গতি কত?', '৫ Gbps', ['৪৮০ Mbps', '১০ Gbps', '৪০ Gbps']],
      ['USB4-এর সর্বোচ্চ গতি কত পর্যন্ত?', '৪০ Gbps', ['৫ Gbps', '১০ Gbps', '৪৮০ Mbps']],
      ['VGA কানেক্টরে কয়টি পিন থাকে?', '১৫', ['৯', '২৫', '২৪']],
      ['একসঙ্গে ডিজিটাল অডিও ও ভিডিও বহন করে কোন পোর্ট?', 'HDMI', ['VGA', 'PS/2', 'RJ-45']],
      ['চলমান কোনো অংশ নেই এমন সংরক্ষণ যন্ত্র কোনটি?', 'SSD', ['HDD', 'DVD ড্রাইভ', 'ফ্লপি ড্রাইভ']],
      ['NVMe SSD কোন পথে (ইন্টারফেস) যুক্ত হয়?', 'PCIe', ['SATA', 'IDE', 'USB 2.0']],
      ['একস্তরের সাধারণ DVD-র ধারণক্ষমতা কত?', '৪.৭ GB', ['৭০০ MB', '২৫ GB', '৮.৫ GB']],
      ['একস্তরের Blu-ray ডিস্কের ধারণক্ষমতা কত?', '২৫ GB', ['৪.৭ GB', '৫০ GB', '৭০০ MB']],
      ['কার্বন কপিসহ একাধিক কপি ছাপতে কোন প্রিন্টার উপযুক্ত?', 'ডট-ম্যাট্রিক্স', ['লেজার', 'ইঙ্কজেট', 'থার্মাল']],
      ['লেজার প্রিন্টারে কালি হিসেবে কী ব্যবহৃত হয়?', 'টোনার', ['রিবন', 'তরল কালি', 'মোম']],
      ['প্রিন্টারের ছাপার মান কোন এককে মাপা হয়?', 'DPI', ['PPM', 'RPM', 'Hz']],
      ['মনিটরের আকার কীভাবে মাপা হয়?', 'কোনাকুনি', ['দৈর্ঘ্যে', 'প্রস্থে', 'ক্ষেত্রফলে']],
      ['চালু হয়, পাখা ঘোরে, বিপ বাজে কিন্তু ডিসপ্লে নেই — প্রথমে কোনটি দেখবেন?', 'RAM', ['কীবোর্ড', 'স্পিকার', 'মাউস']],
      ['কম্পিউটার কিছুক্ষণ চলার পর হঠাৎ বন্ধ হয়ে যায় — সম্ভাব্য কারণ কী?', 'অতিরিক্ত তাপ (ফ্যান, ধুলা, থার্মাল পেস্ট)', ['মনিটরের রেজোলিউশন', 'কীবোর্ডের ভাষা', 'প্রিন্টার বন্ধ']],
      ['যন্ত্রাংশ ধরার সময় স্থির-বিদ্যুৎ থেকে রক্ষা পেতে কী ব্যবহার করা হয়?', 'ESD রিস্ট স্ট্র্যাপ', ['রাবারের জুতা', 'থার্মাল পেস্ট', 'সার্জ প্রোটেক্টর']],
      ['বিদ্যুৎ চলে গেলে কম্পিউটার তাৎক্ষণিকভাবে চালু রাখে কোনটি?', 'UPS', ['IPS', 'SMPS', 'স্টেবিলাইজার']],
      ['প্রসেসর ও হিট সিংকের মাঝে কী লাগানো হয়?', 'থার্মাল পেস্ট', ['আঠা', 'গ্রিজ', 'সিলিকন রাবার']],
      ['কম্পিউটার চালু হলে যন্ত্রাংশ পরীক্ষার প্রক্রিয়াকে কী বলে?', 'POST', ['BOOT', 'BIOS', 'SETUP']],
      ['নতুন মাদারবোর্ডে প্রচলিত BIOS-এর আধুনিক বিকল্প কোনটি?', 'UEFI', ['CMOS', 'POST', 'MBR']]
    ], t);
  });

  /* ================= সাইবার নিরাপত্তা ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim, list = X.list;
    var t = 'সাইবার নিরাপত্তা';
    function caesar(w, k) { return w.split('').map(function (c) { return String.fromCharCode(65 + ((c.charCodeAt(0) - 65 + k) % 26 + 26) % 26); }).join(''); }
    var WD = ['HELLO', 'WORLD', 'DHAKA', 'CYBER', 'SECURE', 'ATTACK', 'SIGNAL', 'BANGLA', 'PADMA', 'RIVER', 'SHIELD', 'SERVER', 'CODE', 'KEY', 'DATA', 'LOGIN', 'ADMIN', 'VIRUS', 'WORM', 'EMAIL', 'CAT', 'NET', 'FILE', 'SAFE'];
    WD.forEach(function (w, i) {
      var k = T.int(1, 25), c = caesar(w, k);
      opt('শিফট ' + k + '-এর সিজার সাইফারে (A → ' + caesar('A', k) + ') “' + w + '” শব্দটি কী হবে?', c, [caesar(w, k + 1), caesar(w, k - 1), caesar(w, -k), caesar(w, k + 2)], t, 'প্রতিটি অক্ষর ' + k + ' ঘর সামনে (Z-এর পর আবার A): ' + c + '।');
      var k2 = T.int(1, 25), c2 = caesar(w, k2);
      opt('শিফট ' + k2 + '-এর সিজার সাইফারে এনক্রিপ্ট করা বার্তা “' + c2 + '”। মূল বার্তা কী?', w, [caesar(c2, k2), caesar(w, 1), caesar(w, -1), caesar(c2, -k2 + 1)], t, 'ডিক্রিপ্ট করতে প্রতিটি অক্ষর ' + k2 + ' ঘর পেছনে: ' + w + '।');
    });
    [[10, 'অঙ্ক (0–9)'], [26, 'ইংরেজি ছোট হাতের অক্ষর'], [36, 'ছোট হাতের অক্ষর ও অঙ্ক'], [52, 'ছোট ও বড় হাতের অক্ষর'], [62, 'ছোট-বড় অক্ষর ও অঙ্ক']].forEach(function (cs) {
      range(2, 6).forEach(function (L) {
        var v = Math.pow(cs[0], L); if (v > 1e12) return;
        opt('শুধু ' + cs[1] + ' দিয়ে ' + L + ' ঘরের পাসওয়ার্ড বানালে মোট কয়টি ভিন্ন পাসওয়ার্ড সম্ভব?', String(v), [String(cs[0] * L), String(Math.pow(cs[0], L - 1)), String(Math.pow(L, cs[0]) > 1e15 ? Math.pow(cs[0] + 1, L) : Math.pow(L, cs[0])), String(Math.pow(cs[0] + 1, L))], t, 'প্রতি ঘরে ' + cs[0] + 'টি বিকল্প: ' + cs[0] + '^' + L + ' = ' + v + '। ঘর ও অক্ষরের ধরন বাড়ালে ব্রুট-ফোর্স কঠিন হয়।');
      });
    });
    for (var x = 0; x < 30; x++) {
      var p = T.int(1, 255), k = T.int(1, 255), c = p ^ k;
      opt('প্লেইনটেক্সট ' + bin(p, 8) + ' কে কী ' + bin(k, 8) + ' দিয়ে XOR করলে সাইফারটেক্সট কী হবে?', bin(c, 8), [bin(p & k, 8), bin(p | k, 8), bin((~c) & 255, 8), bin(c ^ 1, 8)], t, 'বিট ভিন্ন হলে 1, একই হলে 0: ' + bin(c, 8) + '। আবার একই কী দিয়ে XOR করলে মূল বার্তা ফেরে।');
    }
    var MW = T.table(`
ভাইরাস|অন্য ফাইলে লেগে থাকে; ফাইল চালালে ছড়ায়
ওয়ার্ম|কোনো ফাইল ছাড়াই নিজে নিজে নেটওয়ার্কে ছড়ায়
ট্রোজান হর্স|দরকারি সফটওয়্যারের ছদ্মবেশে ঢোকে, নিজে প্রতিলিপি করে না
র‍্যানসমওয়্যার|ফাইল এনক্রিপ্ট করে মুক্তিপণ চায়
স্পাইওয়্যার|গোপনে ব্যবহারকারীর তথ্য সংগ্রহ করে
কি-লগার|কীবোর্ডে চাপা প্রতিটি কি গোপনে রেকর্ড করে
অ্যাডওয়্যার|জোর করে বিজ্ঞাপন দেখায়
রুটকিট|সিস্টেমের গভীরে লুকিয়ে প্রশাসকের ক্ষমতা নেয়
বটনেট|আক্রান্ত বহু কম্পিউটার এক নিয়ন্ত্রকের আদেশে চলে
`);
    T.fwd(MW, 0, 1, function (r) { return er(r[0]) + ' বৈশিষ্ট্য কোনটি?'; }, t);
    T.rev(MW, 0, 1, function (r) { return '“' + r[1] + '” — কোন ম্যালওয়্যার?'; }, t);
    var AK = T.table(`
ফিশিং|ভুয়া ই-মেইল বা ওয়েবসাইট দিয়ে পাসওয়ার্ড-কার্ডের তথ্য হাতানো
স্পিয়ার ফিশিং|নির্দিষ্ট ব্যক্তিকে লক্ষ্য করে সাজানো ফিশিং
স্মিশিং|SMS দিয়ে প্রতারণা
ভিশিং|ফোন কলে প্রতারণা
সোশ্যাল ইঞ্জিনিয়ারিং|মানুষের বিশ্বাস কাজে লাগিয়ে তথ্য আদায়
DDoS|বহু উৎস থেকে একসঙ্গে অনুরোধ পাঠিয়ে সার্ভার অচল করা
ম্যান-ইন-দ্য-মিডল|দুই পক্ষের মাঝে বসে বার্তা পড়া বা বদলানো
SQL ইনজেকশন|ইনপুট ঘরে SQL কোড ঢুকিয়ে ডাটাবেজের তথ্য বের করা
XSS|ওয়েবপাতায় ক্ষতিকর স্ক্রিপ্ট ঢুকিয়ে অন্যের ব্রাউজারে চালানো
ব্রুট ফোর্স|সম্ভাব্য সব পাসওয়ার্ড একে একে চেষ্টা
জিরো-ডে আক্রমণ|প্রস্তুতকারক সংশোধনী দেওয়ার আগেই দুর্বলতার অপব্যবহার
স্পুফিং|ভুয়া পরিচয় (IP, ই-মেইল ঠিকানা) সেজে যোগাযোগ
`);
    T.fwd(AK, 0, 1, function (r) { return r[0] + ' কী?'; }, t);
    T.rev(AK, 0, 1, function (r) { return '“' + r[1] + '” — কোন আক্রমণ?'; }, t);
    var CR = T.table(`
AES|প্রতিসম (symmetric) এনক্রিপশন
DES|প্রতিসম (symmetric) এনক্রিপশন
3DES|প্রতিসম (symmetric) এনক্রিপশন
Blowfish|প্রতিসম (symmetric) এনক্রিপশন
RSA|অপ্রতিসম (public key) এনক্রিপশন
ECC|অপ্রতিসম (public key) এনক্রিপশন
Diffie-Hellman|চাবি বিনিময় (key exchange) পদ্ধতি
MD5|হ্যাশ ফাংশন
SHA-1|হ্যাশ ফাংশন
SHA-256|হ্যাশ ফাংশন
`);
    T.rev(CR, 0, 1, function (r) { return 'নিচের কোনটি ' + r[1] + '?'; }, t, function (r) { return r[0] + ' = ' + r[1] + '।'; });
    list([
      ['AES কোন ধরনের এনক্রিপশন?', 'প্রতিসম (symmetric)', ['অপ্রতিসম (public key)', 'হ্যাশ ফাংশন', 'এনকোডিং']],
      ['RSA কোন ধরনের এনক্রিপশন?', 'অপ্রতিসম (public key)', ['প্রতিসম (symmetric)', 'হ্যাশ ফাংশন', 'স্টেগানোগ্রাফি']],
      ['MD5 হ্যাশের আউটপুট কত বিটের?', '১২৮ বিট', ['১৬০ বিট', '২৫৬ বিট', '৬৪ বিট']],
      ['SHA-1 হ্যাশের আউটপুট কত বিটের?', '১৬০ বিট', ['১২৮ বিট', '২৫৬ বিট', '৫১২ বিট']],
      ['SHA-256 হ্যাশের আউটপুট কত বিটের?', '২৫৬ বিট', ['১২৮ বিট', '১৬০ বিট', '৫১২ বিট']],
      ['DES-এর কার্যকর চাবির দৈর্ঘ্য কত বিট?', '৫৬ বিট', ['৬৪ বিট', '১২৮ বিট', '৪০ বিট'], 'চাবি ৬৪ বিট লেখা হলেও ৮ বিট প্যারিটি; কার্যকর ৫৬।'],
      ['AES-এ কোন চাবির দৈর্ঘ্য ব্যবহৃত হয় না?', '৬৪ বিট', ['১২৮ বিট', '১৯২ বিট', '২৫৬ বিট']],
      ['ডিজিটাল স্বাক্ষর তৈরিতে প্রেরক কোন চাবি ব্যবহার করেন?', 'নিজের প্রাইভেট কি', ['নিজের পাবলিক কি', 'প্রাপকের পাবলিক কি', 'প্রাপকের প্রাইভেট কি']],
      ['ডিজিটাল স্বাক্ষর যাচাই করা হয় কোন চাবিতে?', 'প্রেরকের পাবলিক কি', ['প্রেরকের প্রাইভেট কি', 'প্রাপকের প্রাইভেট কি', 'সেশন কি']],
      ['কাউকে গোপন বার্তা পাঠাতে কোন চাবি দিয়ে এনক্রিপ্ট করতে হয়?', 'প্রাপকের পাবলিক কি', ['নিজের প্রাইভেট কি', 'প্রাপকের প্রাইভেট কি', 'নিজের পাবলিক কি']],
      ['CIA ত্রয়ীতে “C” কী?', 'Confidentiality (গোপনীয়তা)', ['Control', 'Certificate', 'Compliance']],
      ['CIA ত্রয়ীতে “I” কী?', 'Integrity (অখণ্ডতা)', ['Identity', 'Information', 'Internet']],
      ['CIA ত্রয়ীতে “A” কী?', 'Availability (প্রাপ্যতা)', ['Authentication', 'Authorization', 'Accuracy']],
      ['হ্যাশ ফাংশন মূলত কী নিশ্চিত করে?', 'অখণ্ডতা (তথ্য বদলায়নি)', ['গোপনীয়তা', 'প্রাপ্যতা', 'দ্রুত গতি']],
      ['নিয়ম অনুযায়ী নেটওয়ার্কের আসা-যাওয়া ছাঁকে কোনটি?', 'ফায়ারওয়াল', ['রাউটার টেবিল', 'অ্যান্টিভাইরাস', 'প্রক্সি ক্যাশ']],
      ['অনুপ্রবেশ শনাক্ত করে কিন্তু নিজে থামায় না — কোনটি?', 'IDS', ['IPS', 'VPN', 'DMZ']],
      ['অনুপ্রবেশ শনাক্ত করে থামিয়েও দেয় — কোনটি?', 'IPS', ['IDS', 'NAT', 'SIEM']],
      ['জনসাধারণের নেটওয়ার্কে এনক্রিপ্টেড সুড়ঙ্গ তৈরি করে কোনটি?', 'VPN', ['VLAN', 'NAT', 'DNS']],
      ['পাসওয়ার্ডের সঙ্গে OTP চাওয়াকে কী বলে?', 'দুই-স্তরের যাচাই (2FA)', ['সিঙ্গেল সাইন-অন', 'বায়োমেট্রিক লক', 'ক্যাপচা']],
      ['আঙুলের ছাপ কোন ধরনের যাচাই-উপাদান?', 'ব্যবহারকারী যা “নিজে” (something you are)', ['ব্যবহারকারী যা “জানেন”', 'ব্যবহারকারীর যা “আছে”', 'ব্যবহারকারী “কোথায়” আছেন']],
      ['ব্যাকআপের ৩-২-১ নিয়মে “১” কী বোঝায়?', '১টি কপি অন্য জায়গায় (offsite)', ['১টি মাত্র কপি', '১ দিন পরপর ব্যাকআপ', '১টি পাসওয়ার্ড']],
      ['HTTPS কোন নিরাপত্তা প্রোটোকলের ওপর চলে?', 'TLS', ['SSH', 'FTP', 'SMTP'], 'পুরোনো নাম SSL।'],
      ['ডিজিটাল সার্টিফিকেট প্রদান করে কোন প্রতিষ্ঠান?', 'সার্টিফিকেট কর্তৃপক্ষ (CA)', ['ISP', 'DNS সার্ভার', 'ব্রাউজার প্রস্তুতকারক']],
      ['IBM PC-র জন্য তৈরি প্রথম ভাইরাস কোনটি?', 'Brain', ['Creeper', 'Elk Cloner', 'Melissa'], '১৯৮৬।'],
      ['নেটওয়ার্কে ছড়ানো প্রথম পরীক্ষামূলক প্রোগ্রাম কোনটি?', 'Creeper', ['Brain', 'ILOVEYOU', 'Morris Worm'], '১৯৭১।'],
      ['২০১৭ সালে বিশ্বজুড়ে ছড়ানো র‍্যানসমওয়্যার কোনটি?', 'WannaCry', ['Stuxnet', 'Brain', 'Melissa']],
      ['বাংলাদেশ ব্যাংকের রিজার্ভ চুরি কোন সালে ঘটে?', '২০১৬', ['২০১৪', '২০১৮', '২০১২'], 'SWIFT ব্যবস্থার অপব্যবহারে।'],
      ['বাংলাদেশের তথ্য ও যোগাযোগ প্রযুক্তি আইন কোন সালের?', '২০০৬', ['২০০১', '২০১০', '২০১৮']],
      ['বাংলাদেশের ডিজিটাল নিরাপত্তা আইন কোন সালের?', '২০১৮', ['২০০৬', '২০১৩', '২০২৩']],
      ['বাংলাদেশে সাইবার নিরাপত্তা আইন কোন সালে প্রণীত হয়?', '২০২৩', ['২০১৮', '২০২০', '২০০৬']],
      ['ব্যাংক বা মোবাইল ব্যাংকিং থেকে ফোনে OTP চাওয়া হলে কী বুঝবেন?', 'এটি প্রতারণা — কখনো OTP দেবেন না', ['নিরাপত্তা যাচাই — দিতে হবে', 'অ্যাকাউন্ট হালনাগাদ — দিতে হবে', 'কেবল ছুটির দিনে দেওয়া যায়']]
    ], t);
  });

  /* ================= Excel ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, num = X.num, lim = X.lim, list = X.list;
    var t = 'Excel';
    function xround(m, d, mode) { // m = হাজার ভাগের এক এককে পূর্ণসংখ্যা
      var sc = Math.pow(10, 3 - d), s = m < 0 ? -1 : 1, a = Math.abs(m), q;
      if (mode === 'up') q = Math.ceil(a / sc); else if (mode === 'down') q = Math.floor(a / sc); else q = Math.floor(a / sc + 0.5);
      return s * q / Math.pow(10, d);
    }
    function fx(v) { return String(v); }
    for (var i = 0; i < 70; i++) {
      var m = T.int(1001, 99999) * (T.r() < 0.2 ? -1 : 1), d = T.int(0, 2), x = m / 1000, kind = i % 3;
      if (m % 10 === 0) m += 3;
      x = m / 1000;
      var R = xround(m, d), Up = xround(m, d, 'up'), Dn = xround(m, d, 'down');
      if (kind === 0) opt('=ROUND(' + x + ', ' + d + ') এর ফল কত?', fx(R), [fx(Up === R ? Dn : Up), fx(xround(m, Math.min(d + 1, 2) === d ? d - 1 : d + 1)), fx(Math.trunc(x)), fx(R + (d === 0 ? 1 : d === 1 ? 0.1 : 0.01))].map(function (v) { return String(+(+v).toFixed(2)); }), t, d + ' দশমিক ঘরে: পরের অঙ্ক ৫ বা বেশি হলে ওপরে, না হলে নিচে → ' + R + '।');
      else if (kind === 1) opt('=ROUNDUP(' + x + ', ' + d + ') এর ফল কত?', fx(Up), [fx(Dn), fx(R === Up ? xround(m, d) + (d === 0 ? 1 : Math.pow(10, -d)) * (m < 0 ? -1 : 1) : R), fx(Math.trunc(x))].map(function (v) { return String(+(+v).toFixed(2)); }), t, 'ROUNDUP সবসময় শূন্য থেকে দূরে: ' + Up + '।');
      else opt('=ROUNDDOWN(' + x + ', ' + d + ') এর ফল কত?', fx(Dn), [fx(Up), fx(Dn + (d === 0 ? 1 : Math.pow(10, -d)) * (m < 0 ? -1 : 1)), fx(-Dn)].map(function (v) { return String(+(+v).toFixed(2)); }), t, 'ROUNDDOWN সবসময় শূন্যের দিকে: ' + Dn + '।');
    }
    for (var j = 0; j < 40; j++) {
      var v = (T.int(11, 999) / 10) * (j % 2 ? -1 : 1);
      if (Number.isInteger(v)) v += 0.5;
      opt('=INT(' + v + ') এর ফল কত?', String(Math.floor(v)), [String(Math.trunc(v)), String(v), String(Math.round(v)), String(Math.ceil(v) + (Math.ceil(v) === Math.trunc(v) ? 1 : 0)), String(Math.floor(v) - 1)], t, 'INT সংখ্যারেখায় নিচের দিকের পূর্ণসংখ্যা দেয়: ' + Math.floor(v) + (v < 0 ? ' (ঋণাত্মক সংখ্যায় −' + Math.abs(Math.trunc(v)) + ' নয়)' : '') + '।');
    }
    for (var k = 0; k < 50; k++) {
      var n = T.int(-60, 99), dv = T.pick([2, 3, 4, 5, 6, 7, 8, 9, -3, -4, -5]);
      if (!n) n = 17;
      var em = n - dv * Math.floor(n / dv), jm = n % dv;
      num('=MOD(' + n + ', ' + dv + ') এর ফল কত?', em, t, 'MOD = n − d × INT(n/d) = ' + n + ' − (' + dv + ') × ' + Math.floor(n / dv) + ' = ' + em + '। Excel-এ ফলের চিহ্ন ভাজকের (d) মতো।', [jm, Math.trunc(n / dv), Math.abs(em - Math.abs(dv)) || em + 1]);
    }
    var WD = ['Bangladesh', 'Computer', 'Diploma', 'Excel', 'Network', 'Keyboard', 'Chattogram', 'Mymensingh', 'Programming', 'Database', 'Engineer', 'Technology', 'Rajshahi', 'Sylhet', 'Narayanganj'];
    WD.forEach(function (w) {
      var a = T.int(2, Math.min(5, w.length - 1)), s = T.int(2, w.length - 3), b = T.int(2, Math.min(4, w.length - s));
      opt('=LEFT("' + w + '", ' + a + ') এর ফল কী?', w.substr(0, a), [w.substr(0, a + 1), w.substr(0, a - 1), w.substr(w.length - a), w.substr(1, a)], t, 'বাঁ দিক থেকে ' + a + 'টি অক্ষর।');
      opt('=RIGHT("' + w + '", ' + a + ') এর ফল কী?', w.substr(w.length - a), [w.substr(w.length - a - 1), w.substr(0, a), w.substr(w.length - a + 1), w.substr(w.length - a - 1, a)], t, 'ডান দিক থেকে ' + a + 'টি অক্ষর।');
      opt('=MID("' + w + '", ' + s + ', ' + b + ') এর ফল কী?', w.substr(s - 1, b), [w.substr(s, b), w.substr(s - 2, b), w.substr(s - 1, b + 1), w.substr(s - 1, b - 1)], t, s + ' নম্বর অক্ষর থেকে (প্রথম অক্ষর = 1) ' + b + 'টি অক্ষর।');
      num('=LEN("' + w + '") এর ফল কত?', w.length, t, 'মোট অক্ষর ' + w.length + 'টি।', [w.length + 1, w.length - 1, w.length + 2]);
      opt('=UPPER("' + w.toLowerCase() + '") এর ফল কী?', w.toUpperCase(), [w, w.toLowerCase(), w[0].toLowerCase() + w.slice(1).toUpperCase()], t, 'সব অক্ষর বড় হাতের।');
      opt('=PROPER("' + w.toUpperCase() + '") এর ফল কী?', w[0] + w.slice(1).toLowerCase(), [w.toUpperCase(), w.toLowerCase(), w.slice(0, 2).toUpperCase() + w.slice(2).toLowerCase()], t, 'প্রতিটি শব্দের প্রথম অক্ষর বড়, বাকি ছোট।');
    });
    for (var c = 0; c < 70; c++) {
      var cells = [], nums = [], texts = 0, blanks = 0, L = T.int(5, 7);
      for (var q = 0; q < L; q++) {
        var r = T.r();
        if (r < 0.15 && texts < 2) { cells.push('"' + T.pick(['পাস', 'ফেল', 'N/A', 'অনুপস্থিত']) + '"'); texts++; }
        else if (r < 0.28 && blanks < 1) { cells.push('ফাঁকা'); blanks++; }
        else { var nv = T.int(5, 99); cells.push(nv); nums.push(nv); }
      }
      if (nums.length < 3) continue;
      var lab = 'A1:A' + L + ' ঘরে আছে: ' + cells.join(', ') + '।', S = sum(nums), kind2 = c % 7;
      if (kind2 === 0) num(lab + ' =COUNT(A1:A' + L + ') এর ফল কত?', nums.length, t, 'COUNT কেবল সংখ্যাযুক্ত ঘর গোনে: ' + nums.length + '।', [L, L - blanks, nums.length + texts]);
      else if (kind2 === 1) num(lab + ' =COUNTA(A1:A' + L + ') এর ফল কত?', L - blanks, t, 'COUNTA ফাঁকা ছাড়া সব ঘর গোনে: ' + (L - blanks) + '।', [nums.length, L, L - blanks - texts === nums.length ? L + 1 : L - blanks - texts]);
      else if (kind2 === 2) num(lab + ' =SUM(A1:A' + L + ') এর ফল কত?', S, t, 'লেখা ও ফাঁকা ঘর বাদ দিয়ে যোগ: ' + S + '।', [S + nums[0], S - nums[nums.length - 1]]);
      else if (kind2 === 3) num(lab + ' =AVERAGE(A1:A' + L + ') এর ফল কত?', r2(S / nums.length), t, 'AVERAGE লেখা ও ফাঁকা ঘর বাদ দেয়: ' + S + ' ÷ ' + nums.length + ' = ' + r2(S / nums.length) + '।', [r2(S / L), r2(S / (L - blanks))]);
      else if (kind2 === 4) num(lab + ' =MAX(A1:A' + L + ') − MIN(A1:A' + L + ') এর ফল কত?', Math.max.apply(null, nums) - Math.min.apply(null, nums), t, 'সর্বোচ্চ ' + Math.max.apply(null, nums) + ' − সর্বনিম্ন ' + Math.min.apply(null, nums) + '।', [Math.max.apply(null, nums), Math.max.apply(null, nums) - 0]);
      else if (kind2 === 5) { var th = T.pick([30, 40, 50, 60]), op = T.pick(['>=', '>', '<', '<=']), f = { '>=': function (z) { return z >= th; }, '>': function (z) { return z > th; }, '<': function (z) { return z < th; }, '<=': function (z) { return z <= th; } }[op], cnt = nums.filter(f).length;
        num(lab + ' =COUNTIF(A1:A' + L + ', "' + op + th + '") এর ফল কত?', cnt, t, 'শর্ত পূরণকারী সংখ্যাগুলো: ' + (nums.filter(f).join(', ') || 'নেই') + ' → ' + cnt + '।', [nums.length - cnt, cnt + 1, cnt + 2]); }
      else { var th2 = T.pick([30, 40, 50, 60]), sm = sum(nums.filter(function (z) { return z > th2; }));
        num(lab + ' =SUMIF(A1:A' + L + ', ">' + th2 + '") এর ফল কত?', sm, t, th2 + '-এর বড় সংখ্যাগুলোর যোগফল = ' + sm + '।', [S - sm, S, nums.filter(function (z) { return z > th2; }).length]); }
    }
    var GR = function (v) { return v >= 80 ? 'A+' : v >= 70 ? 'A' : v >= 60 ? 'A-' : v >= 50 ? 'B' : 'F'; };
    lim(range(30, 99), 40).forEach(function (v) {
      var g = GR(v);
      opt('A1 = ' + v + ' হলে =IF(A1>=80,"A+",IF(A1>=70,"A",IF(A1>=60,"A-",IF(A1>=50,"B","F")))) এর ফল কী?', g, ['A+', 'A', 'A-', 'B', 'F'].filter(function (x) { return x !== g; }), t, 'ওপর থেকে প্রথম সত্য শর্তটি ফল দেয়: ' + g + '।');
    });
    function colName(n) { var s = ''; while (n > 0) { var r = (n - 1) % 26; s = String.fromCharCode(65 + r) + s; n = Math.floor((n - 1) / 26); } return s; }
    lim(range(1, 16384), 40).concat([26, 27, 52, 53, 702, 703, 16384]).forEach(function (n) {
      var cn = colName(n);
      opt('Excel-এ ' + n + ' নম্বর কলামের নাম কী?', cn, [colName(n + 1), colName(Math.max(1, n - 1)), colName(n + 26), colName(Math.max(1, n - 26))], t, '26 অক্ষর পর্যন্ত A–Z, তারপর AA, AB …; ' + n + ' = ' + cn + '।');
      if (n > 26) num('Excel-এ কলাম ' + cn + ' কত নম্বর কলাম?', n, t, cn + ' = ' + cn.split('').map(function (c) { return c.charCodeAt(0) - 64; }).join(', ') + ' (২৬ ভিত্তিতে) = ' + n + '।', [n + 1, n - 1, n + 26]);
    });
    for (var rg = 0; rg < 30; rg++) {
      var c1 = T.int(1, 8), c2 = T.int(c1, c1 + 6), r1 = T.int(1, 20), r3 = T.int(r1, r1 + 15), cnt2 = (c2 - c1 + 1) * (r3 - r1 + 1);
      num('Excel-এ ' + colName(c1) + r1 + ':' + colName(c2) + r3 + ' পরিসরে কয়টি ঘর আছে?', cnt2, t, 'কলাম ' + (c2 - c1 + 1) + 'টি × সারি ' + (r3 - r1 + 1) + 'টি = ' + cnt2 + '।', [(c2 - c1) * (r3 - r1), (c2 - c1 + 1) + (r3 - r1 + 1), (c2 - c1 + 1) * (r3 - r1)]);
    }
    // সূত্র কপি করলে রেফারেন্স কীভাবে বদলায়
    function ref(c, r, ac, ar) { return (ac ? '$' : '') + colName(c) + (ar ? '$' : '') + r; }
    for (var cp = 0; cp < 60; cp++) {
      var fc = T.int(3, 8), fr = T.int(2, 10), tc = fc + T.int(-2, 4), trr = fr + T.int(1, 8);
      if (tc < 3) tc = 3;
      var dc = tc - fc, dr = trr - fr, refs = [];
      for (var z = 0; z < 2; z++) refs.push({ c: T.int(1, Math.max(1, fc - 1)), r: T.int(1, 9), ac: T.r() < 0.45, ar: T.r() < 0.45 });
      var op2 = T.pick(['+', '*', '-', '/']);
      var F = function (f) { return '=' + refs.map(function (x) { return f(x); }).join(op2); };
      var src = F(function (x) { return ref(x.c, x.r, x.ac, x.ar); });
      var ok = F(function (x) { return ref(x.ac ? x.c : x.c + dc, x.ar ? x.r : x.r + dr, x.ac, x.ar); });
      var none = src, all = F(function (x) { return ref(x.c + dc, x.r + dr, x.ac, x.ar); }), rowOnly = F(function (x) { return ref(x.c, x.ar ? x.r : x.r + dr, x.ac, x.ar); }), colOnly = F(function (x) { return ref(x.ac ? x.c : x.c + dc, x.r, x.ac, x.ar); }), swap = F(function (x) { return ref(x.ar ? x.c : x.c + dc, x.ac ? x.r : x.r + dr, x.ac, x.ar); });
      if (refs.some(function (x) { return x.c + dc < 1; })) continue;
      opt(colName(fc) + fr + ' ঘরে ' + src + ' সূত্রটি আছে। এটি কপি করে ' + colName(tc) + trr + ' ঘরে বসালে সূত্রটি কী হবে?', ok, [none, all, rowOnly, colOnly, swap], t,
        'কলাম সরেছে ' + dc + ', সারি সরেছে ' + dr + '। $ চিহ্নের পরের অংশ স্থির থাকে, বাকিটা সমান পরিমাণ সরে: ' + ok + '।');
    }
    var ER = [['#DIV/0!', 'কোনো সংখ্যাকে শূন্য দিয়ে ভাগ'], ['#N/A', 'খোঁজা মান পাওয়া যায়নি'], ['#VALUE!', 'ভুল ধরনের মান (সংখ্যার জায়গায় লেখা)'], ['#REF!', 'সূত্রে উল্লেখ করা ঘর মুছে গেছে'], ['#NAME?', 'ফাংশনের নাম ভুল বা লেখা উদ্ধৃতিচিহ্ন ছাড়া'], ['#NUM!', 'অবৈধ সংখ্যা (যেমন ঋণাত্মক সংখ্যার বর্গমূল)'], ['#NULL!', 'দুটি পরিসর ছেদ করে না এমন জায়গায় স্পেস অপারেটর'], ['#####', 'কলাম সরু, মান আঁটছে না']];
    T.fwd(ER, 0, 1, function (r) { return 'Excel-এ ' + r[0] + ' দেখালে কারণ কী?'; }, t);
    T.rev(ER, 0, 1, function (r) { return 'Excel-এ ' + r[1] + ' হলে কোন বার্তা দেখায়?'; }, t);
    var FN = T.table(`
VLOOKUP|প্রথম কলামে খুঁজে একই সারির অন্য কলামের মান দেয়
HLOOKUP|প্রথম সারিতে খুঁজে নিচের সারির মান দেয়
COUNTIF|শর্ত পূরণকারী ঘর গোনে
SUMIF|শর্ত পূরণকারী ঘরের যোগফল দেয়
COUNTBLANK|ফাঁকা ঘর গোনে
CONCAT|একাধিক লেখা জোড়া লাগায়
TRIM|শব্দের মাঝের একটি ছাড়া বাড়তি স্পেস বাদ দেয়
TODAY|আজকের তারিখ দেয়
NOW|আজকের তারিখ ও বর্তমান সময় দেয়
RANK|তালিকায় একটি সংখ্যার অবস্থান (র‍্যাংক) দেয়
PMT|ঋণের নিয়মিত কিস্তির পরিমাণ দেয়
SQRT|বর্গমূল দেয়
ABS|পরম মান দেয়
`);
    T.fwd(FN, 0, 1, function (r) { return 'Excel-এর ' + r[0] + ' ফাংশনের কাজ কী?'; }, t);
    T.rev(FN, 0, 1, function (r) { return 'Excel-এর কোন ফাংশন ' + r[1] + '?'; }, t);
    var SC = T.table(`
F2|নির্বাচিত ঘর সম্পাদনা
F4|সূত্রে রেফারেন্সের ধরন বদলানো ($)
F11|নতুন শিটে চার্ট তৈরি
Alt + =|অটোসাম
Ctrl + ;|আজকের তারিখ বসানো
Ctrl + Shift + ;|বর্তমান সময় বসানো
Ctrl + 1|Format Cells ডায়ালগ খোলা
Ctrl + Shift + L|ফিল্টার চালু/বন্ধ
Shift + F11|নতুন ওয়ার্কশিট যোগ
Ctrl + Page Down|পরের শিটে যাওয়া
`);
    T.fwd(SC, 0, 1, function (r) { return 'Excel-এ ' + r[0] + ' চাপলে কী হয়?'; }, t);
    T.rev(SC, 0, 1, function (r) { return 'Excel-এ ' + er(r[1]) + ' শর্টকাট কোনটি?'; }, t);
    list([
      ['Excel 2007 ও পরের সংস্করণে একটি শিটে সর্বোচ্চ কয়টি সারি?', '১০,৪৮,৫৭৬', ['৬৫,৫৩৬', '১৬,৩৮৪', '১০,০০,০০০']],
      ['Excel 2007 ও পরের সংস্করণে একটি শিটে সর্বোচ্চ কয়টি কলাম?', '১৬,৩৮৪', ['২৫৬', '৬৫,৫৩৬', '১০,২৪০']],
      ['Excel-এর একটি ঘরে সর্বোচ্চ কয়টি অক্ষর রাখা যায়?', '৩২,৭৬৭', ['২৫৫', '১০২৪', '৬৫,৫৩৫']],
      ['ম্যাক্রোসহ Excel ওয়ার্কবুকের ফাইলের শেষাংশ কোনটি?', '.xlsm', ['.xlsx', '.xls', '.xltx']],
      ['Excel টেমপ্লেট ফাইলের শেষাংশ কোনটি?', '.xltx', ['.xlsx', '.xlsm', '.csv']],
      ['কমা দিয়ে আলাদা সাধারণ লেখার ছক-ফাইল কোনটি?', '.csv', ['.xlsx', '.docx', '.pptx']],
      ['Excel-এ সূত্র কোন চিহ্ন দিয়ে শুরু হয়?', '=', ['+', '#', '@']],
      ['কপি করলেও বদলায় না এমন রেফারেন্স কোনটি?', '$B$2', ['B2', '$B2', 'B$2']],
      ['শুধু কলাম স্থির রাখে এমন মিশ্র রেফারেন্স কোনটি?', '$B2', ['B$2', '$B$2', 'B2']],
      ['VLOOKUP-এ হুবহু মিল খুঁজতে শেষ যুক্তি কী?', 'FALSE (বা 0)', ['TRUE (বা 1)', '2', 'খালি রাখতে হয়']],
      ['বড় তথ্যভান্ডারের দ্রুত সারসংক্ষেপ তৈরির সরঞ্জাম কোনটি?', 'পিভট টেবিল', ['Freeze Panes', 'Goal Seek', 'Data Validation']],
      ['কাঙ্ক্ষিত ফল পেতে ইনপুট কত হওয়া উচিত তা বের করে কোনটি?', 'Goal Seek', ['Pivot Table', 'Sort', 'Conditional Formatting']],
      ['স্ক্রল করলেও শিরোনামের সারি দৃশ্যমান রাখে কোনটি?', 'Freeze Panes', ['Split', 'Hide', 'Group']],
      ['শর্ত অনুযায়ী ঘরের রং বদলায় কোনটি?', 'Conditional Formatting', ['Data Validation', 'Format Painter', 'AutoFill']],
      ['ঘরে কেবল নির্দিষ্ট ধরনের মান দেওয়া যাবে — এটি নিশ্চিত করে কোনটি?', 'Data Validation', ['Conditional Formatting', 'Protect Sheet', 'Filter']],
      ['অংশ ও সমগ্রের অনুপাত দেখাতে কোন চার্ট উপযুক্ত?', 'পাই চার্ট', ['লাইন চার্ট', 'স্ক্যাটার চার্ট', 'এরিয়া চার্ট']],
      ['সময়ের সঙ্গে পরিবর্তনের প্রবণতা দেখাতে কোন চার্ট উপযুক্ত?', 'লাইন চার্ট', ['পাই চার্ট', 'ডোনাট চার্ট', 'রাডার চার্ট']],
      ['Excel-এ ম্যাক্রো লেখা হয় কোন ভাষায়?', 'VBA', ['Python', 'C#', 'JavaScript']]
    ], t);
  });

  /* ================= ক্লাউড, AI ও নতুন প্রযুক্তি ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, list = X.list;
    var t = 'ক্লাউড ও AI';
    var SV = T.table(`
Gmail|SaaS
Google Docs|SaaS
Microsoft 365|SaaS
Zoom|SaaS
Dropbox|SaaS
Salesforce CRM|SaaS
Amazon EC2|IaaS
Google Compute Engine|IaaS
Azure Virtual Machines|IaaS
DigitalOcean Droplets|IaaS
Google App Engine|PaaS
Heroku|PaaS
AWS Elastic Beanstalk|PaaS
Azure App Service|PaaS
`);
    SV.forEach(function (r) { opt(r[0] + ' কোন ধরনের ক্লাউড সেবা?', r[1], ['SaaS', 'PaaS', 'IaaS', 'FaaS'].filter(function (x) { return x !== r[1]; }), t, 'IaaS = সার্ভার-সংরক্ষণ, PaaS = প্ল্যাটফর্ম, SaaS = সরাসরি ব্যবহারযোগ্য সফটওয়্যার।'); });
    T.rev(SV, 0, 1, function (r) { return 'নিচের কোনটি ' + r[1] + ' সেবার উদাহরণ?'; }, t);
    var TR = T.table(`
IaaS|ভাড়ায় ভার্চুয়াল সার্ভার, সংরক্ষণ ও নেটওয়ার্ক
PaaS|প্রোগ্রাম তৈরি ও চালানোর প্ল্যাটফর্ম
SaaS|ইন্টারনেটে সরাসরি ব্যবহারযোগ্য সফটওয়্যার
পাবলিক ক্লাউড|সবার জন্য উন্মুক্ত, অনেকে ভাগাভাগি করে
প্রাইভেট ক্লাউড|কেবল একটি প্রতিষ্ঠানের নিজস্ব ক্লাউড
হাইব্রিড ক্লাউড|পাবলিক ও প্রাইভেট ক্লাউডের মিশ্রণ
কমিউনিটি ক্লাউড|একই ধরনের কয়েকটি প্রতিষ্ঠানের যৌথ ক্লাউড
হাইপারভাইজার|একটি যন্ত্রে বহু ভার্চুয়াল মেশিন চালানোর সফটওয়্যার
এজ কম্পিউটিং|তথ্য দূরের ক্লাউডে না পাঠিয়ে উৎসের কাছেই প্রক্রিয়া
মেশিন লার্নিং|তথ্য থেকে যন্ত্র নিজে নিয়ম শেখে
ডিপ লার্নিং|বহু স্তরের নিউরাল নেটওয়ার্কভিত্তিক মেশিন লার্নিং
NLP|যন্ত্রের মানুষের ভাষা বোঝা ও তৈরি করা
কম্পিউটার ভিশন|যন্ত্রের ছবি ও ভিডিও থেকে বস্তু চেনা
এক্সপার্ট সিস্টেম|বিশেষজ্ঞের জ্ঞান নিয়মে সাজিয়ে সিদ্ধান্ত দেওয়া
সুপারভাইজড লার্নিং|উত্তরসহ (লেবেলযুক্ত) উদাহরণ দিয়ে শেখা
আনসুপারভাইজড লার্নিং|উত্তর ছাড়া তথ্যকে নিজে দলে ভাগ করা
রিইনফোর্সমেন্ট লার্নিং|পুরস্কার ও শাস্তির মাধ্যমে শেখা
বিগ ডেটা|এত বড় ও দ্রুত তথ্য যে সাধারণ ডাটাবেজে সামলানো যায় না
ডেটা মাইনিং|বিপুল তথ্য থেকে লুকানো নকশা খুঁজে বের করা
ব্লকচেইন|হ্যাশ দিয়ে শিকলের মতো জোড়া, বহু কম্পিউটারে ভাগ করা লেনদেনের খাতা
স্মার্ট কন্ট্রাক্ট|শর্ত পূরণ হলে ব্লকচেইনে নিজে নিজে কার্যকর হওয়া চুক্তি
IoT|সেন্সরযুক্ত দৈনন্দিন যন্ত্র ইন্টারনেটে যুক্ত হয়ে তথ্য আদান-প্রদান
ভার্চুয়াল রিয়েলিটি|সম্পূর্ণ কৃত্রিম ত্রিমাত্রিক জগতে প্রবেশ
অগমেন্টেড রিয়েলিটি|বাস্তব দৃশ্যের ওপর ডিজিটাল তথ্য বসানো
কোয়ান্টাম কম্পিউটিং|কিউবিটের উপরিপাতন অবস্থা কাজে লাগিয়ে হিসাব
ন্যানোটেকনোলজি|১–১০০ ন্যানোমিটার মাপের বস্তু নিয়ে প্রযুক্তি
বায়োমেট্রিক্স|আঙুলের ছাপ, চোখের মণি বা মুখাবয়ব দিয়ে পরিচয় যাচাই
৩ডি প্রিন্টিং|স্তরে স্তরে উপাদান বসিয়ে বস্তু তৈরি
চ্যাটবট|লেখা বা কণ্ঠে মানুষের সঙ্গে স্বয়ংক্রিয় কথোপকথন
`);
    T.fwd(TR, 0, 1, function (r) { return r[0] + ' কী?'; }, t);
    T.rev(TR, 0, 1, function (r) { return '“' + r[1] + '” — কোন প্রযুক্তি বা ধারণা?'; }, t);
    var PP = T.table(`
অ্যালান টুরিং|টুরিং টেস্ট (১৯৫০)
জন ম্যাকার্থি|“Artificial Intelligence” নামকরণ (১৯৫৬)
কেভিন অ্যাশটন|“Internet of Things” নামকরণ (১৯৯৯)
সাতোশি নাকামোতো|বিটকয়েন (২০০৮–০৯)
কারেল চাপেক|“রোবট” শব্দের প্রথম ব্যবহার (১৯২০)
আইজ্যাক আসিমভ|রোবটিক্সের তিন সূত্র
`);
    T.fwd(PP, 0, 1, function (r) { return r[0] + ' কোন অবদানের জন্য পরিচিত?'; }, t);
    T.rev(PP, 0, 1, function (r) { return r[1] + ' — কার সঙ্গে যুক্ত?'; }, t);
    var YR = T.table(`
টুরিং টেস্টের প্রস্তাব|১৯৫০
ডার্টমাউথ সম্মেলন (AI শব্দের জন্ম)|১৯৫৬
IBM Deep Blue দাবায় গ্যারি কাসপারভকে হারায়|১৯৯৭
IBM Watson কুইজ শো Jeopardy! জেতে|২০১১
AlphaGo গো খেলায় লি সেদলকে হারায়|২০১৬
রোবট সোফিয়া সৌদি আরবের নাগরিকত্ব পায়|২০১৭
ChatGPT উন্মুক্ত হয়|২০২২
বিটকয়েনের শ্বেতপত্র প্রকাশ|২০০৮
`);
    T.fwd(YR, 0, 1, function (r) { return r[0] + ' কোন সালে?'; }, t);
    list([
      ['বিগ ডেটার মূল তিন বৈশিষ্ট্যের (৩V) মধ্যে কোনটি নেই?', 'Visibility', ['Volume', 'Velocity', 'Variety']],
      ['কোয়ান্টাম কম্পিউটারে তথ্যের মৌলিক একক কোনটি?', 'কিউবিট', ['বিট', 'বাইট', 'নিবল']],
      ['AI, মেশিন লার্নিং ও ডিপ লার্নিংয়ের সম্পর্ক কোনটি?', 'AI ⊃ মেশিন লার্নিং ⊃ ডিপ লার্নিং', ['ডিপ লার্নিং ⊃ AI ⊃ মেশিন লার্নিং', 'মেশিন লার্নিং ⊃ AI ⊃ ডিপ লার্নিং', 'তিনটি সম্পূর্ণ আলাদা']],
      ['টাইপ-১ হাইপারভাইজার কোথায় চলে?', 'সরাসরি হার্ডওয়্যারে', ['সাধারণ অপারেটিং সিস্টেমের ওপর', 'ব্রাউজারে', 'ক্লাউড সার্ভিসের ভেতরে']],
      ['কোনটি টাইপ-২ হাইপারভাইজারের উদাহরণ?', 'VirtualBox', ['VMware ESXi', 'Microsoft Hyper-V Server', 'Xen (bare-metal)']],
      ['রোবট সোফিয়া কোন প্রতিষ্ঠানের তৈরি?', 'হ্যানসন রোবোটিক্স', ['বোস্টন ডায়নামিক্স', 'হোন্ডা', 'আইবিএম']],
      ['AlphaGo কোন প্রতিষ্ঠানের তৈরি?', 'গুগল ডিপমাইন্ড', ['IBM', 'OpenAI', 'মাইক্রোসফট']],
      ['ChatGPT কোন প্রতিষ্ঠানের তৈরি?', 'OpenAI', ['গুগল', 'মেটা', 'IBM']],
      ['কাছাকাছি দূরত্বে স্পর্শহীন লেনদেনে (যেমন ট্যাপ করে পেমেন্ট) কোন প্রযুক্তি?', 'NFC', ['GPS', 'Wi-Fi', 'ইনফ্রারেড']],
      ['পণ্যের গায়ে লাগানো ট্যাগ রেডিও তরঙ্গে পড়ার প্রযুক্তি কোনটি?', 'RFID', ['OCR', 'OMR', 'MICR']],
      ['IoT-র বিস্তারে সবচেয়ে সহায়ক মোবাইল প্রযুক্তি কোনটি?', '৫জি', ['২জি', 'এজ (EDGE)', 'GPRS'], 'বিপুলসংখ্যক যন্ত্র ও খুব কম বিলম্ব।']
    ], t);
  });

  /* ================= ইতিহাস, প্রকারভেদ, প্রোগ্রামিং ভাষা ও সংক্ষিপ্ত রূপ ================= */
  QB.add('computer', function (T) {
    var X = tools(T), opt = X.opt, list = X.list;
    var tH = 'কম্পিউটারের ইতিহাস ও প্রকারভেদ', tL = 'OOP ও প্রোগ্রামিং ভাষা', tA = 'সংক্ষিপ্ত রূপ';
    var GN = T.table(`
প্রথম প্রজন্ম|ভ্যাকুয়াম টিউব
দ্বিতীয় প্রজন্ম|ট্রানজিস্টর
তৃতীয় প্রজন্ম|ইন্টিগ্রেটেড সার্কিট (IC)
চতুর্থ প্রজন্ম|মাইক্রোপ্রসেসর (VLSI)
পঞ্চম প্রজন্ম|কৃত্রিম বুদ্ধিমত্তা (ULSI)
`);
    T.fwd(GN, 0, 1, function (r) { return r[0] + 'ের কম্পিউটারের মূল প্রযুক্তি কোনটি?'; }, tH);
    T.rev(GN, 0, 1, function (r) { return r[1] + ' কোন প্রজন্মের কম্পিউটারের বৈশিষ্ট্য?'; }, tH);
    var PE = T.table(`
চার্লস ব্যাবেজ|অ্যানালিটিক্যাল ইঞ্জিনের নকশা — কম্পিউটারের জনক
অ্যাডা লাভলেস|প্রথম প্রোগ্রামার
জন ভন নিউম্যান|সংরক্ষিত প্রোগ্রামের ধারণা
জর্জ বুল|বুলিয়ান বীজগণিত
ব্লেইজ প্যাসকেল|যান্ত্রিক ক্যালকুলেটর প্যাসকালাইন
হারমান হলেরিথ|পাঞ্চ কার্ডভিত্তিক ট্যাবুলেটিং মেশিন
হাওয়ার্ড আইকেন|Harvard Mark I
জন মশলি ও প্রেসপার একার্ট|ENIAC
জ্যাক কিলবি|ইন্টিগ্রেটেড সার্কিট (IC)
ডগলাস এঙ্গেলবার্ট|মাউস
রে টমলিনসন|ই-মেইল (১৯৭১)
অ্যালান টুরিং|টুরিং মেশিন — তাত্ত্বিক কম্পিউটার বিজ্ঞানের ভিত্তি
ভিন্টন সার্ফ|TCP/IP — ইন্টারনেটের জনক
টিম বার্নার্স-লি|ওয়ার্ল্ড ওয়াইড ওয়েব
`);
    T.fwd(PE, 0, 1, function (r) { return r[0] + ' কোন অবদানের জন্য বিখ্যাত?'; }, tH);
    T.rev(PE, 0, 1, function (r) { return r[1] + ' — কার অবদান?'; }, tH);
    list([
      ['বিশ্বের প্রথম ইলেকট্রনিক সাধারণ-উদ্দেশ্যের ডিজিটাল কম্পিউটার কোনটি?', 'ENIAC', ['UNIVAC I', 'Mark I', 'EDSAC'], '১৯৪৬।'],
      ['প্রথম বাণিজ্যিক কম্পিউটার কোনটি?', 'UNIVAC I', ['ENIAC', 'IBM 1620', 'EDVAC']],
      ['বাংলাদেশে প্রথম কম্পিউটার কোনটি?', 'IBM 1620', ['IBM 360', 'UNIVAC I', 'ENIAC'], '১৯৬৪, পরমাণু শক্তি কেন্দ্র, ঢাকা।'],
      ['বাংলাদেশে প্রথম কম্পিউটার কোন সালে আসে?', '১৯৬৪', ['১৯৭১', '১৯৫৬', '১৯৮০']],
      ['থার্মোমিটার কোন ধরনের যন্ত্রের উদাহরণ?', 'অ্যানালগ', ['ডিজিটাল', 'হাইব্রিড', 'মাইক্রো']],
      ['হাসপাতালের ICU-তে রোগীর অবস্থা পর্যবেক্ষণের যন্ত্র সাধারণত কোন ধরনের কম্পিউটার?', 'হাইব্রিড', ['অ্যানালগ', 'মেইনফ্রেম', 'সুপার']],
      ['আবহাওয়ার পূর্বাভাসের মতো বিপুল হিসাবে কোন কম্পিউটার ব্যবহৃত হয়?', 'সুপারকম্পিউটার', ['মাইক্রোকম্পিউটার', 'মিনিকম্পিউটার', 'ট্যাবলেট']],
      ['ব্যাংক বা বিমান সংস্থার কেন্দ্রীয় বিপুল লেনদেনে কোন কম্পিউটার ব্যবহৃত হয়?', 'মেইনফ্রেম', ['মাইক্রোকম্পিউটার', 'অ্যানালগ', 'পকেট ক্যালকুলেটর']],
      ['ব্যক্তিগত কম্পিউটার (PC) কোন শ্রেণির?', 'মাইক্রোকম্পিউটার', ['মিনিকম্পিউটার', 'মেইনফ্রেম', 'সুপারকম্পিউটার']],
      ['১ নিবল সমান কত বিট?', '৪ বিট', ['৮ বিট', '২ বিট', '১৬ বিট']],
      ['কম্পিউটারের মৌলিক কার্যচক্র কোনটি?', 'ইনপুট → প্রসেস → আউটপুট', ['প্রসেস → ইনপুট → আউটপুট', 'আউটপুট → ইনপুট → প্রসেস', 'সংরক্ষণ → আউটপুট → ইনপুট']]
    ], tH);
    var LG = T.table(`
C|ডেনিস রিচি
C++|বিয়ার্নে স্ট্রুস্ট্রুপ
Java|জেমস গসলিং
Python|গুইডো ভ্যান রোসাম
JavaScript|ব্রেন্ডান আইক
PHP|রাসমুস লারডর্ফ
C#|অ্যান্ডার্স হেলসবার্গ
FORTRAN|জন ব্যাকাস
Pascal|নিকলাউস ভির্থ
BASIC|জন কেমেনি ও টমাস কার্টজ
LISP|জন ম্যাকার্থি
Smalltalk|অ্যালান কে
Ruby|ইউকিহিরো মাতসুমোতো
Linux কার্নেল|লিনাস টরভাল্ডস
`);
    T.fwd(LG, 0, 1, function (r) { return r[0] + '-এর স্রষ্টা কে?'; }, tL);
    T.rev(LG, 0, 1, function (r) { return r[1] + ' কোনটি তৈরি করেন?'; }, tL);
    var OP = T.table(`
এনক্যাপসুলেশন|ডেটা ও মেথড একসঙ্গে ক্লাসে বেঁধে বাইরের থেকে লুকানো
ইনহেরিট্যান্স|পুরোনো ক্লাসের বৈশিষ্ট্য নিয়ে নতুন ক্লাস তৈরি
পলিমরফিজম|এক নামে বহু রূপ
অ্যাবস্ট্র্যাকশন|প্রয়োজনীয় দিক দেখিয়ে অপ্রয়োজনীয় খুঁটিনাটি লুকানো
ক্লাস|অবজেক্ট তৈরির নকশা
অবজেক্ট|ক্লাসের একটি বাস্তব নমুনা
কনস্ট্রাক্টর|অবজেক্ট তৈরির সময় স্বয়ংক্রিয়ভাবে চলে; নাম ক্লাসের নামে
ডেস্ট্রাক্টর|অবজেক্ট ধ্বংসের সময় চলে; C++-এ নামের আগে ~
মেথড ওভারলোডিং|একই নামে ভিন্ন প্যারামিটারের একাধিক মেথড (কম্পাইল-টাইম)
মেথড ওভাররাইডিং|সাবক্লাসে প্যারেন্টের মেথড নতুনভাবে লেখা (রান-টাইম)
ইন্টারফেস|কেবল মেথডের ঘোষণা; জাভায় মাল্টিপল ইনহেরিট্যান্সের উপায়
অ্যাবস্ট্রাক্ট ক্লাস|যার সরাসরি অবজেক্ট তৈরি করা যায় না
`);
    T.fwd(OP, 0, 1, function (r) { return 'OOP-তে ' + r[0] + ' কী?'; }, tL);
    T.rev(OP, 0, 1, function (r) { return '“' + r[1] + '” — OOP-র কোন ধারণা?'; }, tL);
    var AC = T.table(`
private|কেবল ক্লাসের ভেতর থেকে ব্যবহারযোগ্য
public|যেকোনো জায়গা থেকে ব্যবহারযোগ্য
protected|ক্লাস ও তার সাবক্লাস থেকে ব্যবহারযোগ্য
`);
    T.fwd(AC, 0, 1, function (r) { return r[0] + ' অ্যাক্সেস স্পেসিফায়ারের সদস্য কোথা থেকে ব্যবহার করা যায়?'; }, tL);
    var LV = T.table(`
প্রথম প্রজন্মের ভাষা (1GL)|মেশিন ভাষা
দ্বিতীয় প্রজন্মের ভাষা (2GL)|অ্যাসেম্বলি ভাষা
তৃতীয় প্রজন্মের ভাষা (3GL)|উচ্চস্তরের ভাষা (C, Java)
চতুর্থ প্রজন্মের ভাষা (4GL)|SQL-এর মতো অতি উচ্চস্তরের ভাষা
পঞ্চম প্রজন্মের ভাষা (5GL)|Prolog-এর মতো যুক্তিভিত্তিক ভাষা
কম্পাইলার|পুরো প্রোগ্রাম একবারে মেশিন ভাষায় অনুবাদ করে
ইন্টারপ্রেটার|প্রোগ্রাম লাইন ধরে ধরে অনুবাদ করে চালায়
অ্যাসেম্বলার|অ্যাসেম্বলি ভাষাকে মেশিন ভাষায় অনুবাদ করে
`);
    T.fwd(LV, 0, 1, function (r) { return r[0] + ' কোনটি/কী করে?'; }, tL);
    T.rev(LV, 0, 1, function (r) { return '“' + r[1] + '” — কোনটি?'; }, tL);
    list([
      ['প্রথম অবজেক্ট-ওরিয়েন্টেড প্রোগ্রামিং ভাষা কোনটি?', 'Simula 67', ['Smalltalk', 'C++', 'Java']],
      ['C++-এ class-এর সদস্যদের ডিফল্ট অ্যাক্সেস কোনটি?', 'private', ['public', 'protected', 'friend']],
      ['C++-এ struct-এর সদস্যদের ডিফল্ট অ্যাক্সেস কোনটি?', 'public', ['private', 'protected', 'static']],
      ['রান-টাইম পলিমরফিজম অর্জনে C++-এ কোন শব্দ ব্যবহৃত হয়?', 'virtual', ['static', 'inline', 'friend']],
      ['জাভায় মাল্টিপল ইনহেরিট্যান্স কোনটির মাধ্যমে সম্ভব?', 'ইন্টারফেস', ['ক্লাস', 'প্যাকেজ', 'কনস্ট্রাক্টর']],
      ['জাভা প্রোগ্রাম কম্পাইল হয়ে কোন রূপে আসে, যা JVM চালায়?', 'বাইটকোড', ['মেশিন কোড', 'অ্যাসেম্বলি কোড', 'সোর্স কোড']],
      ['জাভা কোন সালে প্রকাশিত হয়?', '১৯৯৫', ['১৯৯১', '১৯৮৫', '২০০০']],
      ['C ভাষা কোথায় তৈরি হয়?', 'বেল ল্যাবরেটরিজ', ['মাইক্রোসফট', 'সান মাইক্রোসিস্টেমস', 'IBM']],
      ['কোন প্রোগ্রামিং ভাষা অবজেক্ট-ওরিয়েন্টেড নয়?', 'C', ['C++', 'Java', 'Python']],
      ['কনস্ট্রাক্টর সম্পর্কে কোনটি সঠিক?', 'কোনো রিটার্ন টাইপ থাকে না', ['রিটার্ন টাইপ void থাকে', 'নাম যেকোনো হতে পারে', 'অবজেক্ট ধ্বংসের সময় চলে']]
    ], tL);
    var AB = T.table(`
ALU|Arithmetic Logic Unit
CU|Control Unit
CPU|Central Processing Unit
GPU|Graphics Processing Unit
RAM|Random Access Memory
ROM|Read Only Memory
SRAM|Static Random Access Memory
DRAM|Dynamic Random Access Memory
EEPROM|Electrically Erasable Programmable Read Only Memory
BIOS|Basic Input Output System
UEFI|Unified Extensible Firmware Interface
POST|Power-On Self Test
CMOS|Complementary Metal Oxide Semiconductor
SATA|Serial Advanced Technology Attachment
PCIe|Peripheral Component Interconnect Express
NVMe|Non-Volatile Memory Express
SSD|Solid State Drive
SMPS|Switched-Mode Power Supply
UPS|Uninterruptible Power Supply
HDMI|High-Definition Multimedia Interface
DVI|Digital Visual Interface
OLED|Organic Light Emitting Diode
DMA|Direct Memory Access
RISC|Reduced Instruction Set Computer
CISC|Complex Instruction Set Computer
MIPS|Million Instructions Per Second
FLOPS|Floating-point Operations Per Second
VLSI|Very Large Scale Integration
ULSI|Ultra Large Scale Integration
EBCDIC|Extended Binary Coded Decimal Interchange Code
BCD|Binary Coded Decimal
ASCII|American Standard Code for Information Interchange
IDE|Integrated Development Environment
API|Application Programming Interface
GUI|Graphical User Interface
CLI|Command Line Interface
OOP|Object Oriented Programming
SDLC|Software Development Life Cycle
SRS|Software Requirement Specification
UML|Unified Modeling Language
DFD|Data Flow Diagram
ERD|Entity Relationship Diagram
DBMS|Database Management System
RDBMS|Relational Database Management System
SQL|Structured Query Language
DDL|Data Definition Language
DML|Data Manipulation Language
DCL|Data Control Language
TCL|Transaction Control Language
FIFO|First In First Out
LIFO|Last In First Out
LRU|Least Recently Used
FCFS|First Come First Served
SJF|Shortest Job First
XML|eXtensible Markup Language
AJAX|Asynchronous JavaScript and XML
IDS|Intrusion Detection System
IPS|Intrusion Prevention System
DDoS|Distributed Denial of Service
AES|Advanced Encryption Standard
DES|Data Encryption Standard
SHA|Secure Hash Algorithm
MD5|Message Digest 5
SSL|Secure Sockets Layer
TLS|Transport Layer Security
PKI|Public Key Infrastructure
CA|Certificate Authority
2FA|Two-Factor Authentication
IaaS|Infrastructure as a Service
PaaS|Platform as a Service
SaaS|Software as a Service
ML|Machine Learning
NLP|Natural Language Processing
AR|Augmented Reality
VR|Virtual Reality
RFID|Radio Frequency Identification
NFC|Near Field Communication
COCOMO|Constructive Cost Model
PERT|Program Evaluation and Review Technique
CPM|Critical Path Method
`);
    T.fwd(AB, 0, 1, function (r) { return r[0] + '-এর পূর্ণরূপ কী?'; }, tA);
    T.rev(AB, 0, 1, function (r) { return '“' + r[1] + '”-এর সংক্ষিপ্ত রূপ কোনটি?'; }, tA);
  });
})();
