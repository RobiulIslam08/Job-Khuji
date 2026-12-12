#!/usr/bin/env node
/*
 * প্যাকের সূচি তৈরি: public/packs/manifest.js ও public/packs/search.js
 * চালানো: npm run index   (কনটেন্ট বা catalog.json বদলালে প্রতিবার)
 *
 * manifest.js-এ থাকে বিষয়, পাঠের শিরোনাম, গুরুত্ব, প্রশ্নসংখ্যা ও প্যাকের আকার — ফলে পুরো কনটেন্ট
 * না নামিয়েই সূচিপত্র, শেখার পথ ও দক্ষতা মানচিত্র দেখানো যায়। কনটেন্ট নামে কেবল পাঠ খুললে।
 */
const fs = require('fs');
const path = require('path');
const { loadAll, contentHash, plain, packFile, PACKS } = require('./lib/content');

const { catalog, win, errors, files } = loadAll();
if (errors.length) {
  console.error('প্যাক চালাতে সমস্যা:\n  ' + errors.join('\n  '));
  process.exit(1);
}

const INTRO = win.PREP_INTRO || {};
const bytes = (list) => list.reduce((a, rel) => a + fs.statSync(packFile(rel)).size, 0);
const trackOf = {};
catalog.tracks.forEach((t) => t.subjects.forEach((sid) => { if (!trackOf[sid]) trackOf[sid] = t.id; }));

const subjects = [];
const search = [];
for (const sid of Object.keys(catalog.subjects)) {
  const c = catalog.subjects[sid];
  const s = win.PREP.find((x) => x.id === sid);
  const ready = !!(s && (c.files || []).length);
  const lessons = ready ? s.lessons.map((l) => {
    const words = plain(l.html).split(' ').length;
    search.push({ id: l.id, s: sid, t: l.title, m: l.summary || '', x: plain((INTRO[l.id] || '') + ' ' + (l.html || '')) });
    return {
      id: l.id, title: l.title, summary: l.summary || '',
      imp: l.imp || (c.imp && c.imp[l.id]) || 2,
      nq: (l.quiz || []).length, nf: (l.flash || []).length,
      min: Math.max(4, Math.round(words / 110))
    };
  }) : [];
  const bank = ready ? win.QB.build(sid).length : 0;
  const topics = ready ? win.QB.topics(sid) : [];
  subjects.push({
    id: sid,
    name: (s && s.name) || c.name,
    emoji: (s && s.emoji) || c.emoji || '•',
    color: (s && s.color) || c.color || '#64748b',
    desc: (s && s.desc) || c.desc || '',
    about: INTRO['subject:' + sid] || c.about || '',
    track: trackOf[sid] || 'general',
    ready,
    files: c.files || [],
    bytes: bytes(c.files || []),
    bank,
    topics: topics.map((t) => [t.t, t.n]),
    tricks: ((win.TRICKS.subjects || {})[sid] || []).length,
    topicMap: c.topicMap || {},
    lessons,
    planned: (c.planned || []).map((p) => ({ title: p[0], imp: p[1] || 2 }))
  });
}

const tricks = [];
(win.TRICKS.general || []).forEach((it) => tricks.push({ s: null, id: it.id, t: it.t, q: it.q || null }));
Object.keys(win.TRICKS.subjects || {}).forEach((sid) => win.TRICKS.subjects[sid].forEach((it) => tricks.push({ s: sid, id: it.id, t: it.t, q: it.q || null })));

const version = contentHash(files);
const manifest = {
  version,
  built: new Date().toISOString(),
  core: {
    intros: { file: catalog.core.intros, bytes: bytes([catalog.core.intros]) },
    tricks: { file: catalog.core.tricks, bytes: bytes([catalog.core.tricks]), n: (win.TRICKS.general || []).length }
  },
  tracks: catalog.tracks.map((t) => ({ id: t.id, kind: t.kind, name: t.name, desc: t.desc, subjects: t.subjects })),
  subjects,
  tricks
};

const head = '/* স্বয়ংক্রিয়ভাবে তৈরি (scripts/build-index.js) — হাতে বদলাবেন না। নতুন করে তৈরি করতে: npm run index */\n';
fs.writeFileSync(path.join(PACKS, 'manifest.js'), head + 'window.MANIFEST = ' + JSON.stringify(manifest) + ';\n');
fs.writeFileSync(path.join(PACKS, 'search.js'), head + 'window.SEARCH_INDEX = ' + JSON.stringify(search) + ';\n');

const ready = subjects.filter((s) => s.ready);
console.log('manifest.js তৈরি হলো — সংস্করণ ' + version);
console.log('  প্রস্তুত বিষয়: ' + ready.length + ', পাঠ: ' + ready.reduce((a, s) => a + s.lessons.length, 0) +
  ', প্রশ্নব্যাংক: ' + ready.reduce((a, s) => a + s.bank, 0) + ', কৌশল: ' + tricks.length);
console.log('  পরিকল্পিত (লেখা বাকি) পাঠ: ' + subjects.reduce((a, s) => a + s.planned.length, 0));
console.log('  manifest.js: ' + (fs.statSync(path.join(PACKS, 'manifest.js')).size / 1024).toFixed(1) + ' KB, search.js: ' +
  (fs.statSync(path.join(PACKS, 'search.js')).size / 1024).toFixed(1) + ' KB');
