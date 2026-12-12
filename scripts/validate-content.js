#!/usr/bin/env node
/*
 * কনটেন্টের মান যাচাই: npm run validate
 * ভুল থাকলে তালিকা দেখিয়ে exit code 1 দেয় — commit-এর আগে অবশ্যই চালান।
 *
 * যা যাচাই হয়:
 *  - catalog.json-এর প্রতিটি ফাইল আছে ও ত্রুটি ছাড়া চলে; বিষয়ের id মেলে
 *  - পাঠের id সারা ওয়েবসাইটে অনন্য; শিরোনাম ও html আছে; imp ১–৩
 *  - প্রতিটি প্রশ্নে অন্তত ৪টি ভিন্ন বিকল্প, সঠিক উত্তরের সূচক বৈধ; ফ্ল্যাশকার্ড [প্রশ্ন, উত্তর]
 *  - প্রশ্নব্যাংকে প্রতিটি প্রস্তুত বিষয়ে লক্ষ্যমাত্রার (QB.TARGET) সমান প্রশ্ন
 *  - catalog-এর imp ও topicMap যেসব পাঠ ও অধ্যায়ের কথা বলে, সেগুলো সত্যিই আছে
 *  - pyq-তে উল্লিখিত প্রশ্নপত্র public/past/index.json-এ আছে
 *  - volatile (পরিবর্তনশীল) পাঠে asOf তারিখ ও src উৎস আছে
 *  - কৌশলের id প্রতিটি বিষয়ে অনন্য
 *  - manifest.js সর্বশেষ কনটেন্ট থেকে তৈরি কি না
 */
const fs = require('fs');
const path = require('path');
const { loadAll, contentHash, PACKS, PUBLIC } = require('./lib/content');

const errs = [];
const warns = [];
const E = (m) => errs.push(m);
const W = (m) => warns.push(m);

const { catalog, win, errors, files } = loadAll();
errors.forEach(E);

let pastIds = new Set();
try { pastIds = new Set((JSON.parse(fs.readFileSync(path.join(PUBLIC, 'past', 'index.json'), 'utf8')).papers || []).map((p) => p.id)); } catch (e) { W('past/index.json পড়া যায়নি'); }

const lessonIds = new Map();
function checkQ(q, where) {
  if (!q || typeof q.q !== 'string' || !q.q.trim()) return E(where + ': প্রশ্নের লেখা নেই');
  if (!Array.isArray(q.o) || q.o.length < 4) E(where + ': অন্তত ৪টি বিকল্প দরকার');
  else {
    const norm = q.o.map((x) => String(x).replace(/<[^>]+>/g, '').trim());
    if (new Set(norm).size !== norm.length) E(where + ': একই বিকল্প দুবার — ' + norm.join(' | '));
    if (norm.some((x) => !x)) E(where + ': ফাঁকা বিকল্প');
  }
  if (!Number.isInteger(q.a) || q.a < 0 || !q.o || q.a >= q.o.length) E(where + ': সঠিক উত্তরের সূচক (a) অবৈধ');
  if (q.imp != null && ![1, 2, 3].includes(q.imp)) E(where + ': imp ১, ২ বা ৩ হতে হবে');
  (q.pyq || []).forEach((pid) => { if (!pastIds.has(pid)) E(where + ': pyq-তে অজানা প্রশ্নপত্র ' + pid); });
}

