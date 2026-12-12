#!/usr/bin/env node
/* ব্যবহারকারীর জমা পর্যালোচনা: প্রশ্নে ভুলের রিপোর্ট ও বিগত প্রশ্নপত্রের ছবি
 *
 *   node scripts/review-submissions.js                   সারসংক্ষেপ: অপেক্ষমাণ প্রশ্নপত্র ও রিপোর্ট
 *   node scripts/review-submissions.js papers            অপেক্ষমাণ প্রশ্নপত্রের তালিকা (ছবির ঠিকানাসহ)
 *   node scripts/review-submissions.js approve <id>      প্রশ্নপত্র অনুমোদন (approved/ ফোল্ডারে যায়)
 *   node scripts/review-submissions.js reject <id> [কারণ] প্রশ্নপত্র বাতিল (rejected/ ফোল্ডারে যায়)
 *   node scripts/review-submissions.js reports           প্রশ্নভিত্তিক রিপোর্ট (বেশি রিপোর্ট আগে)
 *   node scripts/review-submissions.js resolve <qid>     একটি প্রশ্নের সব রিপোর্ট নিষ্পন্ন (reports-done.jsonl-এ যায়)
 *
 * অনুমোদিত প্রশ্নপত্রের ছবি থেকে প্রশ্নগুলো লিখে scripts/add-past-paper.js দিয়ে যুক্ত করুন।
 * মূল প্রশ্নপত্রের সঙ্গে মিলিয়ে না দেখে কোনো প্রশ্নে “পরীক্ষায় এসেছে” চিহ্ন বসাবেন না।
 */
const fs = require('fs');
const path = require('path');

const DATA = path.join(__dirname, '..', 'data');
const SUB = path.join(DATA, 'submissions');
const REPORTS = path.join(DATA, 'reports.jsonl');
const DONE = path.join(DATA, 'reports-done.jsonl');
const REASON = { answer: 'সঠিক উত্তর ভুল', explain: 'ব্যাখ্যায় ভুল', typo: 'বানান/ছাপা', outdated: 'তথ্য পুরোনো', options: 'একাধিক/কোনোটিই নয়', other: 'অন্যান্য' };

function fail(m) { console.error('✗ ' + m); process.exit(1); }
function pending() {
  const dir = path.join(SUB, 'pending');
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith('.json')).map((f) => JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'))).sort((a, b) => a.at.localeCompare(b.at));
}
function reports(file = REPORTS) {
  if (!fs.existsSync(file)) return [];
  return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => { try { return JSON.parse(l); } catch (e) { return null; } }).filter(Boolean);
}
function move(id, to, extra) {
  const from = path.join(SUB, 'pending'), dest = path.join(SUB, to);
  const jf = path.join(from, id + '.json');
  if (!/^[a-z0-9]+$/.test(id) || !fs.existsSync(jf)) fail('এই id-র অপেক্ষমাণ প্রশ্নপত্র নেই: ' + id);
  const meta = Object.assign(JSON.parse(fs.readFileSync(jf, 'utf8')), extra, { reviewedAt: new Date().toISOString() });
  fs.mkdirSync(dest, { recursive: true });
  fs.renameSync(path.join(from, meta.file), path.join(dest, meta.file));
  fs.writeFileSync(path.join(dest, id + '.json'), JSON.stringify(meta, null, 2) + '\n');
  fs.unlinkSync(jf);
  return meta;
}
function byQuestion(list) {
  const g = {};
  list.forEach((r) => { (g[r.qid] = g[r.qid] || { qid: r.qid, q: r.q, ans: r.ans, sid: r.sid, items: [] }).items.push(r); });
  return Object.values(g).sort((a, b) => b.items.length - a.items.length);
}

const [cmd, arg, ...rest] = process.argv.slice(2);
if (cmd === '-h' || cmd === '--help') { console.log(fs.readFileSync(__filename, 'utf8').split('\n').slice(1, 14).join('\n').replace(/^ \*?/gm, '')); process.exit(0); }

if (!cmd) {
  const P = pending(), R = reports(), G = byQuestion(R);
  console.log(`অপেক্ষমাণ প্রশ্নপত্র: ${P.length}টি`);
  console.log(`খোলা রিপোর্ট: ${R.length}টি (${G.length}টি প্রশ্নে)`);
  const cnt = {}; R.forEach((r) => { cnt[r.reason] = (cnt[r.reason] || 0) + 1; });
  Object.keys(cnt).forEach((k) => console.log(`  · ${REASON[k] || k}: ${cnt[k]}`));
  if (G.length) { console.log('\nসবচেয়ে বেশি রিপোর্ট হওয়া প্রশ্ন:'); G.slice(0, 5).forEach((g) => console.log(`  ${g.items.length}× [${g.qid}] ${g.q.slice(0, 70)}`)); }
  console.log('\nবিস্তারিত: papers | reports  (--help দেখুন)');
  process.exit(0);
}
if (cmd === 'papers') {
  const P = pending();
  if (!P.length) console.log('কোনো অপেক্ষমাণ প্রশ্নপত্র নেই।');
  P.forEach((p) => console.log(`${p.id}\t${p.date}\t${p.post} — ${p.org}${p.note ? '\n\tমন্তব্য: ' + p.note : ''}\n\tছবি: ${path.join(SUB, 'pending', p.file)}`));
  process.exit(0);
}
if (cmd === 'approve') {
  const m = move(arg || fail('id দিন'), 'approved', { status: 'approved' });
  console.log(`✓ অনুমোদিত: ${m.post} — ${m.org} (${m.date})\n  ছবি: ${path.join(SUB, 'approved', m.file)}\n  এবার প্রশ্নগুলো লিখে যুক্ত করুন: node scripts/add-past-paper.js <ফাইল>`);
  process.exit(0);
}
if (cmd === 'reject') {
  const m = move(arg || fail('id দিন'), 'rejected', { status: 'rejected', why: rest.join(' ') });
  console.log(`✓ বাতিল: ${m.post} — ${m.org}`);
  process.exit(0);
}
if (cmd === 'reports') {
  const G = byQuestion(reports());
  if (!G.length) console.log('কোনো খোলা রিপোর্ট নেই।');
  G.forEach((g) => {
    console.log(`\n${g.items.length}× [${g.qid}] (${g.sid || '—'})\n  প্রশ্ন: ${g.q}\n  বর্তমান উত্তর: ${g.ans || '—'}`);
    g.items.forEach((r) => console.log(`  - ${r.at.slice(0, 10)} ${REASON[r.reason] || r.reason}${r.note ? ': ' + r.note : ''}`));
  });
  process.exit(0);
}
if (cmd === 'resolve') {
  const qid = arg || fail('প্রশ্নের qid দিন');
  const R = reports(), keep = R.filter((r) => r.qid !== qid), done = R.filter((r) => r.qid === qid);
  if (!done.length) fail('এই qid-র কোনো খোলা রিপোর্ট নেই: ' + qid);
  fs.appendFileSync(DONE, done.map((r) => JSON.stringify(Object.assign(r, { resolvedAt: new Date().toISOString() }))).join('\n') + '\n');
  fs.writeFileSync(REPORTS, keep.map((r) => JSON.stringify(r)).join('\n') + (keep.length ? '\n' : ''));
  console.log(`✓ ${done.length}টি রিপোর্ট নিষ্পন্ন: ${qid}`);
  process.exit(0);
}
fail('অজানা আদেশ: ' + cmd + ' (--help দেখুন)');
