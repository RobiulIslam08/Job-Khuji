/* ===================== সহায়তা: ভুল জানানো, প্রশ্নপত্র জমা, অফলাইন প্যাক, লাইট মোড, ব্যাকআপ কোড =====================
 * ভুল জানানো ও প্রশ্নপত্র জমা যায় নিজস্ব সার্ভারে (/api/report, /api/submit)। শুধু স্ট্যাটিক হোস্টিংয়ে
 * সার্ভার না থাকলে রিপোর্ট ফোনে জমা থাকে, পরে সার্ভার পাওয়া গেলে নিজে থেকেই পাঠানো হয়। */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;
  var REASONS = [['answer', 'সঠিক উত্তরটি ভুল'], ['explain', 'ব্যাখ্যায় ভুল'], ['typo', 'বানান বা ছাপার ভুল'], ['outdated', 'তথ্য পুরোনো হয়ে গেছে'], ['options', 'একাধিক উত্তর সঠিক / কোনোটিই নয়'], ['other', 'অন্য কিছু']];
  function plain(s) { return String(s == null ? '' : s).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(); }
  function post(path, body) {
    return fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok) { var e = new Error(j.error || ('HTTP ' + r.status)); e.status = r.status; throw e; } return j; });
    });
  }

  /* ---------- প্রশ্নে ভুল জানানো ---------- */
  var REG = {};
  function keep(q) { if (q && q.id) REG[q.id] = q; return q && q.id ? '<button type="button" class="link-btn" data-rep="' + esc(q.id) + '">' + icon('flag') + ' ভুল আছে? জানান</button>' : ''; }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-rep]'); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    var q = REG[b.getAttribute('data-rep')]; if (q) report(q);
  }, true);
  function report(q) {
    var text = plain(q.q);
    UI.sheet('<h3>' + icon('flag') + ' প্রশ্নে ভুল জানান</h3><div class="small muted" style="margin-bottom:8px">' + esc(text.slice(0, 160)) + (text.length > 160 ? '…' : '') + '</div>' +
      '<div class="picks" id="rr">' + REASONS.map(function (r, i) { return '<button class="pick' + (i === 0 ? ' on' : '') + '" data-r="' + r[0] + '"><span><b>' + r[1] + '</b></span></button>'; }).join('') + '</div>' +
      '<label class="small" style="display:block;margin-top:10px"><b>বিস্তারিত</b> (ঐচ্ছিক, যেমন সঠিক উত্তর কী এবং উৎস)</label><textarea id="rn" maxlength="600" placeholder="যেমন: সঠিক উত্তর হবে “গ”, কারণ…"></textarea>' +
      '<p class="small muted" style="margin:6px 0 0">আপনার নাম, ফোন নম্বর বা অন্য কোনো ব্যক্তিগত তথ্য লিখবেন না। শুধু প্রশ্নটি আর আপনার মন্তব্য পাঠানো হবে।</p>' +
      '<div class="row" style="margin-top:10px"><span class="spacer"></span><button class="btn ghost" data-close>বাতিল</button><button class="btn" id="rs">পাঠান</button></div>',
      function (el, close) {
        var reason = 'answer';
        el.querySelector('#rr').onclick = function (e) { var b = e.target.closest('[data-r]'); if (!b) return; reason = b.getAttribute('data-r'); el.querySelectorAll('#rr .pick').forEach(function (x) { x.classList.toggle('on', x === b); }); };
        el.querySelector('#rs').onclick = function () {
          var body = { qid: String(q.id).slice(0, 120), sid: q.subject || null, lesson: q.lesson || null, q: text.slice(0, 400), ans: q.o ? plain(q.o[q.a]).slice(0, 200) : '', reason: reason, note: el.querySelector('#rn').value.trim().slice(0, 600), v: Packs.version, t: Date.now() };
          this.disabled = true;
          post('api/report', body).then(function () { close(); U.toast('ধন্যবাদ! আপনার রিপোর্ট পাঠানো হয়েছে; যাচাই করে ঠিক করা হবে।'); })
            .catch(function (err) {
              if (err.status === 429) { U.toast('অল্প সময়ে অনেক রিপোর্ট হয়েছে; কিছুক্ষণ পরে চেষ্টা করুন'); el.querySelector('#rs').disabled = false; return; }
              var Q = store.get('report_q', []); Q.push(body); store.set('report_q', Q.slice(-50)); close();
              U.toast('এখন পাঠানো গেল না; রিপোর্টটি ফোনে রাখা হলো, ইন্টারনেট পেলে নিজে থেকেই যাবে');
            });
        };
      });
  }
  function flushReports() {
    var Q = store.get('report_q', []); if (!Q.length || !navigator.onLine) return;
    var b = Q[0];
    post('api/report', b).then(function () { var R = store.get('report_q', []); R.shift(); store.set('report_q', R); if (R.length) setTimeout(flushReports, 1500); }).catch(function () { });
  }
  window.addEventListener('online', flushReports);
  setTimeout(flushReports, 8000);

  /* ---------- বিগত প্রশ্নপত্র জমা ---------- */
  function shrink(file, maxBytes) {
    return new Promise(function (res, rej) {
      if (!/^image\/(jpeg|png|webp)$/.test(file.type)) return rej(new Error('type'));
      var img = new Image(), u = URL.createObjectURL(file);
      img.onload = function () {
        URL.revokeObjectURL(u);
        var side = 1800, q = 0.82, out = null;
        for (var i = 0; i < 8; i++) {
          var k = Math.min(1, side / Math.max(img.width, img.height)), c = document.createElement('canvas');
          c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
          c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
          out = c.toDataURL('image/jpeg', q);
          if (out.length * 0.75 <= maxBytes) return res(out);
          if (q > 0.6) q -= 0.1; else side = Math.round(side * 0.8);
        }
        rej(new Error('size'));
      };
      img.onerror = function () { URL.revokeObjectURL(u); rej(new Error('read')); };
      img.src = u;
    });
  }
  function renderSubmit(app) {
    var posts = EXAMS.list.map(function (e) { return '<option>' + esc(e.name) + '</option>'; }).join('');
    app.innerHTML = '<div class="breadcrumb"><a href="#/practice">অনুশীলন</a> › প্রশ্নপত্র জমা</div><div class="hub-head"><div><h1>বিগত প্রশ্নপত্র জমা দিন</h1><p>আপনার দেওয়া পরীক্ষার প্রশ্নপত্রের ছবি পাঠালে যাচাই করে সবার জন্য যুক্ত করা হবে। এতে কোন প্রশ্ন কোন পরীক্ষায় এসেছিল, সেই চিহ্ন নির্ভুলভাবে বসানো যায়।</p></div></div>' +
      '<form class="card" id="sf" autocomplete="off">' +
      '<label class="small"><b>পদের নাম</b> *</label><input class="input" name="post" list="pl" required maxlength="160" placeholder="যেমন: অফিস সহায়ক"><datalist id="pl">' + posts + '</datalist>' +
      '<label class="small" style="display:block;margin-top:10px"><b>নিয়োগকারী প্রতিষ্ঠান</b> *</label><input class="input" name="org" required maxlength="160" placeholder="যেমন: জেলা প্রশাসকের কার্যালয়, …">' +
      '<label class="small" style="display:block;margin-top:10px"><b>পরীক্ষার তারিখ</b> *</label><input class="input" type="date" name="date" required>' +
      '<label class="small" style="display:block;margin-top:10px"><b>প্রশ্নপত্রের ছবি</b> * (JPG/PNG; ফোনে বড় ছবি নিজে থেকেই ছোট করা হবে)</label><input class="input" type="file" name="img" accept="image/jpeg,image/png,image/webp" required>' +
      '<div id="pv" style="margin-top:8px"></div>' +
      '<label class="small" style="display:block;margin-top:10px"><b>মন্তব্য</b> (ঐচ্ছিক)</label><textarea name="note" maxlength="500" placeholder="যেমন: সেট “ক”, মোট ৭০ নম্বর, ৫০টি MCQ"></textarea>' +
      '<label class="row small" style="margin-top:10px;align-items:flex-start;gap:8px"><input type="checkbox" name="ok" required style="margin-top:5px"><span>ছবিতে আমার নাম, রোল নম্বর, স্বাক্ষর বা অন্য কোনো ব্যক্তিগত তথ্য দেখা যাচ্ছে না, এবং প্রশ্নপত্রটি পরীক্ষা শেষে প্রকাশ্যে পাওয়া।</span></label>' +
      '<div class="row" style="margin-top:12px"><span class="spacer"></span><button class="btn" id="sb" type="submit">' + icon('download') + 'জমা দিন</button></div></form>' +
      '<div class="card small muted">জমা দেওয়া ছবি প্রকাশের আগে মূল প্রশ্নপত্রের সঙ্গে মিলিয়ে দেখা হয়। শুধু যাচাইয়ের পরেই প্রশ্নে “পরীক্ষায় এসেছে” চিহ্ন বসে।</div>';
    var f = app.querySelector('#sf'), data = null;
    f.img.onchange = function () {
      var file = this.files[0]; data = null; app.querySelector('#pv').innerHTML = ''; if (!file) return;
      app.querySelector('#pv').innerHTML = '<div class="small muted"><span class="spinner"></span> ছবি প্রস্তুত হচ্ছে…</div>';
      shrink(file, 1000000).then(function (d) { data = d; app.querySelector('#pv').innerHTML = '<img src="' + d + '" alt="প্রশ্নপত্রের ছবি" style="max-width:100%;max-height:260px;border-radius:12px;border:1px solid var(--line)"><div class="small muted">আকার: ' + bn(Math.round(d.length * 0.75 / 1024)) + ' KB</div>'; })
        .catch(function (e) { f.img.value = ''; app.querySelector('#pv').innerHTML = '<div class="small" style="color:var(--accent)">' + (e.message === 'type' ? 'শুধু JPG, PNG বা WEBP ছবি দেওয়া যাবে।' : 'ছবিটি ১ MB-এর মধ্যে আনা গেল না; একটু কম রেজোলিউশনের ছবি দিন।') + '</div>'; });
    };
    f.onsubmit = function (e) {
      e.preventDefault();
      if (!data) return U.toast('ছবি প্রস্তুত হওয়া পর্যন্ত অপেক্ষা করুন');
      var b = app.querySelector('#sb'); b.disabled = true;
      post('api/submit', { post: f.post.value.trim(), org: f.org.value.trim(), date: f.date.value, note: f.note.value.trim(), img: data })
        .then(function (r) { app.innerHTML = '<div class="card celebrate">' + UI.doyel() + '<h2>ধন্যবাদ!</h2><p>আপনার প্রশ্নপত্র জমা হয়েছে (নম্বর: ' + esc(r.id || '') + ')। যাচাই শেষে এটি বিগত প্রশ্নপত্রে যুক্ত হবে।</p><a class="btn" href="#/past">বিগত প্রশ্নপত্র দেখুন</a></div>'; UI.confetti(); })
        .catch(function (err) { b.disabled = false; U.toast(err.status === 429 ? 'আজ অনেকগুলো জমা হয়েছে; পরে আবার চেষ্টা করুন' : err.status === 404 || err.status === 405 ? 'এই সংস্করণে জমা দেওয়ার সার্ভার চালু নেই' : 'জমা দেওয়া যায়নি; ইন্টারনেট সংযোগ দেখে আবার চেষ্টা করুন'); });
    };
  }

  /* ---------- অফলাইন প্যাক ও লাইট মোড ---------- */
  function key(u) { var x = new URL(u, location.href); return x.origin + x.pathname; }
  function cachedSet() {
    if (!('caches' in window)) return Promise.resolve(null);
    return caches.open('ck-packs').then(function (c) { return c.keys(); }).then(function (ks) { var s = {}; ks.forEach(function (r) { s[key(r.url)] = 1; }); return s; }).catch(function () { return null; });
  }
  function kb(b) { return b >= 1048576 ? bn((b / 1048576).toFixed(1)) + ' MB' : bn(Math.max(1, Math.round(b / 1024))) + ' KB'; }
  function renderOffline(app) {
    var lite = document.documentElement.hasAttribute('data-lite');
    var groups = Packs.tracks().map(function (t) { return { t: t, subs: t.subjects.map(Packs.meta).filter(function (m) { return m && m.ready && m.files.length; }) }; }).filter(function (g) { return g.subs.length; });
    app.innerHTML = '<div class="breadcrumb"><a href="#/me">আমার যাত্রা</a> › অফলাইন ও ডেটা-সাশ্রয়</div><div class="hub-head"><div><h1>অফলাইন প্যাক ও ডেটা-সাশ্রয়</h1><p>একবার নামিয়ে রাখলে ইন্টারনেট ছাড়াই পাঠ, প্রশ্নব্যাংক ও পরীক্ষা চলবে। ওয়াই-ফাই থাকলে নামিয়ে নিন।</p></div></div>' +
      '<div class="card"><label class="row" style="gap:12px;align-items:flex-start"><input type="checkbox" id="lite"' + (lite ? ' checked' : '') + ' style="width:22px;height:22px;margin-top:3px"><span><b>লাইট মোড</b><br><span class="small muted">অ্যানিমেশন, ছায়া ও উদযাপনের কনফেটি বন্ধ থাকবে — পুরোনো বা কম দামের ফোনে দ্রুত চলবে, ব্যাটারিও বাঁচবে।</span></span></label></div>' +
      '<div id="og"><div class="card center muted"><div class="spinner"></div>নামানো প্যাক খোঁজা হচ্ছে…</div></div>' +
      '<div class="card small muted">' + icon('info') + ' ফোনের স্টোরেজ খুব কমে গেলে ব্রাউজার নিজে থেকে কিছু ক্যাশ মুছে দিতে পারে; তখন আবার নামিয়ে নিন।</div>';
    app.querySelector('#lite').onchange = function () {
      if (this.checked) { localStorage.setItem('ck_lite', '1'); document.documentElement.setAttribute('data-lite', '1'); } else { localStorage.removeItem('ck_lite'); document.documentElement.removeAttribute('data-lite'); }
      U.toast(this.checked ? 'লাইট মোড চালু হলো' : 'লাইট মোড বন্ধ হলো');
    };
    function draw(set) {
      var og = app.querySelector('#og'); if (!og) return;
      if (!set) { og.innerHTML = '<div class="card">' + UI.say('এই ব্রাউজারে অফলাইন সংরক্ষণ চালু নেই। Chrome-এ খুলে “হোম স্ক্রিনে যোগ করুন” করলে অফলাইনে পড়া যাবে।') + '</div>'; return; }
      og.innerHTML = groups.map(function (g) {
        var ids = g.subs.map(function (m) { return m.id; }), urls = Packs.fileUrls(ids).slice(1), have = urls.filter(function (u) { return set[key(u)]; }).length, all = have === urls.length;
        return '<div class="card"><div class="row"><h3 style="margin:0">' + esc(g.t.name) + '</h3><span class="spacer"></span><span class="chip ' + (all ? '' : have ? 'gold' : 'gray') + '">' + (all ? 'নামানো আছে ✓' : have ? 'আংশিক' : 'নামানো হয়নি') + '</span></div>' +
          '<div class="small muted" style="margin:4px 0 10px">' + bn(g.subs.length) + 'টি বিষয় · মোট ' + kb(Packs.bytes(ids)) + '</div>' +
          '<div class="lesson-list" style="margin:0 -16px">' + g.subs.map(function (m) {
            var u = Packs.fileUrls([m.id]).slice(1), ok = u.every(function (x) { return set[key(x)]; });
            return '<div class="planned" style="color:var(--text)"><span class="num" style="background:' + m.color + ';color:#fff;border:0">' + esc(m.emoji) + '</span><span style="flex:1;min-width:0"><b>' + esc(m.name) + '</b><small class="muted" style="display:block">' + kb(m.bytes || 0) + ' · ' + bn(m.lessons.length) + 'টি পাঠ · ' + bn(m.bank) + 'টি প্রশ্ন</small></span>' +
              (ok ? '<button class="btn sm ghost" data-del="' + m.id + '">মুছুন</button>' : '<button class="btn sm soft" data-get="' + m.id + '">' + icon('download') + 'নামান</button>') + '</div>';
          }).join('') + '</div>' +
          (all ? '' : '<button class="btn block" style="margin-top:10px" data-get="' + ids.join(',') + '">' + icon('download') + 'পুরো ট্র্যাক নামান (' + kb(Packs.bytes(ids)) + ')</button>') + '</div>';
      }).join('');
    }
    function refresh() { cachedSet().then(draw); }
    app.onclick = function (e) {
      var g = e.target.closest('[data-get]'), d = e.target.closest('[data-del]');
      if (g) {
        var ids = g.getAttribute('data-get').split(','), urls = Packs.fileUrls(ids), done = 0;
        g.disabled = true; g.innerHTML = '<span class="spinner"></span> ০%';
        caches.open('ck-packs').then(function (c) {
          return Promise.all(urls.map(function (u) {
            return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return c.put(key(u), r); }).then(function () { done++; g.innerHTML = '<span class="spinner"></span> ' + bn(Math.round(done / urls.length * 100)) + '%'; });
          }));
        }).then(function () { U.toast('নামানো শেষ — এখন ইন্টারনেট ছাড়াও চলবে'); refresh(); })
          .catch(function () { U.toast('পুরোটা নামানো যায়নি; সংযোগ দেখে আবার চেষ্টা করুন'); refresh(); });
      }
      if (d) {
        var m = Packs.meta(d.getAttribute('data-del'));
        caches.open('ck-packs').then(function (c) { return Promise.all(Packs.fileUrls([m.id]).slice(1).map(function (u) { return c.delete(key(u)); })); }).then(function () { U.toast(m.name + ' ফোন থেকে মুছে ফেলা হলো'); refresh(); });
      }
    };
    refresh();
  }

  /* ---------- ব্যাকআপ কোড (ফাইল ছাড়াই অন্য ফোনে নেওয়া) ---------- */
  var SKIP = { ck_jobs_cache: 1 };
  function snapshot() { var o = {}; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('ck_') === 0 && !SKIP[k]) o[k] = localStorage.getItem(k); } return o; }
  function b64(bytes) { var s = ''; for (var i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000)); return btoa(s); }
  function unb64(s) { var b = atob(s), a = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; }
  function pipe(bytes, stream) { return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function (x) { return new Uint8Array(x); }); }
  function makeCode() {
    var raw = new TextEncoder().encode(JSON.stringify(snapshot()));
    if (window.CompressionStream) return pipe(raw, new CompressionStream('gzip')).then(function (z) { return 'CKZ1.' + b64(z); });
    return Promise.resolve('CKJ1.' + b64(raw));
  }
  function readCode(code) {
    code = code.replace(/\s+/g, '');
    var m = code.match(/^(CKZ1|CKJ1)\.(.+)$/); if (!m) return Promise.reject(new Error('format'));
    var bytes = unb64(m[2]);
    var p = m[1] === 'CKZ1' ? (window.DecompressionStream ? pipe(bytes, new DecompressionStream('gzip')) : Promise.reject(new Error('nogzip'))) : Promise.resolve(bytes);
    return p.then(function (b) { var o = JSON.parse(new TextDecoder().decode(b)); if (!o || typeof o !== 'object') throw new Error('format'); return o; });
  }
  function settingsExtra(app) {
    var box = document.createElement('div'); box.className = 'card';
    box.innerHTML = '<h3>' + icon('shield') + ' ব্যাকআপ কোড</h3><p class="small muted">ফাইল ছাড়াই অগ্রগতি অন্য ফোনে নিতে কোডটি কপি করে নিজের কাছে (যেমন নিজের ই-মেইলে বা নোটে) রাখুন; নতুন ফোনে এখানে পেস্ট করে পুনরুদ্ধার করুন। কোডে আপনার পুরো অগ্রগতি থাকে — অন্য কাউকে দেবেন না।</p>' +
      '<div class="row"><button class="btn ghost" id="mk">কোড তৈরি করুন</button><button class="btn ghost" id="rd">কোড থেকে পুনরুদ্ধার</button><a class="btn ghost" href="#/offline">' + icon('download') + 'অফলাইন প্যাক ও লাইট মোড</a></div><div id="cb"></div>';
    app.appendChild(box);
    var cb = box.querySelector('#cb');
    box.querySelector('#mk').onclick = function () {
      makeCode().then(function (c) {
        cb.innerHTML = '<textarea class="import-area" id="code" readonly style="min-height:120px;margin-top:10px">' + c + '</textarea><div class="row small muted" style="margin-top:6px"><span>আকার: ' + bn(Math.round(c.length / 1024)) + ' KB' + (c.length > 300000 ? ' — কোডটি বড়; ব্যাকআপ ফাইল নামানোই সহজ হবে' : '') + '</span><span class="spacer"></span><button class="btn sm" id="cp">কপি করুন</button></div>';
        cb.querySelector('#cp').onclick = function () { var t = cb.querySelector('#code'); t.select(); (navigator.clipboard ? navigator.clipboard.writeText(t.value) : Promise.reject()).then(function () { U.toast('কোড কপি হয়েছে'); }).catch(function () { document.execCommand('copy'); U.toast('কোড কপি হয়েছে'); }); };
      });
    };
    box.querySelector('#rd').onclick = function () {
      cb.innerHTML = '<textarea class="import-area" id="in" placeholder="CKZ1.… দিয়ে শুরু হওয়া কোড এখানে পেস্ট করুন" style="min-height:120px;margin-top:10px"></textarea><div class="row" style="margin-top:6px"><span class="small muted">পুনরুদ্ধার করলে এই ফোনের বর্তমান অগ্রগতির জায়গায় কোডের অগ্রগতি বসবে।</span><span class="spacer"></span><button class="btn sm" id="go">পুনরুদ্ধার করুন</button></div>';
      cb.querySelector('#go').onclick = function () {
        readCode(cb.querySelector('#in').value).then(function (o) {
          var n = 0; Object.keys(o).forEach(function (k) { if (k.indexOf('ck_') === 0 && typeof o[k] === 'string') { localStorage.setItem(k, o[k]); n++; } });
          U.toast(bn(n) + 'টি তথ্য পুনরুদ্ধার হয়েছে'); setTimeout(function () { location.reload(); }, 700);
        }).catch(function (e) { U.toast(e.message === 'nogzip' ? 'এই ব্রাউজারে কোডটি খোলা যাচ্ছে না; ব্যাকআপ ফাইল ব্যবহার করুন' : 'কোডটি সঠিক নয়; পুরোটা কপি হয়েছে কি না দেখুন'); });
      };
    };
  }

  window.Support = { report: report, keep: keep, renderSubmit: renderSubmit, renderOffline: renderOffline, settingsExtra: settingsExtra, makeCode: makeCode, readCode: readCode, flushReports: flushReports };
})();
