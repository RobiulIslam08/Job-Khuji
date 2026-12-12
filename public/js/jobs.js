/* ===================== চাকরির সার্কুলার ===================== */
(function () {
  var TELETALK = 'https://alljobs.teletalk.com.bd';
  var POLL_MS = 10 * 60 * 1000; // খোলা থাকলে প্রতি ১০ মিনিটে নতুন সার্কুলার খোঁজা
  var state = { data: null, loading: null, mode: null, lastLoad: 0 };
  var esc = U.esc, bn = U.bn, icon = U.icon;

  /* ---------- ডেটা আনা ---------- */
  function clean(s) {
    var t = String(s == null ? '' : s).replace(/\s+/g, ' ').trim();
    while ((t[0] === '(' && /\)$/.test(t)) || (t[0] === '[' && /\]$/.test(t))) t = t.slice(1, -1).trim();
    return t;
  }
  function media(p) { return p ? (/^https?:/i.test(p) ? p : TELETALK + '/media/' + String(p).replace(/^\/+/, '')) : null; }
  function mapDirect(x) {
    var o = x.job_utilities_govtorganization || {};
    var tb = clean(x.job_title_bn), te = clean(x.job_title);
    return {
      id: x.id, code: x.job_id, source: 'teletalk', titleBn: tb || te, titleEn: te,
      org: { id: o.id || x.organization_id, nameBn: clean(o.name_bn) || clean(o.name), nameEn: clean(o.name), short: o.short_name || '', logo: media(o.logo), website: o.website || null },
      vacancy: x.vacancy_not_specific ? null : Number(String(x.vacancy || '').replace(/[^\d]/g, '')) || null,
      published: x.published_date, deadline: x.deadline_date, createdAt: x.created_at, firstSeen: x.created_at,
      applyUrl: x.application_site || null, views: x.view_count || 0, grade: GradeGuess.guess(tb, te)
    };
  }
  function mapDetails(d) {
    if (!d) return null;
    return {
      minAge: d.min_age || null, maxAge: d.max_age || null, gender: d.gender || null, pdf: media(d.advertisement_file),
      advNo: clean(d.advertisement_no) || null, advDate: d.advertisement_published_date || null,
      admitCard: !!d.admit_card, result: !!d.is_result, notice: !!d.is_notice, noticeText: d.notice_text || null,
      noticeFile: media(d.notice_upload), admitText: d.admit_card_text || null, admitUrl: d.download_url || null, resultFile: media(d.result_upload)
    };
  }

  function fetchJson(url, ms) {
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var t = ctrl && setTimeout(function () { ctrl.abort(); }, ms || 25000);
    return fetch(url, { signal: ctrl && ctrl.signal, cache: 'no-cache' }).then(function (r) {
      clearTimeout(t);
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  function load(force) {
    if (state.loading) return state.loading;
    if (state.data && !force && Date.now() - state.lastLoad < 60000) return Promise.resolve(state.data);
    if (!state.data) {
      var cached = U.store.get('jobs_cache', null);
      if (cached && cached.jobs) state.data = cached;
    }
    state.loading = fetchJson('api/jobs')
      .then(function (d) { state.mode = 'server'; return d; })
      .catch(function () {
        // সার্ভার না থাকলে (যেমন স্ট্যাটিক হোস্টিং) সরাসরি টেলিটকের পাবলিক API থেকে আনা হয়
        return fetchJson(TELETALK + '/api/v1/govt-jobs/list?skipLimit=YES', 40000).then(function (j) {
          state.mode = 'direct';
          var jobs = (j.govtJobs || []).map(mapDirect);
          jobs.sort(function (a, b) { return new Date(b.createdAt) - new Date(a.createdAt); });
          return { updatedAt: new Date().toISOString(), count: jobs.length, jobs: jobs, source: { name: 'টেলিটক Alljobs', url: TELETALK + '/jobs/government' } };
        });
      })
      .then(function (d) {
        state.data = d;
        state.lastLoad = Date.now();
        try { U.store.set('jobs_cache', d); } catch (e) {}
        checkNew(d);
        return d;
      })
      .catch(function (e) {
        if (state.data) { state.data.offline = true; return state.data; }
        throw e;
      })
      .finally(function () { state.loading = null; });
    return state.loading;
  }

  function getJob(id) {
    return load().then(function (d) {
      var j = (d.jobs || []).find(function (x) { return String(x.id) === String(id); });
      if (j && j.details) return j;
      var url = state.mode === 'server' ? 'api/jobs/' + id : TELETALK + '/api/v1/govt-jobs/public-details?id=' + id;
      return fetchJson(url).then(function (r) {
        if (state.mode === 'server') return r;
        var det = r.details;
        var base = j || (det ? mapDirect(Object.assign({}, det, { job_utilities_govtorganization: det.job_utilities_govtorganization })) : null);
        if (!base) return null;
        base.details = mapDetails(det);
        return base;
      }).catch(function () { return j || null; });
    });
  }

  /* ---------- নতুন সার্কুলার শনাক্ত ও নোটিফিকেশন ---------- */
  function checkNew(d) {
    var seen = U.store.get('seen_ids', null);
    var ids = (d.jobs || []).map(function (j) { return j.id; });
    if (!seen) { U.store.set('seen_ids', ids); U.store.set('last_visit', Date.now()); return; }
    var set = {}; seen.forEach(function (i) { set[i] = 1; });
    var fresh = (d.jobs || []).filter(function (j) { return !set[j.id] && GradeGuess.inRange(j.grade); });
    var unread = U.store.get('unread_ids', []);
    fresh.forEach(function (j) { if (unread.indexOf(j.id) === -1) unread.push(j.id); });
    U.store.set('unread_ids', unread.filter(function (i) { return ids.indexOf(i) !== -1; }));
    U.store.set('seen_ids', ids);
    if (fresh.length) {
      notify(fresh);
      document.dispatchEvent(new CustomEvent('jobs:new', { detail: fresh }));
    }
    updateDot();
  }
  function unreadSet() { var s = {}; U.store.get('unread_ids', []).forEach(function (i) { s[i] = 1; }); return s; }
  function markRead(id) { U.store.set('unread_ids', U.store.get('unread_ids', []).filter(function (i) { return String(i) !== String(id); })); updateDot(); }
  function updateDot() {
    var btn = document.getElementById('notifBtn');
    if (!btn) return;
    var n = U.store.get('unread_ids', []).length;
    var dot = btn.querySelector('.dot');
    if (n && !dot) { dot = document.createElement('span'); dot.className = 'dot'; btn.appendChild(dot); }
    if (!n && dot) dot.remove();
    btn.title = n ? bn(n) + 'টি নতুন সার্কুলার' : 'নতুন সার্কুলারের নোটিফিকেশন';
  }
  function notify(fresh) {
    if (!U.store.get('notif_on', false) || !('Notification' in window) || Notification.permission !== 'granted') return;
    var title = fresh.length === 1 ? 'নতুন সার্কুলার: ' + fresh[0].titleBn : bn(fresh.length) + 'টি নতুন সরকারি চাকরির সার্কুলার';
    var body = fresh.slice(0, 3).map(function (j) { return j.titleBn + ' — ' + j.org.nameBn; }).join('\n');
    var opts = { body: body, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'new-jobs', data: { url: fresh.length === 1 ? '#/job/' + fresh[0].id : '#/jobs?new=1' } };
    if (navigator.serviceWorker && navigator.serviceWorker.ready) {
      navigator.serviceWorker.ready.then(function (reg) { reg.showNotification(title, opts); }).catch(function () { new Notification(title, opts); });
    } else new Notification(title, opts);
  }
  function enableNotifications() {
    if (!('Notification' in window)) { U.toast('এই ব্রাউজারে নোটিফিকেশন সমর্থিত নয়'); return; }
    if (U.store.get('notif_on', false) && Notification.permission === 'granted') {
      U.store.set('notif_on', false);
      U.toast('নোটিফিকেশন বন্ধ করা হয়েছে');
      return;
    }
    Notification.requestPermission().then(function (p) {
      if (p === 'granted') {
        U.store.set('notif_on', true);
        U.toast('চালু হয়েছে; নতুন বিজ্ঞপ্তি প্রকাশিত হলেই জানানো হবে');
      } else U.toast('অনুমতি দেওয়া হয়নি — ব্রাউজারের সেটিংস থেকে চালু করুন');
    });
  }
  setInterval(function () { if (document.visibilityState === 'visible') load(true).then(function () { document.dispatchEvent(new Event('jobs:updated')); }); }, POLL_MS);
  document.addEventListener('visibilitychange', function () {
    if (document.visibilityState === 'visible' && Date.now() - state.lastLoad > POLL_MS) load(true).then(function () { document.dispatchEvent(new Event('jobs:updated')); });
  });

  /* ---------- সংরক্ষণ ---------- */
  function saved() { return U.store.get('saved_jobs', {}); }
  function isSaved(id) { return !!saved()[id]; }
  function toggleSave(job) {
    var s = saved();
    if (s[job.id]) { delete s[job.id]; U.toast('সংরক্ষিত তালিকা থেকে সরানো হয়েছে'); }
    else { s[job.id] = job; U.toast('সংরক্ষিত হলো; আবেদনের শেষ সময় ঘনিয়ে এলে মনে করিয়ে দেওয়া হবে'); }
    U.store.set('saved_jobs', s);
    return !!s[job.id];
  }

  /* ---------- অবস্থা ও সহায়ক ---------- */
  function status(j) {
    var now = Date.now(), pub = new Date(j.published).getTime(), dl = new Date(j.deadline).getTime();
    if (dl < now) return { k: 'closed', label: 'আবেদন শেষ', cls: 'gray' };
    if (pub > now) return { k: 'upcoming', label: 'আবেদন শুরু ' + U.fmtDate(j.published), cls: 'blue' };
    var d = U.daysLeft(j.deadline);
    if (d <= 3) return { k: 'closing', label: d <= 0 ? 'আজই শেষ দিন!' : 'আর মাত্র ' + bn(d) + ' দিন', cls: 'red' };
    return { k: 'open', label: 'আবেদন চলছে', cls: '' };
  }
  function progressPct(j) {
    var a = new Date(j.published).getTime(), b = new Date(j.deadline).getTime(), n = Date.now();
    if (n <= a) return 0;
    return Math.max(0, Math.min(100, ((n - a) / (b - a)) * 100));
  }
  function isNew(j) { return Date.now() - new Date(j.firstSeen || j.createdAt).getTime() < 3 * 86400000; }
  function gradeChip(g) {
    if (!g) return '';
    var cls = g.band === 'high' ? 'gray' : g.band === 'unknown' ? 'gray' : g.band === 'g10_12' ? 'purple' : g.band === 'g13_16' ? 'blue' : 'gold';
    return '<span class="chip ' + cls + '" title="পদবি দেখে অনুমান করা গ্রেড">' + esc(g.label) + '</span>';
  }
  function logoHtml(j, cls) {
    var init = esc((j.org.short || j.org.nameEn || '?').slice(0, 3));
    if (!j.org.logo) return '<div class="logo-ph">' + init + '</div>';
    return '<img class="' + (cls || 'logo-img') + '" loading="lazy" alt="" src="' + esc(j.org.logo) + '" onerror="this.outerHTML=\'<div class=logo-ph>' + init + '</div>\'">';
  }
  function ageOk(j) {
    var dob = U.store.get('dob', '');
    if (!dob || !j.details || !j.details.maxAge) return null;
    var ref = new Date(j.details.advDate || j.published);
    var b = new Date(dob);
    var age = ref.getFullYear() - b.getFullYear() - (ref < new Date(ref.getFullYear(), b.getMonth(), b.getDate()) ? 1 : 0);
    return { ok: age >= (j.details.minAge || 0) && age <= j.details.maxAge, age: age };
  }

  function card(j, unread) {
    var st = status(j);
    var pct = progressPct(j);
    var barCls = st.k === 'closing' ? 'danger' : pct > 70 ? 'warn' : '';
    var ag = ageOk(j);
    var s = isSaved(j.id);
    return '<article class="job" data-id="' + j.id + '">' +
      (unread || isNew(j) ? '<span class="new-badge">নতুন</span>' : '') +
      '<a href="#/job/' + j.id + '" aria-hidden="true" tabindex="-1">' + logoHtml(j) + '</a>' +
      '<div style="min-width:0">' +
      '<h3><a href="#/job/' + j.id + '">' + esc(j.titleBn) + '</a></h3>' +
      '<div class="org">' + esc(j.org.nameBn) + (j.org.short ? ' <span class="muted small">(' + esc(j.org.short) + ')</span>' : '') + '</div>' +
      '<div class="meta">' + gradeChip(j.grade) +
      '<span class="chip ' + st.cls + '">' + icon('clock') + esc(st.label) + '</span>' +
      (j.vacancy ? '<span class="chip gray">' + icon('users') + 'পদ: ' + bn(j.vacancy) + '</span>' : '<span class="chip gray">পদ: নির্দিষ্ট নয়</span>') +
      '<span class="chip gray">' + icon('cal') + 'শেষ: ' + U.fmtDate(j.deadline) + '</span>' +
      (j.details && j.details.maxAge ? '<span class="chip gray">বয়স: ' + bn(j.details.minAge || 18) + '–' + bn(j.details.maxAge) + '</span>' : '') +
      (ag ? '<span class="chip ' + (ag.ok ? '' : 'red') + '">' + (ag.ok ? '✓ বয়স যোগ্য' : '✗ বয়স মিলছে না') + '</span>' : '') +
      '</div>' +
      '<div class="deadline-bar" title="আবেদনের সময় কতটা পার হয়েছে"><i class="' + barCls + '" style="width:' + pct.toFixed(0) + '%"></i></div>' +
      '</div>' +
      '<button class="bm ' + (s ? 'on' : '') + '" data-save="' + j.id + '" aria-label="সংরক্ষণ" title="সংরক্ষণ করুন">' + icon('bookmark') + '</button>' +
      '</article>';
  }

  function bindCards(root, jobs) {
    var map = {}; jobs.forEach(function (j) { map[j.id] = j; });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-save]');
      if (!b) return;
      e.preventDefault();
      var j = map[b.getAttribute('data-save')] || saved()[b.getAttribute('data-save')];
      if (!j) return;
      b.classList.toggle('on', toggleSave(j));
    });
  }

  /* ---------- ফিল্টার ---------- */
  var DEFAULT_F = { q: '', band: 'range', status: 'active', sort: 'new', org: '', onlyAge: false, onlyNew: false };
  function getF() { return Object.assign({}, DEFAULT_F, U.store.get('job_filters', {})); }
  function setF(f) { U.store.set('job_filters', f); }

  function applyFilters(jobs, f) {
    var q = GradeGuess.norm(f.q || '');
    var unread = unreadSet();
    var out = jobs.filter(function (j) {
      var g = j.grade || { band: 'unknown' };
      if (f.band === 'range' && !GradeGuess.inRange(g)) return false;
      if (f.band !== 'range' && f.band !== 'all' && g.band !== f.band) return false;
      var st = status(j).k;
      if (f.status === 'active' && st === 'closed') return false;
      if (f.status === 'open' && !(st === 'open' || st === 'closing')) return false;
      if (f.status === 'closing' && st !== 'closing') return false;
      if (f.status === 'upcoming' && st !== 'upcoming') return false;
      if (f.org && String(j.org.id) !== String(f.org)) return false;
      if (f.onlyNew && !(unread[j.id] || isNew(j))) return false;
      if (f.onlyAge) { var a = ageOk(j); if (a && !a.ok) return false; }
      if (q) {
        var hay = GradeGuess.norm([j.titleBn, j.titleEn, j.org.nameBn, j.org.nameEn, j.org.short].join(' '));
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });
    var by = {
      new: function (a, b) { return new Date(b.firstSeen || b.createdAt) - new Date(a.firstSeen || a.createdAt); },
      deadline: function (a, b) { return new Date(a.deadline) - new Date(b.deadline); },
      vacancy: function (a, b) { return (b.vacancy || 0) - (a.vacancy || 0); },
      views: function (a, b) { return (b.views || 0) - (a.views || 0); },
      grade: function (a, b) { return ((b.grade && b.grade.max) || 0) - ((a.grade && a.grade.max) || 0); }
    };
    return out.sort(by[f.sort] || by.new);
  }

  function segBtns(name, cur, opts) {
    return '<div class="seg" data-seg="' + name + '">' + opts.map(function (o) {
      return '<button type="button" data-v="' + o[0] + '" class="' + (String(cur) === String(o[0]) ? 'on' : '') + '">' + o[1] + '</button>';
    }).join('') + '</div>';
  }

  /* ---------- পেজ: তালিকা ---------- */
  function renderList(app, params) {
    var f = getF();
    if (params && params.q != null) f.q = params.q;
    if (params && params.new) { f.onlyNew = true; }
    if (params && params.status) f.status = params.status;
    if (params && params.band) f.band = params.band;
    if (params && params.org) f.org = params.org;
    var PAGE = 30, shown = PAGE;

    app.innerHTML =
      '<div class="row" style="margin-bottom:10px"><h1 style="margin:0">সরকারি নিয়োগ বিজ্ঞপ্তি</h1><span class="spacer"></span>' +
      '<button class="btn ghost sm filter-toggle" id="fToggle">' + icon('filter') + 'ফিল্টার</button></div>' +
      '<div id="srcInfo" class="notice-strip green small"></div>' +
      '<div class="jobs-layout">' +
      '<aside class="filters card collapsed" id="filters"></aside>' +
      '<section><div class="toolbar">' +
      '<input class="input" id="q" type="search" placeholder="পদের নাম বা প্রতিষ্ঠান খুঁজুন… (যেমন: অফিস সহায়ক, পুলিশ)" value="' + esc(f.q) + '">' +
      '<select class="input" id="sort" aria-label="সাজানো">' +
      [['new', 'সর্বশেষ প্রকাশিত'], ['deadline', 'শেষ তারিখ আগে'], ['vacancy', 'বেশি পদ আগে'], ['views', 'জনপ্রিয়'], ['grade', 'নিম্ন গ্রেড (২০→১০)']].map(function (o) {
        return '<option value="' + o[0] + '"' + (f.sort === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
      }).join('') + '</select></div>' +
      '<div id="count" class="muted small" style="margin-bottom:8px"></div>' +
      '<div id="list">' + skeleton(5) + '</div></section></div>';

    var listEl = app.querySelector('#list');
    var filtersEl = app.querySelector('#filters');
    app.querySelector('#fToggle').onclick = function () { filtersEl.classList.toggle('collapsed'); };

    function drawFilters(d) {
      var orgs = {};
      (d.jobs || []).forEach(function (j) { if (!orgs[j.org.id]) orgs[j.org.id] = { n: j.org.nameBn, c: 0 }; orgs[j.org.id].c++; });
      var orgOpts = Object.keys(orgs).map(function (k) { return [k, orgs[k]]; }).sort(function (a, b) { return a[1].n.localeCompare(b[1].n, 'bn'); });
      filtersEl.innerHTML =
        '<div class="field"><label>গ্রেড</label>' + segBtns('band', f.band, [['range', '১০–২০ সব'], ['g10_12', '১০–১২'], ['g13_16', '১৩–১৬'], ['g17_20', '১৭–২০'], ['unknown', 'অনির্ধারিত'], ['all', 'সব পদ']]) + '</div>' +
        '<div class="field"><label>অবস্থা</label>' + segBtns('status', f.status, [['active', 'সব চলমান'], ['open', 'আবেদন চলছে'], ['closing', 'শীঘ্রই শেষ'], ['upcoming', 'শুরু হবে']]) + '</div>' +
        '<div class="field"><label for="org">প্রতিষ্ঠান</label><select class="input" id="org"><option value="">সব প্রতিষ্ঠান (' + bn(orgOpts.length) + ')</option>' +
        orgOpts.map(function (o) { return '<option value="' + o[0] + '"' + (String(f.org) === o[0] ? ' selected' : '') + '>' + esc(o[1].n) + ' (' + bn(o[1].c) + ')</option>'; }).join('') + '</select></div>' +
        '<div class="field"><label for="dob">আমার জন্মতারিখ <span class="muted small">(বয়স মিলিয়ে দেখাতে)</span></label><input class="input" type="date" id="dob" value="' + esc(U.store.get('dob', '')) + '"></div>' +
        '<label class="row small" style="font-weight:500"><input type="checkbox" id="onlyAge"' + (f.onlyAge ? ' checked' : '') + '> শুধু যেগুলোতে আমার বয়স যোগ্য</label>' +
        '<label class="row small" style="font-weight:500;margin-top:6px"><input type="checkbox" id="onlyNew"' + (f.onlyNew ? ' checked' : '') + '> শুধু নতুন সার্কুলার</label>' +
        '<button class="btn ghost sm block" id="reset" style="margin-top:12px">ফিল্টার মুছুন</button>' +
        '<p class="muted small" style="margin:12px 0 0">' + icon('info') + ' গ্রেড পদবি দেখে অনুমান করা। নিশ্চিত হতে বিজ্ঞপ্তি দেখুন। বয়স সাধারণত বিজ্ঞপ্তির তারিখ অনুযায়ী গণনা হয়; কোটায় শিথিলযোগ্য হতে পারে।</p>';
      filtersEl.querySelectorAll('[data-seg]').forEach(function (seg) {
        seg.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          f[seg.getAttribute('data-seg')] = b.getAttribute('data-v');
          seg.querySelectorAll('button').forEach(function (x) { x.classList.toggle('on', x === b); });
          update();
        });
      });
      filtersEl.querySelector('#org').onchange = function () { f.org = this.value; update(); };
      filtersEl.querySelector('#dob').onchange = function () { U.store.set('dob', this.value); update(); };
      filtersEl.querySelector('#onlyAge').onchange = function () { f.onlyAge = this.checked; update(); };
      filtersEl.querySelector('#onlyNew').onchange = function () { f.onlyNew = this.checked; update(); };
      filtersEl.querySelector('#reset').onclick = function () { f = Object.assign({}, DEFAULT_F); app.querySelector('#q').value = ''; setF(f); drawFilters(d); update(); };
    }

    var current = [];
    function update() {
      setF(f);
      var d = state.data;
      if (!d) return;
      current = applyFilters(d.jobs || [], f);
      shown = PAGE;
      draw();
    }
    function draw() {
      var unread = unreadSet();
      app.querySelector('#count').innerHTML = bn(current.length) + 'টি পদ পাওয়া গেছে' +
        (current.length ? ' • মোট পদসংখ্যা ' + bn(current.reduce(function (s, j) { return s + (j.vacancy || 0); }, 0)) + '+' : '');
      if (!current.length) {
        listEl.innerHTML = '<div class="empty card">' + icon('search') + '<p>এই ফিল্টারে কোনো সার্কুলার নেই। ফিল্টার পরিবর্তন করে দেখুন।</p></div>';
        return;
      }
      listEl.innerHTML = current.slice(0, shown).map(function (j) { return card(j, unread[j.id]); }).join('') +
        (current.length > shown ? '<button class="btn ghost loadmore" id="more">আরও দেখুন (' + bn(current.length - shown) + 'টি বাকি)</button>' : '');
      var more = listEl.querySelector('#more');
      if (more) more.onclick = function () { shown += PAGE; draw(); };
    }
    listEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-save]'); if (!b) return;
      e.preventDefault();
      var j = current.find(function (x) { return String(x.id) === b.getAttribute('data-save'); });
      if (j) b.classList.toggle('on', toggleSave(j));
    });

    var qt;
    app.querySelector('#q').addEventListener('input', function () { var v = this.value; clearTimeout(qt); qt = setTimeout(function () { f.q = v; update(); }, 200); });
    app.querySelector('#sort').onchange = function () { f.sort = this.value; update(); };

    function srcInfo(d) {
      app.querySelector('#srcInfo').innerHTML = icon('refresh') + '<span>স্বয়ংক্রিয় আপডেট: সর্বশেষ হালনাগাদ <b>' + U.ago(d.updatedAt) + '</b> (' + U.fmtTime(d.updatedAt) + ')। উৎস: <a href="' + esc((d.source && d.source.url) || TELETALK) + '" target="_blank" rel="noopener">টেলিটক সরকারি নিয়োগ পোর্টাল</a>' +
        (d.offline ? ' — <b>অফলাইন: পুরনো তথ্য দেখাচ্ছে</b>' : '') + '</span>';
    }
    if (state.data) { drawFilters(state.data); srcInfo(state.data); update(); }
    load().then(function (d) { if (!app.isConnected) return; drawFilters(d); srcInfo(d); update(); })
      .catch(function () { listEl.innerHTML = errorBox(); });
    var onUpd = function () { if (!app.contains(listEl)) return document.removeEventListener('jobs:updated', onUpd); srcInfo(state.data); update(); };
    document.addEventListener('jobs:updated', onUpd);
  }

  function skeleton(n) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<div class="job"><div class="skeleton" style="width:52px;height:52px"></div><div><div class="skeleton" style="height:18px;width:60%"></div><div class="skeleton" style="height:14px;width:40%;margin-top:8px"></div><div class="skeleton" style="height:22px;width:80%;margin-top:10px"></div></div></div>';
    return s;
  }
  function errorBox() {
    return '<div class="empty card">' + icon('info') + '<p>সার্কুলার লোড করা যায়নি। ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন।</p><button class="btn" onclick="location.reload()">আবার চেষ্টা</button></div>';
  }

  /* ---------- পেজ: বিস্তারিত ---------- */
  var GENDER = { 1: 'শুধু পুরুষ', 2: 'শুধু নারী', 3: 'নারী ও পুরুষ উভয়' };
  function prepSuggest(j) {
    var t = GradeGuess.norm(j.titleBn + ' ' + j.titleEn);
    var out = [];
    if (/মুদ্রাক্ষরিক|typist|কম্পিউটার|computer|অপারেটর|operator|ডাটা|data|সাঁট|steno/.test(t)) {
      out.push(['#/typing', 'টাইপিং গতির অনুশীলন (বাংলা ও ইংরেজি)']);
      out.push(['#/prep/ict', 'কম্পিউটার ও তথ্যপ্রযুক্তি']);
    }
    if (/হিসাব|account|ক্যাশিয়ার|cashier|অডিটর|auditor/.test(t)) out.push(['#/prep/math', 'গণিত: শতকরা, লাভ-ক্ষতি, মুনাফা']);
    out.push(['#/prep/bangla', 'বাংলা ভাষা ও সাহিত্য'], ['#/prep/english', 'ইংরেজি ভাষা'], ['#/prep/bangladesh', 'বাংলাদেশ বিষয়াবলি'], ['#/prep/written', 'লিখিত ও মৌখিক পরীক্ষা'], ['#/guide', 'অনলাইনে আবেদনের নিয়ম'], ['#/exam', 'পূর্ণাঙ্গ মডেল টেস্ট']);
    return out.slice(0, 8);
  }

  // বিজ্ঞপ্তির পদবি থেকে লক্ষ্য-পরীক্ষা চিনে এক চাপে প্রস্তুতি শুরু
  function prepTarget(j) {
    if (!window.EXAMS || !window.Track) return '';
    var title = (j.titleBn || '') + ' ' + (j.titleEn || ''), e = EXAMS.matchTitle(title);
    if (!e) return '<p class="small muted">এই পদের পরীক্ষার কাঠামো এখনো তালিকায় নেই; নিচের সাধারণ প্রস্তুতি দিয়ে শুরু করুন।</p>';
    var tech = e.techs ? EXAMS.techOf(title) : null, p = Track.profile(), same = p.exam === e.id && (!e.techs || p.tech === tech);
    var tm = tech && Packs.meta(tech);
    return '<div class="goal-card" style="margin-bottom:12px"><div style="flex:1;min-width:0"><b>' + esc(e.name) + (tm ? ' · ' + esc(tm.name) : '') + '</b><div class="small muted">' + bn(e.grade) + ' গ্রেড · ' + e.stages.map(function (s) { return esc(s.name) + (s.marks ? ' ' + bn(s.marks) : ''); }).join(', ') + '</div>' +
      (e.techs && !tech ? '<div class="small muted">পদবি থেকে টেকনোলজি বোঝা যায়নি; পরের ধাপে বেছে নিন।</div>' : '') + '</div>' +
      (same ? '<a class="btn" href="#/path">' + icon('check') + 'আমার পথ খুলুন</a>' : (e.techs && !tech ? '<a class="btn" href="#/start">' + icon('target') + 'প্রস্তুতি শুরু করুন</a>' : '<button class="btn" id="prepGo" data-e="' + e.id + '" data-t="' + (tech || '') + '">' + icon('target') + 'এই পদের প্রস্তুতি শুরু করুন</button>')) + '</div>';
  }
  function renderDetail(app, id) {
    app.innerHTML = '<div class="card">' + skeleton(1) + '</div>';
    markRead(id);
    getJob(id).then(function (j) {
      if (!j) { app.innerHTML = '<div class="empty card">' + icon('info') + '<p>এই সার্কুলারটি পাওয়া যায়নি বা মেয়াদ শেষ হয়ে গেছে।</p><a class="btn" href="#/jobs">সব সার্কুলার</a></div>'; return; }
      var d = j.details || {};
      var st = status(j);
      var ag = ageOk(j);
      var others = ((state.data && state.data.jobs) || []).filter(function (x) { return x.org.id === j.org.id && x.id !== j.id; });
      var gcal = 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent('আবেদনের শেষ দিন: ' + j.titleBn + ' — ' + j.org.nameBn) +
        '&dates=' + gdate(new Date(new Date(j.deadline).getTime() - 3600e3)) + '/' + gdate(new Date(j.deadline)) +
        '&details=' + encodeURIComponent('আবেদন লিংক: ' + (j.applyUrl || ''));
      app.innerHTML =
        '<div class="breadcrumb"><a href="#/jobs">সার্কুলার</a> › ' + esc(j.org.nameBn) + '</div>' +
        '<div class="card">' +
        '<div class="detail-head">' + logoHtml(j, '') + '<div style="min-width:0;flex:1"><h1 style="margin:0">' + esc(j.titleBn) + '</h1>' +
        (j.titleEn && j.titleEn !== j.titleBn ? '<div class="muted">' + esc(j.titleEn) + '</div>' : '') +
        '<div style="margin-top:4px;font-weight:600">' + esc(j.org.nameBn) + '</div>' +
        '<div class="meta row" style="margin-top:8px">' + gradeChip(j.grade) + '<span class="chip ' + st.cls + '">' + esc(st.label) + '</span>' +
        (ag ? '<span class="chip ' + (ag.ok ? '' : 'red') + '">' + (ag.ok ? '✓ আপনার বয়স (' + bn(ag.age) + ') যোগ্য' : '✗ আপনার বয়স (' + bn(ag.age) + ') সীমার বাইরে') + '</span>' : '') +
        '</div></div></div>' +
        (st.k !== 'closed' ? '<div id="cd" class="countdown" aria-label="আবেদনের বাকি সময়"></div>' : '') +
        '<div class="kv">' +
        kv('আবেদন শুরু', U.fmtDate(j.published, true) + '<br><span class="muted small">' + U.fmtTime(j.published) + '</span>') +
        kv('আবেদনের শেষ সময়', U.fmtDate(j.deadline, true) + '<br><span class="muted small">' + U.fmtTime(j.deadline) + '</span>') +
        kv('পদসংখ্যা', j.vacancy ? bn(j.vacancy) + 'টি' : 'নির্দিষ্ট নয়') +
        kv('বয়সসীমা', d.maxAge ? bn(d.minAge || 18) + '–' + bn(d.maxAge) + ' বছর' : 'বিজ্ঞপ্তি দেখুন') +
        kv('কারা আবেদন করতে পারবে', GENDER[d.gender] || 'বিজ্ঞপ্তি দেখুন') +
        kv('আনুমানিক গ্রেড', esc(j.grade ? j.grade.label : '—')) +
        (d.advNo ? kv('বিজ্ঞপ্তি নম্বর', esc(d.advNo)) : '') +
        (d.advDate ? kv('বিজ্ঞপ্তি প্রকাশ', U.fmtDate(d.advDate)) : '') +
        kv('জব আইডি', esc(j.code || j.id)) +
        '</div>' +
        '<div class="row">' +
        (j.applyUrl && st.k !== 'closed' ? '<a class="btn" href="' + esc(j.applyUrl) + '" target="_blank" rel="noopener">' + icon('ext') + 'অনলাইনে আবেদন করুন</a>' : '') +
        (d.pdf ? '<a class="btn soft" href="' + esc(d.pdf) + '" target="_blank" rel="noopener">' + icon('pdf') + 'মূল বিজ্ঞপ্তি (PDF)</a>' : '') +
        '<button class="btn ghost" id="saveBtn">' + icon('bookmark') + '<span>' + (isSaved(j.id) ? 'সংরক্ষিত ✓' : 'সংরক্ষণ করুন') + '</span></button>' +
        '<button class="btn ghost" id="shareBtn">' + icon('share') + 'শেয়ার</button>' +
        (st.k !== 'closed' ? '<a class="btn ghost" href="' + gcal + '" target="_blank" rel="noopener">' + icon('cal') + 'ক্যালেন্ডারে রিমাইন্ডার</a>' : '') +
        (j.org.website ? '<a class="btn ghost" href="' + esc(j.org.website) + '" target="_blank" rel="noopener">' + icon('ext') + 'প্রতিষ্ঠানের ওয়েবসাইট</a>' : '') +
        '</div>' +
        (d.notice || d.admitCard || d.result ? '<div class="notice-strip" style="margin-top:14px">' + icon('bell') + '<div>' +
          (d.notice ? '<div><b>নোটিশ:</b> ' + esc(d.noticeText || '') + (d.noticeFile ? ' <a href="' + esc(d.noticeFile) + '" target="_blank" rel="noopener">ফাইল দেখুন</a>' : '') + '</div>' : '') +
          (d.admitCard ? '<div><b>প্রবেশপত্র:</b> ' + esc(d.admitText || 'ডাউনলোড চলছে') + (d.admitUrl ? ' <a href="' + esc(d.admitUrl) + '" target="_blank" rel="noopener">ডাউনলোড</a>' : '') + '</div>' : '') +
          (d.result ? '<div><b>ফলাফল প্রকাশিত</b>' + (d.resultFile ? ' <a href="' + esc(d.resultFile) + '" target="_blank" rel="noopener">দেখুন</a>' : '') + '</div>' : '') +
          '</div></div>' : '') +
        (st.k !== 'closed' && window.Tools ? Tools.smsBox(j) : '') + '<div class="notice-strip small" style="margin-top:14px">' + icon('info') + '<span>আবেদনের আগে মূল বিজ্ঞপ্তিতে শিক্ষাগত যোগ্যতা, কোটা, জেলা ও আবেদন ফি অবশ্যই মিলিয়ে নিন। ফরম জমার পর ৭২ ঘণ্টার মধ্যে ফি জমা না দিলে আবেদন বাতিল হয়ে যায়।</span></div>' +
        '</div>' +
        (d.pdf ? '<div class="card"><div class="row"><h2 style="margin:0">বিজ্ঞপ্তি</h2><span class="spacer"></span><button class="btn ghost sm" id="showPdf">' + icon('pdf') + 'এখানেই দেখুন</button></div><div id="pdfBox"></div></div>' : '') +
        '<div class="card"><h2>এই পদের জন্য প্রস্তুতি</h2>' + prepTarget(j) + '<div class="grid cols-2">' +
        prepSuggest(j).map(function (p) { return '<a class="btn ghost" style="justify-content:flex-start" href="' + p[0] + '">' + p[1] + '</a>'; }).join('') + '</div></div>' +
        (others.length ? '<div class="section-title"><h2>একই প্রতিষ্ঠানের অন্যান্য পদ (' + bn(others.length) + ')</h2></div><div id="others">' + others.map(function (o) { return card(o); }).join('') + '</div>' : '');

      var pt = app.querySelector('#prepGo');
      if (pt) pt.onclick = function () {
        var ex = EXAMS.get(pt.getAttribute('data-e')), tech = pt.getAttribute('data-t') || null;
        Track.profile({ exam: ex.id, tech: tech, track: tech || 'general', onboarded: true, skipped: false });
        UI.confetti(); U.toast('লক্ষ্য-পদ ঠিক হলো: ' + ex.name);
        location.hash = Track.profile().date ? '#/path' : '#/start';
      };
      app.querySelector('#saveBtn').onclick = function () { this.querySelector('span').textContent = toggleSave(j) ? 'সংরক্ষিত ✓' : 'সংরক্ষণ করুন'; };
      app.querySelector('#shareBtn').onclick = function () {
        var text = j.titleBn + ' — ' + j.org.nameBn + '\nপদ: ' + (j.vacancy ? bn(j.vacancy) : 'নির্দিষ্ট নয়') + ', শেষ তারিখ: ' + U.fmtDate(j.deadline) + '\nআবেদন: ' + (j.applyUrl || '');
        var url = location.href;
        if (navigator.share) navigator.share({ title: j.titleBn, text: text, url: url }).catch(function () {});
        else if (navigator.clipboard) navigator.clipboard.writeText(text + '\n' + url).then(function () { U.toast('লিংক কপি হয়েছে'); });
      };
      var sp = app.querySelector('#showPdf');
      if (sp) sp.onclick = function () {
        app.querySelector('#pdfBox').innerHTML = '<iframe class="pdf-frame" src="' + esc(d.pdf) + '" title="বিজ্ঞপ্তি"></iframe><p class="muted small">মোবাইলে PDF না দেখালে উপরের "মূল বিজ্ঞপ্তি (PDF)" বোতাম চাপুন।</p>';
        sp.remove();
      };
      var o = app.querySelector('#others'); if (o) bindCards(o, others);
      var cd = app.querySelector('#cd');
      if (cd) {
        var target = st.k === 'upcoming' ? new Date(j.published) : new Date(j.deadline);
        var tick = function () {
          if (!cd.isConnected) return clearInterval(tm);
          var s = Math.max(0, (target - Date.now()) / 1000);
          cd.innerHTML = '<div style="background:transparent;color:var(--muted);min-width:0;padding:8px 0;text-align:left">' + (st.k === 'upcoming' ? 'আবেদন শুরু হতে<br>বাকি' : 'আবেদন শেষ হতে<br>বাকি') + '</div>' +
            unit(Math.floor(s / 86400), 'দিন') + unit(Math.floor(s % 86400 / 3600), 'ঘণ্টা') + unit(Math.floor(s % 3600 / 60), 'মিনিট') + unit(Math.floor(s % 60), 'সেকেন্ড');
        };
        var tm = setInterval(tick, 1000); tick();
      }
    }).catch(function () { app.innerHTML = errorBox(); });
  }
  function unit(n, l) { return '<div><b>' + bn(n) + '</b><span>' + l + '</span></div>'; }
  function kv(k, v) { return '<div><span>' + k + '</span><b>' + v + '</b></div>'; }
  function gdate(d) { return d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, ''); }

  /* ---------- পেজ: সংরক্ষিত ---------- */
  function renderSaved(app) {
    var s = saved();
    var list = Object.keys(s).map(function (k) { return s[k]; }).sort(function (a, b) { return new Date(a.deadline) - new Date(b.deadline); });
    app.innerHTML = '<h1>সংরক্ষিত বিজ্ঞপ্তি</h1>' +
      (list.length ? '<p class="muted">শেষ তারিখ অনুযায়ী সাজানো — যেটার সময় কম সেটা আগে।</p><div id="sl">' + list.map(function (j) { return card(j); }).join('') + '</div>'
        : '<div class="empty card">' + icon('bookmark') + '<p>এখনো কিছু সংরক্ষণ করেননি। সার্কুলারের পাশে ' + icon('bookmark') + ' চিহ্নে চাপ দিয়ে সংরক্ষণ করুন।</p><a class="btn" href="#/jobs">সার্কুলার দেখুন</a></div>');
    var sl = app.querySelector('#sl');
    if (sl) sl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-save]'); if (!b) return;
      var j = s[b.getAttribute('data-save')]; if (!j) return;
      toggleSave(j); b.closest('.job').remove();
    });
  }

  /* হোম পেজের জন্য সংক্ষিপ্ত তথ্য */
  function summary(d) {
    var jobs = (d.jobs || []).filter(function (j) { return GradeGuess.inRange(j.grade) && status(j).k !== 'closed'; });
    return {
      total: jobs.length,
      vacancies: jobs.reduce(function (s, j) { return s + (j.vacancy || 0); }, 0),
      fresh: jobs.filter(isNew).length,
      closing: jobs.filter(function (j) { return status(j).k === 'closing'; }).length,
      orgs: Object.keys(jobs.reduce(function (m, j) { m[j.org.id] = 1; return m; }, {})).length,
      latest: jobs.slice().sort(function (a, b) { return new Date(b.firstSeen || b.createdAt) - new Date(a.firstSeen || a.createdAt); }).slice(0, 5),
      closingList: jobs.filter(function (j) { return status(j).k === 'closing'; }).sort(function (a, b) { return new Date(a.deadline) - new Date(b.deadline); }).slice(0, 4)
    };
  }

  // সংরক্ষিত পদের শেষ তারিখ ঘনিয়ে এলে মনে করানো (দিনে একবার)
  function savedReminders() {
    var s = saved(), key = 'remind_' + U.todayKey();
    if (U.store.get(key, false)) return [];
    var soon = Object.keys(s).map(function (k) { return s[k]; }).filter(function (j) { var d = U.daysLeft(j.deadline); return d >= 0 && d <= 2; });
    if (soon.length) U.store.set(key, true);
    return soon;
  }

  window.Jobs = {
    load: load, renderList: renderList, renderDetail: renderDetail, renderSaved: renderSaved, card: card, bindCards: bindCards,
    summary: summary, enableNotifications: enableNotifications, updateDot: updateDot, savedReminders: savedReminders, skeleton: skeleton, state: state
  };
})();
