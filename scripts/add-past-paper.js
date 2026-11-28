#!/usr/bin/env node
/* যাচাইকৃত বিগত প্রশ্নপত্র ওয়েবসাইটে যুক্ত করার সরঞ্জাম
 *
 *   node scripts/add-past-paper.js প্রশ্নপত্র.txt        লেখা (| বা ট্যাব-বিভক্ত) ফাইল থেকে
 *   node scripts/add-past-paper.js প্রশ্নপত্র.json       ব্রাউজারে তৈরি JSON ফাইল থেকে
 *   node scripts/add-past-paper.js --list                 যুক্ত প্রশ্নপত্রের তালিকা
 *   node scripts/add-past-paper.js --remove <id>          একটি প্রশ্নপত্র সরানো
 *
 * লেখা ফাইলের বিন্যাস public/js/pastparse.js-এর শুরুতে বর্ণিত। শিরোনাম, প্রতিষ্ঠান, পদ,
 * তারিখ ও উৎস ছাড়া কোনো প্রশ্নপত্র যুক্ত হবে না।
 */
const fs = require('fs');
const path = require('path');
const PastParse = require('../public/js/pastparse.js');

const DIR = path.join(__dirname, '..', 'public', 'past');
const INDEX = path.join(DIR, 'index.json');

function readIndex() {
  try { return JSON.parse(fs.readFileSync(INDEX, 'utf8')); } catch (e) { return { papers: [] }; }
}
function writeIndex(ix) {
  ix.updatedAt = new Date().toISOString();
  ix.papers.sort((a, b) => String(b.date || '').localeCompare(String(a.date || '')));
  fs.writeFileSync(INDEX, JSON.stringify(ix, null, 2) + '\n');
}
function fail(msg) { console.error('✗ ' + msg); process.exit(1); }

const args = process.argv.slice(2);
if (!args.length || args[0] === '-h' || args[0] === '--help') {
  console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 12).join('\n').replace(/^ \*?/gm, ''));
  process.exit(0);
}
fs.mkdirSync(DIR, { recursive: true });

if (args[0] === '--list') {
  const ix = readIndex();
  if (!ix.papers.length) console.log('এখনো কোনো প্রশ্নপত্র যুক্ত হয়নি।');
  ix.papers.forEach(p => console.log(`${p.id}\t${p.date || ''}\t${p.n} প্রশ্ন\t${p.title} — ${p.org}`));
  process.exit(0);
}
if (args[0] === '--remove') {
  const id = args[1] || fail('কোন প্রশ্নপত্র সরাবেন, তার id দিন');
  const ix = readIndex();
  const before = ix.papers.length;
  ix.papers = ix.papers.filter(p => p.id !== id);
  if (ix.papers.length === before) fail('এই id-র কোনো প্রশ্নপত্র নেই: ' + id);
  const f = path.join(DIR, id + '.json');
  if (fs.existsSync(f)) fs.unlinkSync(f);
  writeIndex(ix);
  console.log('✓ সরানো হয়েছে: ' + id);
  process.exit(0);
}

const src = args[0];
if (!fs.existsSync(src)) fail('ফাইল পাওয়া যায়নি: ' + src);
const raw = fs.readFileSync(src, 'utf8').replace(/^﻿/, '');
let paper;
if (/\.json$/i.test(src)) {
  try { paper = JSON.parse(raw); } catch (e) { fail('JSON পড়া যায়নি: ' + e.message); }
  // JSON-এর প্রশ্নগুলোও একই নিয়মে যাচাই
  (paper.questions || []).forEach((q, i) => {
    if (!q || !q.q || !Array.isArray(q.o) || q.o.length !== 4 || q.o.some(x => !x) || !(q.a >= 0 && q.a <= 3)) fail(`প্রশ্ন ${i + 1}: প্রশ্ন, চারটি বিকল্প ও সঠিক উত্তরের ক্রম (০–৩) প্রয়োজন`);
  });
} else {
  const r = PastParse.parse(raw);
  if (r.errors.length) {
    r.errors.forEach(e => console.error(`  লাইন ${e.line}: ${e.msg}`));
    fail(r.errors.length + 'টি লাইনে সমস্যা; ঠিক করে আবার চালান');
  }
  paper = Object.assign({}, r.meta, { questions: r.questions });
}
const miss = PastParse.check(paper);
if (miss.length) fail('যা দেওয়া হয়নি: ' + miss.join(', '));
paper.id = paper.id && /^[\w-]+$/.test(paper.id) ? paper.id : PastParse.makeId(paper);
paper.time = paper.time || paper.questions.length;

fs.writeFileSync(path.join(DIR, paper.id + '.json'), JSON.stringify(paper, null, 2) + '\n');
const ix = readIndex();
ix.papers = ix.papers.filter(p => p.id !== paper.id);
ix.papers.push({ id: paper.id, title: paper.title, org: paper.org, post: paper.post, grade: paper.grade || '', date: paper.date, source: paper.source, n: paper.questions.length, file: 'past/' + paper.id + '.json' });
writeIndex(ix);
console.log(`✓ যুক্ত হয়েছে: ${paper.title} (${paper.questions.length}টি প্রশ্ন) → public/past/${paper.id}.json`);
