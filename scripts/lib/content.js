/*
 * কনটেন্ট-প্যাক পড়ার সাধারণ সহায়ক (build-index ও validate-content স্ক্রিপ্ট ব্যবহার করে)।
 * ব্রাউজারের মতো একটি স্যান্ডবক্সে util.js (H সহায়ক), qbank.js (প্রশ্নব্যাংক ইঞ্জিন) ও সব প্যাক চালায়।
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..', '..');
const PUBLIC = path.join(ROOT, 'public');
const PACKS = path.join(PUBLIC, 'packs');

function readCatalog() {
  return JSON.parse(fs.readFileSync(path.join(PACKS, 'catalog.json'), 'utf8'));
}

function packFile(rel) { return path.join(PACKS, rel); }

/** সব প্যাক স্যান্ডবক্সে চালিয়ে PREP, QB, TRICKS, PREP_INTRO ফেরত দেয় */
function loadAll(opts) {
  opts = opts || {};
  const catalog = readCatalog();
  const w = { console };
  w.window = w;
  w.PREP = [];
  w.TRICKS = { general: [], subjects: {} };
  const ctx = vm.createContext(w);
  const run = (file, label) => {
    const code = fs.readFileSync(file, 'utf8');
    // কনটেন্ট ফাইলে H, PREP, addLessons, QB, TRICKS সরাসরি নামে ব্যবহৃত হয়
    vm.runInContext('var H=window.H,PREP=window.PREP,addLessons=window.addLessons,QB=window.QB,TRICKS=window.TRICKS;\n' + code, ctx, { filename: label || file });
  };
  run(path.join(PUBLIC, 'js', 'util.js'), 'js/util.js');
  run(path.join(PUBLIC, 'js', 'qbank.js'), 'js/qbank.js');
  const errors = [];
  const files = [];
  for (const rel of [catalog.core.intros, catalog.core.tricks]) {
    try { run(packFile(rel), rel); files.push(rel); } catch (e) { errors.push(rel + ': ' + e.message); }
  }
  for (const sid of Object.keys(catalog.subjects)) {
    for (const rel of catalog.subjects[sid].files || []) {
      if (!fs.existsSync(packFile(rel))) { errors.push(sid + ': ফাইল পাওয়া যায়নি — ' + rel); continue; }
      try { run(packFile(rel), rel); files.push(rel); } catch (e) { errors.push(rel + ': ' + (e && e.stack ? e.stack.split('\n').slice(0, 2).join(' ') : e)); }
    }
  }
  return { catalog, win: w, errors, files };
}

/** প্যাকগুলোর বিষয়বস্তু থেকে সংস্করণ-চিহ্ন (ক্যাশ ভাঙার জন্য) */
function contentHash(files) {
  const h = crypto.createHash('sha1');
  const list = files.slice().sort();
  list.push('catalog.json');
  // লাইন-শেষ (CRLF/LF) বাদ দিয়ে হ্যাশ, যাতে git checkout-এ সংস্করণ না বদলায়
  const norm = function (p) { return fs.readFileSync(p, 'utf8').replace(/\r\n/g, '\n'); };
  for (const rel of list) { h.update(rel); h.update(norm(packFile(rel))); }
  h.update(norm(path.join(PUBLIC, 'js', 'qbank.js')));
  return h.digest('hex').slice(0, 10);
}

function plain(html) {
  return String(html || '')
    .replace(/<(script|style|svg)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ').trim();
}

module.exports = { ROOT, PUBLIC, PACKS, readCatalog, loadAll, contentHash, plain, packFile };
