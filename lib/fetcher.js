/*
 * সরকারি চাকরির সার্কুলার স্বয়ংক্রিয়ভাবে সংগ্রহ।
 * উৎস: টেলিটক "Alljobs" (alljobs.teletalk.com.bd) — বাংলাদেশ সরকারের রাষ্ট্রায়ত্ত টেলিটক
 * সরকারি নিয়োগের অনলাইন আবেদন পরিচালনা করে; তাদের পাবলিক API-তে সব চলমান সরকারি সার্কুলার থাকে।
 */
const fs = require('fs');
const path = require('path');
const GradeGuess = require('../public/js/grade.js');

const BASE = 'https://alljobs.teletalk.com.bd';
const API = BASE + '/api/v1';
const MEDIA = BASE + '/media/';
const DATA_DIR = path.join(__dirname, '..', 'data');
const JOBS_FILE = path.join(DATA_DIR, 'jobs.json');
const DETAILS_FILE = path.join(DATA_DIR, 'details.json');

const UA = 'Mozilla/5.0 (compatible; JobKhujiBot/1.0; +govt-job-aggregator)';

function readJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, 'utf8')); } catch (_) { return fallback; }
}
function writeJson(file, data) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(data));
  fs.renameSync(tmp, file);
}

async function getJson(url, timeoutMs = 30000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: ctrl.signal });
    if (!res.ok) throw new Error('HTTP ' + res.status + ' — ' + url);
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

const media = (p) => (p ? (/^https?:/i.test(p) ? p : MEDIA + String(p).replace(/^\/+/, '')) : null);
const clean = (s) => {
  if (s == null) return '';
  let t = String(s).replace(/\s+/g, ' ').trim();
  // কিছু পদবি পুরোটা ( ) বা [ ] দিয়ে মোড়ানো থাকে — শুধু সেই বাইরের বন্ধনী সরানো হয়
  while ((t[0] === '(' && t.endsWith(')')) || (t[0] === '[' && t.endsWith(']'))) t = t.slice(1, -1).trim();
  return t;
};

function mapListItem(x) {
  const o = x.job_utilities_govtorganization || {};
  const titleBn = clean(x.job_title_bn);
  const titleEn = clean(x.job_title);
  return {
    id: x.id,
    code: x.job_id,
    source: 'teletalk',
    titleBn: titleBn || titleEn,
    titleEn,
    org: {
      id: o.id || x.organization_id,
      nameBn: clean(o.name_bn) || clean(o.name),
      nameEn: clean(o.name),
      short: o.short_name || '',
      logo: media(o.logo),
      website: o.website || null
    },
    vacancy: x.vacancy_not_specific ? null : Number(String(x.vacancy || '').replace(/[^\d]/g, '')) || null,
    published: x.published_date,
    deadline: x.deadline_date,
    createdAt: x.created_at,
    applyUrl: x.application_site || null,
    views: x.view_count || 0,
    grade: GradeGuess.guess(titleBn, titleEn)
  };
}

function mapDetails(d) {
  if (!d) return null;
  return {
    minAge: d.min_age || null,
    maxAge: d.max_age || null,
    gender: d.gender || null, // 1=পুরুষ, 2=নারী, 3=উভয়
    jobType: d.job_type || null,
    pdf: media(d.advertisement_file),
    advNo: clean(d.advertisement_no) || null,
    advDate: d.advertisement_published_date || null,
    source: d.job_source || null,
    admitCard: !!d.admit_card,
    result: !!d.is_result,
    notice: !!d.is_notice,
    noticeText: d.notice_text || null,
    noticeFile: media(d.notice_upload),
    admitText: d.admit_card_text || null,
    admitUrl: d.download_url || null,
    resultFile: media(d.result_upload),
    hot: (d.package_wise_govt_jobs || []).some((p) => p.govt_job_package && /hot/i.test(p.govt_job_package.name || ''))
  };
}

async function fetchDetails(id) {
  const j = await getJson(`${API}/govt-jobs/public-details?id=${encodeURIComponent(id)}`);
  return mapDetails(j && j.details);
}

/** একসাথে কয়েকটি করে অনুরোধ (সার্ভারের ওপর চাপ কম রাখতে) */
async function pool(items, size, fn) {
  let i = 0;
  const workers = Array.from({ length: Math.min(size, items.length) }, async () => {
    while (i < items.length) {
      const item = items[i++];
      try { await fn(item); } catch (_) { /* একটি ব্যর্থ হলে বাকিগুলো চলবে */ }
      await new Promise((r) => setTimeout(r, 150));
    }
  });
  await Promise.all(workers);
}

/* ---------- নোটিশ, প্রবেশপত্র ও ফলাফল ---------- */
const UPDATES_FILE = path.join(DATA_DIR, 'updates.json');

function noticeKind(t) {
  if (/ফলাফল|রেজাল্ট|result/i.test(t)) return 'result';
  if (/প্রবেশপত্র|এডমিট|অ্যাডমিট|admit/i.test(t)) return 'admit';
  if (/স্থগিত|বাতিল|পরিবর্তন|সংশোধ/i.test(t)) return 'change';
  if (/সময়সূচি|সময়সূচী|পরীক্ষা|মৌখিক|ব্যবহারিক|ভাইভা/i.test(t)) return 'exam';
  if (/বিজ্ঞপ্তি প্রকাশ|নিয়োগ বিজ্ঞপ্তি/i.test(t)) return 'circular';
  return 'other';
}