for (const sid of Object.keys(catalog.subjects)) {
  const c = catalog.subjects[sid];
  if (!(c.files || []).length) {
    if (!(c.planned || []).length) W(sid + ': কোনো ফাইল বা পরিকল্পিত পাঠ নেই');
    continue;
  }
  const s = win.PREP.find((x) => x.id === sid);
  if (!s) { E(sid + ': PREP.push({ id: \'' + sid + '\' … }) পাওয়া যায়নি'); continue; }
  if (win.PREP.filter((x) => x.id === sid).length > 1) E(sid + ': একই বিষয় একাধিকবার PREP.push করা হয়েছে');
  ['name', 'emoji', 'color'].forEach((k) => { if (!s[k]) E(sid + ': বিষয়ের ' + k + ' নেই'); });
  s.lessons.forEach((l, li) => {
    const where = sid + '/' + (l.id || '#' + li);
    if (!l.id || !/^[a-z0-9-]+$/.test(l.id)) E(where + ': পাঠের id ছোট হাতের ইংরেজি, সংখ্যা ও - দিয়ে হবে');
    if (lessonIds.has(l.id)) E(where + ': পাঠের id আগে ' + lessonIds.get(l.id) + '-এ ব্যবহৃত');
    lessonIds.set(l.id, sid);
    if (!l.title) E(where + ': শিরোনাম নেই');
    if (!l.html || l.html.length < 200) E(where + ': html নেই বা খুব ছোট');
    if (l.imp != null && ![1, 2, 3].includes(l.imp)) E(where + ': imp ১, ২ বা ৩ হতে হবে');
    if (l.volatile && (!l.asOf || !(l.src || []).length)) E(where + ': পরিবর্তনশীল পাঠে asOf ও src দরকার');
    const opens = (l.html.match(/<(div|table|ul|ol|figure|section)\b/g) || []).length;
    const closes = (l.html.match(/<\/(div|table|ul|ol|figure|section)>/g) || []).length;
    if (opens !== closes) E(where + ': html-এ খোলা ও বন্ধ ট্যাগের সংখ্যা মেলে না (' + opens + '/' + closes + ')');
    (l.quiz || []).forEach((q, i) => checkQ(q, where + ' প্রশ্ন ' + (i + 1)));
    if (!(l.quiz || []).length) W(where + ': অনুশীলনী নেই');
    (l.flash || []).forEach((f, i) => { if (!Array.isArray(f) || f.length !== 2 || !f[0] || !f[1]) E(where + ' ফ্ল্যাশকার্ড ' + (i + 1) + ': [প্রশ্ন, উত্তর] আকারে হবে'); });
    ['tricks', 'traps'].forEach((k) => (l[k] || []).forEach((x, i) => { if (!x || !x.t || !x.b) E(where + ' ' + k + ' ' + (i + 1) + ': {t, b} দরকার'); }));
  });
  Object.keys(c.imp || {}).forEach((lid) => { if (!s.lessons.some((l) => l.id === lid)) E(sid + ': catalog imp-এ অজানা পাঠ ' + lid); });
  const bank = win.QB.build(sid);
  if (bank.length < win.QB.TARGET) E(sid + ': প্রশ্নব্যাংকে ' + bank.length + 'টি প্রশ্ন; লক্ষ্য ' + win.QB.TARGET);
  bank.forEach((q) => { if (q.src === 'bank') checkQ(q, sid + ' প্রশ্নব্যাংক “' + String(q.q).slice(0, 40) + '”'); });
  const topicNames = new Set(win.QB.topics(sid).map((t) => t.t));
  Object.keys(c.topicMap || {}).forEach((t) => {
    if (!topicNames.has(t)) W(sid + ': topicMap-এর অধ্যায় “' + t + '” প্রশ্নব্যাংকে নেই');
    if (!s.lessons.some((l) => l.id === c.topicMap[t])) E(sid + ': topicMap-এ অজানা পাঠ ' + c.topicMap[t]);
  });
  const tr = (win.TRICKS.subjects || {})[sid] || [];
  const tids = new Set();
  tr.forEach((it) => { if (!it.id || !it.t || !it.b) E(sid + ' কৌশল: id, t, b দরকার'); if (tids.has(it.id)) E(sid + ' কৌশল: id দ্বিগুণ ' + it.id); tids.add(it.id); });
}

win.PREP.forEach((s) => { if (!catalog.subjects[s.id]) E('catalog.json-এ নেই এমন বিষয়: ' + s.id); });

// manifest সর্বশেষ কি না
try {
  const m = fs.readFileSync(path.join(PACKS, 'manifest.js'), 'utf8').match(/"version":"([0-9a-f]+)"/);
  if (!m || m[1] !== contentHash(files)) E('manifest.js পুরোনো — চালান: npm run index');
} catch (e) { E('manifest.js নেই — চালান: npm run index'); }

warns.forEach((m) => console.warn('সতর্কতা: ' + m));
if (errs.length) {
  console.error('\n' + errs.length + 'টি ত্রুটি:\n  ' + errs.slice(0, 200).join('\n  ') + (errs.length > 200 ? '\n  …' : ''));
  process.exit(1);
}
console.log('কনটেন্ট যাচাই সফল: ' + lessonIds.size + 'টি পাঠ, ' + win.PREP.length + 'টি বিষয়' + (warns.length ? ' (' + warns.length + 'টি সতর্কতা)' : ''));
