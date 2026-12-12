/* ===================== প্রশ্নপত্রের লেখা থেকে কাঠামোবদ্ধ তথ্য =====================
 * ব্রাউজারের “প্রশ্নপত্র যুক্ত করুন” অংশ এবং scripts/add-past-paper.js — দুই জায়গাতেই একই নিয়ম।
 *
 * বিন্যাস (প্রতি লাইনে একটি প্রশ্ন; ঘর আলাদা হবে “|” অথবা ট্যাব দিয়ে):
 *   # শিরোনাম: …      # প্রতিষ্ঠান: …     # পদ: …     # গ্রেড: …
 *   # তারিখ: ২০২৩-০৫-১২   # উৎস: …   # সময়: ৭০   # বিষয়: বাংলা  (পরের প্রশ্নগুলোর বিষয়)
 *   # টপিক: সন্ধি  (ঐচ্ছিক; পরের প্রশ্নগুলোর টপিক — প্রশ্নব্যাংকের অধ্যায়ের নামের সঙ্গে মিললে প্রশ্নটি সংশ্লিষ্ট পাঠের সঙ্গে যুক্ত হয়)
 *   প্রশ্ন | বিকল্প ক | বিকল্প খ | বিকল্প গ | বিকল্প ঘ | সঠিক উত্তর (ক/খ/গ/ঘ, a–d, ১–৪) | ব্যাখ্যা (ঐচ্ছিক)
 */
(function () {
  var KEYS = {
    'শিরোনাম': 'title', 'title': 'title', 'প্রতিষ্ঠান': 'org', 'org': 'org', 'organization': 'org', 'organisation': 'org',
    'পদ': 'post', 'পদের নাম': 'post', 'post': 'post', 'গ্রেড': 'grade', 'grade': 'grade', 'তারিখ': 'date', 'পরীক্ষার তারিখ': 'date', 'date': 'date',
    'উৎস': 'source', 'source': 'source', 'সময়': 'time', 'time': 'time', 'নেতিবাচক': 'neg', 'negative': 'neg', 'neg': 'neg', 'বিষয়': 'subject', 'subject': 'subject', 'টপিক': 'topic', 'অধ্যায়': 'topic', 'topic': 'topic'
  };
  var LET = { 'ক': 0, 'খ': 1, 'গ': 2, 'ঘ': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3, '1': 0, '2': 1, '3': 2, '4': 3 };
  function enDigits(s) { return String(s).replace(/[০-৯]/g, function (d) { return String('০১২৩৪৫৬৭৮৯'.indexOf(d)); }); }
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0; return h.toString(36); }

  function parse(text) {
    var meta = {}, questions = [], errors = [], sub = '', top = '';
    String(text || '').replace(/\r/g, '').split('\n').forEach(function (line, i) {
      var L = line.trim();
      if (!L) return;
      if (L.charAt(0) === '#') {
        var m = L.slice(1).match(/^\s*([^:：]+)[:：]\s*(.*)$/);
        if (m) {
          var k = KEYS[m[1].trim().toLowerCase()];
          if (k === 'subject') { sub = m[2].trim(); top = ''; }
          else if (k === 'topic') top = m[2].trim();
          else if (k) meta[k] = m[2].trim();
        }
        return;
      }
      var cells = (L.indexOf('|') !== -1 ? L.split('|') : L.split('\t')).map(function (c) { return c.trim(); });
      // শিরোনাম-সারি (যেমন “প্রশ্ন | ক | খ | গ | ঘ | সঠিক উত্তর”) নীরবে বাদ
      if (!questions.length && /^(প্রশ্ন|question)$/i.test(cells[0]) && /(সঠিক|উত্তর|answer)/i.test(cells[5] || '')) return;
      if (cells.length < 6) { errors.push({ line: i + 1, msg: 'কমপক্ষে ছয়টি ঘর দরকার: প্রশ্ন, চারটি বিকল্প ও সঠিক উত্তর' }); return; }
      var q = cells[0], o = cells.slice(1, 5), ans = cells[5], e = cells.slice(6).join(' | ').trim();
      if (!q) { errors.push({ line: i + 1, msg: 'প্রশ্নের ঘর ফাঁকা' }); return; }
      if (o.some(function (x) { return !x; })) { errors.push({ line: i + 1, msg: 'চারটি বিকল্পের কোনো একটি ফাঁকা' }); return; }
      if (o.some(function (x, j) { return o.indexOf(x) !== j; })) { errors.push({ line: i + 1, msg: 'একই বিকল্প দুবার লেখা হয়েছে' }); return; }
      var key = enDigits(ans).toLowerCase().replace(/[()\[\].)\s]/g, '');
      var a = key in LET ? LET[key] : o.indexOf(ans);
      if (a < 0) { errors.push({ line: i + 1, msg: 'সঠিক উত্তর বোঝা যায়নি (“' + ans + '”); ক/খ/গ/ঘ, a–d বা ১–৪ লিখুন' }); return; }
      var item = { q: q, o: o, a: a };
      if (e) item.e = e;
      if (sub) item.subject = sub;
      if (top) item.topic = top;
      questions.push(item);
    });
    if (meta.time) meta.time = +enDigits(meta.time).replace(/[^\d.]/g, '') || undefined;
    if (meta.neg) meta.neg = +enDigits(meta.neg).replace(/[^\d.]/g, '') || 0;
    if (meta.date) meta.date = enDigits(meta.date);
    if (meta.grade) meta.grade = enDigits(meta.grade);
    return { meta: meta, questions: questions, errors: errors };
  }

  function makeId(meta) {
    var d = String(meta.date || '').replace(/[^\d]/g, '').slice(0, 8);
    return 'p' + (d || 'x') + '-' + hash([meta.title, meta.org, meta.post, meta.date].join('|')).slice(0, 6);
  }

  // প্রকাশের আগে ন্যূনতম শর্ত
  function check(paper) {
    var miss = [];
    if (!paper.title) miss.push('শিরোনাম');
    if (!paper.org) miss.push('প্রতিষ্ঠান');
    if (!paper.post) miss.push('পদ');
    if (!paper.date) miss.push('পরীক্ষার তারিখ বা সাল');
    if (!paper.source) miss.push('উৎস');
    if (!paper.questions || !paper.questions.length) miss.push('অন্তত একটি প্রশ্ন');
    return miss;
  }

  var api = { parse: parse, makeId: makeId, check: check, hash: hash };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (typeof window !== 'undefined') window.PastParse = api;
})();
