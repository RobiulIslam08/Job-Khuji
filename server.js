/*
 * চাকরি খুঁজি — সার্ভার
 * চালানো:  node server.js      (ডিফল্ট পোর্ট 3000)
 * পরিবেশ চলক: PORT, REFRESH_MINUTES (ডিফল্ট ১৫ মিনিট পরপর নতুন সার্কুলার খোঁজা হয়)
 * কোনো বাইরের npm প্যাকেজ লাগে না — শুধু Node.js 18+।
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { refresh, fetchDetails, fetchUpdates, JOBS_FILE, UPDATES_FILE, readJson } = require('./lib/fetcher');

const PORT = Number(process.env.PORT) || 3000;
const REFRESH_MINUTES = Math.max(5, Number(process.env.REFRESH_MINUTES) || 15);
const PUBLIC = path.join(__dirname, 'public');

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
