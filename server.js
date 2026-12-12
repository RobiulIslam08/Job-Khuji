/*
 * চাকরি খুঁজি — সার্ভার
 * চালানো:  node server.js      (ডিফল্ট পোর্ট 3000)
 * পরিবেশ চলক: PORT, REFRESH_MINUTES (ডিফল্ট ১৫ মিনিট পরপর নতুন সার্কুলার খোঁজা হয়)
 * কোনো বাইরের npm প্যাকেজ লাগে না — শুধু Node.js 18+।
 *
 * ব্যবহারকারীর জমা: POST /api/report (প্রশ্নে ভুল জানানো) → data/reports.jsonl
 *                    POST /api/submit (বিগত প্রশ্নপত্রের ছবি) → data/submissions/pending/
 * পর্যালোচনা: node scripts/review-submissions.js
 * প্রক্সির পেছনে চালালে TRUST_PROXY=1 দিন (তখন X-Forwarded-For থেকে ঠিকানা নেওয়া হয়)।
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { refresh, fetchDetails, fetchUpdates, JOBS_FILE, UPDATES_FILE, readJson } = require('./lib/fetcher');

const PORT = Number(process.env.PORT) || 3000;
const REFRESH_MINUTES = Math.max(5, Number(process.env.REFRESH_MINUTES) || 15);
const PUBLIC = path.join(__dirname, 'public');
const DATA = path.join(__dirname, 'data');
const REPORTS_FILE = path.join(DATA, 'reports.jsonl');
const SUB_DIR = path.join(DATA, 'submissions');

/* ---------- ব্যবহারকারীর জমা: আকার ও হার-সীমা ---------- */
const LIMITS = {
  report: { bytes: 4 * 1024, max: 30, windowMs: 3600e3 },          // প্রতি ঠিকানায় ঘণ্টায় ৩০টি রিপোর্ট
  submit: { bytes: 1500 * 1024, max: 5, windowMs: 24 * 3600e3 }    // দিনে ৫টি প্রশ্নপত্র, ছবি ≤ ১ MB
};
const MAX_PENDING = 500, MAX_REPORTS_BYTES = 20 * 1024 * 1024;
const hits = new Map();
function clientIp(req) {
  const xf = process.env.TRUST_PROXY === '1' && String(req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  return xf || req.socket.remoteAddress || '?';
}
function rateLimited(req, kind) {
  const L = LIMITS[kind], key = kind + ':' + clientIp(req), now = Date.now();
  const arr = (hits.get(key) || []).filter((t) => now - t < L.windowMs);
  if (arr.length >= L.max) { hits.set(key, arr); return true; }
  arr.push(now); hits.set(key, arr);
  return false;
}
setInterval(() => { const now = Date.now(); for (const [k, arr] of hits) if (!arr.some((t) => now - t < 24 * 3600e3)) hits.delete(k); }, 3600e3).unref();
function readBody(req, max) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => { size += c.length; if (size > max) { reject(Object.assign(new Error('বেশি বড়'), { status: 413 })); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}
const clean = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').trim().slice(0, n);
const REASONS = ['answer', 'explain', 'typo', 'outdated', 'options', 'other'];
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
function imageKind(buf) {
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'jpg';
  if (buf.slice(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'png';
  if (buf.slice(0, 4).toString('latin1') === 'RIFF' && buf.slice(8, 12).toString('latin1') === 'WEBP') return 'webp';
  return null;
}
async function handleUserPost(req, res, kind) {
  if (req.method !== 'POST') return json(req, res, 405, { error: 'শুধু POST' }, { Allow: 'POST' });
  if (!/application\/json/.test(req.headers['content-type'] || '')) return json(req, res, 415, { error: 'JSON দরকার' });
  if (rateLimited(req, kind)) return json(req, res, 429, { error: 'অল্প সময়ে অনেকবার পাঠানো হয়েছে; পরে চেষ্টা করুন' }, { 'Retry-After': String(Math.round(LIMITS[kind].windowMs / 1000)) });
  let body;
  try { body = JSON.parse(await readBody(req, LIMITS[kind].bytes)); } catch (e) { return json(req, res, e.status || 400, { error: e.status === 413 ? 'বেশি বড়' : 'তথ্য পড়া যায়নি' }); }
  if (!body || typeof body !== 'object') return json(req, res, 400, { error: 'তথ্য পড়া যায়নি' });
  fs.mkdirSync(DATA, { recursive: true });
  if (kind === 'report') {
    const r = { id: newId(), at: new Date().toISOString(), qid: clean(body.qid, 120), sid: clean(body.sid, 40), lesson: clean(body.lesson, 60), q: clean(body.q, 400), ans: clean(body.ans, 200), reason: REASONS.includes(body.reason) ? body.reason : 'other', note: clean(body.note, 600), v: clean(body.v, 40) };
    if (!r.qid || !r.q) return json(req, res, 400, { error: 'প্রশ্নের তথ্য নেই' });
    if (fs.existsSync(REPORTS_FILE) && fs.statSync(REPORTS_FILE).size > MAX_REPORTS_BYTES) return json(req, res, 503, { error: 'রিপোর্টের খাতা পূর্ণ; পরে চেষ্টা করুন' });
    fs.appendFileSync(REPORTS_FILE, JSON.stringify(r) + '\n');
    return json(req, res, 201, { ok: true, id: r.id });
  }
  const m = /^data:image\/(jpeg|png|webp);base64,([A-Za-z0-9+/=]+)$/.exec(String(body.img || ''));
  if (!m) return json(req, res, 400, { error: 'ছবি দরকার (JPG/PNG/WEBP)' });
  const img = Buffer.from(m[2], 'base64'), ext = imageKind(img);
  if (!ext || img.length > 1024 * 1024) return json(req, res, 400, { error: 'ছবিটি সঠিক নয় বা ১ MB-এর বেশি' });
  const meta = { id: newId(), at: new Date().toISOString(), status: 'pending', post: clean(body.post, 160), org: clean(body.org, 160), date: clean(body.date, 10), note: clean(body.note, 500) };
  if (!meta.post || !meta.org || !/^\d{4}-\d{2}-\d{2}$/.test(meta.date)) return json(req, res, 400, { error: 'পদ, প্রতিষ্ঠান ও তারিখ দরকার' });
  const dir = path.join(SUB_DIR, 'pending');
  fs.mkdirSync(dir, { recursive: true });
  if (fs.readdirSync(dir).filter((f) => f.endsWith('.json')).length >= MAX_PENDING) return json(req, res, 503, { error: 'পর্যালোচনার তালিকা পূর্ণ; পরে চেষ্টা করুন' });
  meta.file = meta.id + '.' + ext;
  fs.writeFileSync(path.join(dir, meta.file), img);
  fs.writeFileSync(path.join(dir, meta.id + '.json'), JSON.stringify(meta, null, 2) + '\n');
  return json(req, res, 201, { ok: true, id: meta.id });
}

const state = { lastRun: null, lastError: null, nextRun: null, added: 0 };

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function send(req, res, status, body, type, extra = {}) {
  const headers = Object.assign({ 'Content-Type': type, 'X-Content-Type-Options': 'nosniff' }, extra);
  let buf = Buffer.isBuffer(body) ? body : Buffer.from(body);
  if (buf.length > 1024 && /\bgzip\b/.test(req.headers['accept-encoding'] || '') && /text|json|javascript|svg|manifest/.test(type)) {
    buf = zlib.gzipSync(buf);
    headers['Content-Encoding'] = 'gzip';
    headers['Vary'] = 'Accept-Encoding';
  }
  headers['Content-Length'] = buf.length;
  res.writeHead(status, headers);
  res.end(req.method === 'HEAD' ? undefined : buf);
}
const json = (req, res, status, obj, extra) =>
  send(req, res, status, JSON.stringify(obj), MIME['.json'], Object.assign({ 'Cache-Control': 'no-cache', 'Access-Control-Allow-Origin': '*' }, extra));

async function runRefresh() {
  try {
    const r = await refresh();
    state.added = r.added;
    state.lastError = null;
  } catch (e) {
    state.lastError = String(e && e.message || e);
    console.error('[fetch] ব্যর্থ:', state.lastError);
  } finally {
    state.lastRun = new Date().toISOString();
    state.nextRun = new Date(Date.now() + REFRESH_MINUTES * 60e3).toISOString();
  }
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const p = decodeURIComponent(url.pathname);

    if (p === '/api/jobs') {
      if (!fs.existsSync(JOBS_FILE)) await runRefresh();
      const stat = fs.statSync(JOBS_FILE);
      const etag = '"' + stat.mtimeMs.toString(36) + '"';
      if (req.headers['if-none-match'] === etag) { res.writeHead(304, { ETag: etag }); return res.end(); }
      const data = readJson(JOBS_FILE, { jobs: [] });
      delete data.firstSeen;
      data.server = { refreshMinutes: REFRESH_MINUTES, lastRun: state.lastRun, nextRun: state.nextRun, lastError: state.lastError };
      return json(req, res, 200, data, { ETag: etag });
    }

    if (p === '/api/updates') {
      if (!fs.existsSync(UPDATES_FILE)) await fetchUpdates().catch(() => null);
      return json(req, res, 200, readJson(UPDATES_FILE, { notices: [], results: [], admits: [] }));
    }

    const m = p.match(/^\/api\/jobs\/(\d+)$/);
    if (m) {
      const data = readJson(JOBS_FILE, { jobs: [] });
      let job = (data.jobs || []).find((j) => String(j.id) === m[1]);
      if (job && !job.details) job = Object.assign({}, job, { details: await fetchDetails(m[1]).catch(() => null) });
      if (!job) return json(req, res, 404, { error: 'পাওয়া যায়নি' });
      return json(req, res, 200, job);
    }

    if (p === '/api/report') return handleUserPost(req, res, 'report');
    if (p === '/api/submit') return handleUserPost(req, res, 'submit');

    if (p === '/api/status') {
      const data = readJson(JOBS_FILE, {});
      return json(req, res, 200, Object.assign({ count: data.count || 0, updatedAt: data.updatedAt || null, refreshMinutes: REFRESH_MINUTES }, state));
    }

    // স্ট্যাটিক ফাইল
    let file = path.normalize(path.join(PUBLIC, p));
    if (!file.startsWith(PUBLIC)) return send(req, res, 403, 'Forbidden', MIME['.txt']);
    if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
    if (!fs.existsSync(file)) file = path.join(PUBLIC, 'index.html');
    const ext = path.extname(file).toLowerCase();
    // ছবি বেশি সময় ক্যাশ; কোড/পাতা প্রতিবার যাচাই (ETag) — হালনাগাদ সাথে সাথে পৌঁছায়
    const st = fs.statSync(file);
    const tag = '"' + st.size.toString(36) + '-' + Math.floor(st.mtimeMs).toString(36) + '"';
    const cache = /\.(png|svg|ico)$/.test(ext) ? 'public, max-age=86400' : 'no-cache';
    if (req.headers['if-none-match'] === tag) { res.writeHead(304, { ETag: tag, 'Cache-Control': cache }); return res.end(); }
    return send(req, res, 200, fs.readFileSync(file), MIME[ext] || 'application/octet-stream', { 'Cache-Control': cache, ETag: tag });
  } catch (e) {
    console.error(e);
    return json(req, res, 500, { error: 'সার্ভার ত্রুটি' });
  }
});

server.listen(PORT, () => {
  console.log(`চাকরি খুঁজি চালু হয়েছে: http://localhost:${PORT}`);
  console.log(`প্রতি ${REFRESH_MINUTES} মিনিট পরপর নতুন সার্কুলার স্বয়ংক্রিয়ভাবে আনা হবে।`);
  runRefresh();
  setInterval(runRefresh, REFRESH_MINUTES * 60e3);
});