function mapOrg(o) {
  o = o || {};
  return { id: o.id, nameBn: clean(o.name_bn) || clean(o.name), nameEn: clean(o.name), short: o.short_name || '', logo: media(o.logo) };
}

async function fetchUpdates() {
  const [n, r, a] = await Promise.all([
    getJson(`${API}/notices/list?page=1&limit=150`).catch(() => null),
    getJson(`${API}/govt-jobs/result-list?page=1&limit=150`).catch(() => null),
    getJson(`${API}/govt-jobs/admit-card-list?page=1&limit=150`).catch(() => null)
  ]);
  const notices = ((n && n.notices) || []).filter((x) => x.is_active !== false).map((x) => ({
    id: x.id,
    title: clean(x.notice_title),
    date: x.published_at || x.created_at,
    urgent: !!x.is_urgent,
    file: media(x.attachment),
    url: BASE + '/urgent-notice/' + x.id,
    kind: noticeKind(x.notice_title || '')
  })).sort((p, q) => new Date(q.date) - new Date(p.date));
  const mapJob = (x) => ({
    id: x.id,
    titleBn: clean(x.job_title_bn) || clean(x.job_title) || 'বিভিন্ন পদ',
    org: mapOrg(x.job_utilities_govtorganization),
    date: x.updated_at || x.created_at,
    advNo: clean(x.advertisement_no) || null,
    site: x.application_site || null,
    resultFile: media(x.result_upload),
    admitUrl: x.download_url || x.application_site || null,
    admitText: x.admit_card_text || null,
    admitStart: x.download_start_date || null,
    admitEnd: x.download_end_date || null,
    noticeFile: media(x.notice_upload),
    grade: GradeGuess.guess(x.job_title_bn, x.job_title)
  });
  const results = ((r && r.govtJobs) || []).map(mapJob).sort((p, q) => new Date(q.date) - new Date(p.date));
  const admits = ((a && a.govtJobs) || []).map(mapJob).sort((p, q) => new Date(q.date) - new Date(p.date));
  const out = { updatedAt: new Date().toISOString(), notices, results, admits };
  if (n || r || a) writeJson(UPDATES_FILE, out);
  return out;
}

let running = null;

async function refresh(log = console.log) {
  if (running) return running;
  running = (async () => {
    const started = Date.now();
    const prev = readJson(JOBS_FILE, { jobs: [] });
    const prevIds = new Set((prev.jobs || []).map((j) => j.id));
    const firstSeen = prev.firstSeen || {};

    const list = await getJson(`${API}/govt-jobs/list?skipLimit=YES`, 60000);
    if (!list || !Array.isArray(list.govtJobs)) throw new Error('Teletalk API থেকে অপ্রত্যাশিত উত্তর');
    const jobs = list.govtJobs.map(mapListItem);

    // বিস্তারিত (বয়সসীমা, বিজ্ঞপ্তির PDF ইত্যাদি) — শুধু নতুন বা ক্যাশে না থাকা পদের জন্য আনা হয়
    const details = readJson(DETAILS_FILE, {});
    const missing = jobs.filter((j) => !details[j.id] || Date.now() - (details[j.id]._at || 0) > 12 * 3600e3);
    await pool(missing.slice(0, 400), 4, async (j) => {
      const d = await fetchDetails(j.id);
      if (d) details[j.id] = Object.assign(d, { _at: Date.now() });
    });

    const now = new Date().toISOString();
    const liveIds = new Set(jobs.map((j) => j.id));
    for (const id of Object.keys(details)) if (!liveIds.has(Number(id))) delete details[id];
    for (const id of Object.keys(firstSeen)) if (!liveIds.has(Number(id))) delete firstSeen[id];

    let added = 0;
    for (const j of jobs) {
      if (!firstSeen[j.id]) firstSeen[j.id] = prevIds.size ? now : j.createdAt || now;
      if (!prevIds.has(j.id)) added++;
      j.firstSeen = firstSeen[j.id];
      const d = details[j.id];
      if (d) {
        const { _at, ...rest } = d;
        j.details = rest;
      }
    }

    jobs.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    const out = {
      updatedAt: now,
      source: { name: 'টেলিটক Alljobs (সরকারি চাকরি)', url: BASE + '/jobs/government' },
      count: jobs.length,
      jobs,
      firstSeen
    };
    writeJson(DETAILS_FILE, details);
    writeJson(JOBS_FILE, out);
    const upd = await fetchUpdates().catch(() => null);
    log(`[fetch] ${jobs.length}টি সার্কুলার, নতুন ${added}টি, বিস্তারিত এনেছি ${missing.length}টির` +
      (upd ? `; নোটিশ ${upd.notices.length}, ফলাফল ${upd.results.length}, প্রবেশপত্র ${upd.admits.length}` : '') +
      `; সময় ${((Date.now() - started) / 1000).toFixed(1)}s`);
    return { count: jobs.length, added };
  })();
  try { return await running; } finally { running = null; }
}

module.exports = { refresh, fetchDetails, fetchUpdates, JOBS_FILE, UPDATES_FILE, readJson };

if (require.main === module) {
  refresh().catch((e) => { console.error(e); process.exit(1); });
}
