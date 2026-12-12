/* ===================== সেবাসমূহ: নোটিশ-ফলাফল, আবেদন নির্দেশিকা, ছবি-স্বাক্ষর, বয়স, পোর্টাল, পরিকল্পনা, সেটিংস, অনুসন্ধান ===================== */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;
  var TELETALK = 'https://alljobs.teletalk.com.bd';

  /* ---------- নোটিশ, প্রবেশপত্র ও ফলাফল ---------- */
  var upd = { data: null, loading: null };
  function media(p) { return p ? (/^https?:/i.test(p) ? p : TELETALK + '/media/' + String(p).replace(/^\/+/, '')) : null; }
  function kindOf(t) {
    if (/ফলাফল|রেজাল্ট|result/i.test(t)) return 'result';
    if (/প্রবেশপত্র|এডমিট|অ্যাডমিট|admit/i.test(t)) return 'admit';
    if (/স্থগিত|বাতিল|পরিবর্তন|সংশোধ/i.test(t)) return 'change';
    if (/সময়সূচি|সময়সূচী|পরীক্ষা|মৌখিক|ব্যবহারিক|ভাইভা/i.test(t)) return 'exam';
    if (/বিজ্ঞপ্তি প্রকাশ|নিয়োগ বিজ্ঞপ্তি/i.test(t)) return 'circular';
    return 'other';
  }
  function getJson(u) { return fetch(u, { cache: 'no-cache' }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function loadUpdates() {
    if (upd.data) return Promise.resolve(upd.data);
    if (upd.loading) return upd.loading;
    upd.loading = getJson('api/updates').catch(function () {
      var A = TELETALK + '/api/v1';
      return Promise.all([
        getJson(A + '/notices/list?page=1&limit=150').catch(function () { return null; }),
        getJson(A + '/govt-jobs/result-list?page=1&limit=150').catch(function () { return null; }),
        getJson(A + '/govt-jobs/admit-card-list?page=1&limit=150').catch(function () { return null; })
      ]).then(function (r) {
        var mapJob = function (x) {
          var o = x.job_utilities_govtorganization || {};
          return { id: x.id, titleBn: x.job_title_bn || x.job_title || 'বিভিন্ন পদ', org: { nameBn: o.name_bn || o.name, short: o.short_name, logo: media(o.logo) }, date: x.updated_at || x.created_at, advNo: x.advertisement_no, site: x.application_site, resultFile: media(x.result_upload), admitUrl: x.download_url || x.application_site, admitText: x.admit_card_text, admitEnd: x.download_end_date };
        };
        return {
          updatedAt: new Date().toISOString(),
          notices: ((r[0] && r[0].notices) || []).map(function (x) { return { id: x.id, title: x.notice_title, date: x.published_at || x.created_at, urgent: x.is_urgent, file: media(x.attachment), url: TELETALK + '/urgent-notice/' + x.id, kind: kindOf(x.notice_title || '') }; }).sort(function (a, b) { return new Date(b.date) - new Date(a.date); }),
          results: ((r[1] && r[1].govtJobs) || []).map(mapJob),
          admits: ((r[2] && r[2].govtJobs) || []).map(mapJob)
        };
      });
    }).then(function (d) { upd.data = d; return d; }).finally(function () { upd.loading = null; });
    return upd.loading;
  }
  var KIND = {
    exam: ['পরীক্ষার সময়সূচি', 'cal', 'var(--blue-soft)', 'var(--blue)'],
    admit: ['প্রবেশপত্র', 'pdf', 'var(--purple-soft)', 'var(--purple)'],
    result: ['ফলাফল', 'award', 'var(--brand-soft)', 'var(--brand)'],
    change: ['পরিবর্তন/স্থগিত', 'info', 'var(--accent-soft)', 'var(--accent)'],
    circular: ['নতুন বিজ্ঞপ্তি', 'mega', 'var(--gold-soft)', '#b77400'],
    other: ['নোটিশ', 'bell', 'var(--bg)', 'var(--muted)']
  };
  function noticeItem(n) {
    var k = KIND[n.kind] || KIND.other;
    return '<a class="notice" href="' + esc(n.file || n.url) + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><span class="dot-ic" style="background:' + k[2] + ';color:' + k[3] + '">' + icon(k[1]) + '</span>' +
      '<span style="flex:1;min-width:0"><span class="t">' + esc(n.title) + '</span><span class="m" style="display:block">' + k[0] + ' · ' + U.fmtDate(n.date) + ' (' + U.ago(n.date) + ')</span></span>' + icon('ext') + '</a>';
  }
  function jobUpdateItem(j, type) {
    var href = type === 'result' ? (j.resultFile || j.site) : (j.admitUrl || j.site);
    return '<a class="notice" href="' + esc(href || '#') + '" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><span class="dot-ic" style="background:' + (type === 'result' ? 'var(--brand-soft);color:var(--brand)' : 'var(--purple-soft);color:var(--purple)') + '">' + icon(type === 'result' ? 'award' : 'pdf') + '</span>' +
      '<span style="flex:1;min-width:0"><span class="t">' + esc(j.titleBn) + '</span><span class="m" style="display:block">' + esc((j.org && (j.org.nameBn || j.org.short)) || '') + (j.org && j.org.short ? ' (' + esc(j.org.short) + ')' : '') + ' · হালনাগাদ ' + U.fmtDate(j.date) + '</span>' +
      (type === 'admit' && j.admitText ? '<span class="m" style="display:block">' + esc(j.admitText) + '</span>' : '') + '</span>' + icon('ext') + '</a>';
  }
  function renderUpdates(app, params) {
    var tab = (params && params.t) || 'all';
    app.innerHTML = '<h1>নোটিশ, প্রবেশপত্র ও ফলাফল</h1><p class="lead">লিখিত, ব্যবহারিক ও মৌখিক পরীক্ষার সময়সূচি, প্রবেশপত্র ডাউনলোডের তথ্য, পরীক্ষা স্থগিত বা পরিবর্তনের ঘোষণা এবং ফলাফল — টেলিটকের নিয়োগ-পোর্টাল থেকে স্বয়ংক্রিয়ভাবে হালনাগাদ হয়।</p>' +
      '<div class="tabs" id="tabs"></div><div id="ulist">' + Jobs.skeleton(4) + '</div>';
    loadUpdates().then(function (d) {
      var counts = { all: d.notices.length, exam: 0, admit: d.admits.length, result: d.results.length, change: 0 };
      d.notices.forEach(function (n) { if (n.kind === 'exam') counts.exam++; if (n.kind === 'change') counts.change++; if (n.kind === 'admit') counts.admit++; if (n.kind === 'result') counts.result++; });
      var tabs = [['all', 'সব নোটিশ'], ['exam', 'পরীক্ষার সময়সূচি'], ['admit', 'প্রবেশপত্র'], ['result', 'ফলাফল'], ['change', 'স্থগিত/পরিবর্তন']];
      function draw() {
        app.querySelector('#tabs').innerHTML = tabs.map(function (t) { return '<button data-t="' + t[0] + '" class="' + (tab === t[0] ? 'on' : '') + '">' + t[1] + ' <span class="chip gray">' + bn(counts[t[0]]) + '</span></button>'; }).join('');
        var html = '';
        if (tab === 'all') html = d.notices.map(noticeItem).join('');
        else if (tab === 'admit') html = d.admits.map(function (j) { return jobUpdateItem(j, 'admit'); }).join('') + d.notices.filter(function (n) { return n.kind === 'admit'; }).map(noticeItem).join('');
        else if (tab === 'result') html = d.results.map(function (j) { return jobUpdateItem(j, 'result'); }).join('') + d.notices.filter(function (n) { return n.kind === 'result'; }).map(noticeItem).join('');
        else html = d.notices.filter(function (n) { return n.kind === tab; }).map(noticeItem).join('');
        app.querySelector('#ulist').innerHTML = html || '<div class="empty card">' + icon('info') + '<p>এই মুহূর্তে এ ধরনের কোনো ঘোষণা নেই। নতুন ঘোষণা এলে এখানে স্বয়ংক্রিয়ভাবে যুক্ত হবে।</p></div>';
      }
      app.querySelector('#tabs').onclick = function (e) { var b = e.target.closest('[data-t]'); if (!b) return; tab = b.getAttribute('data-t'); draw(); };
      draw();
    }).catch(function () { app.querySelector('#ulist').innerHTML = '<div class="empty card">তথ্য আনা যায়নি; ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।</div>'; });
  }

  /* ---------- সেবাসমূহের তালিকা ---------- */
  function renderServices(app) {
    var items = [
      ['#/jobs', 'brief', 'নিয়োগ বিজ্ঞপ্তি', '১০–২০ গ্রেডের সব চলমান সরকারি বিজ্ঞপ্তি; গ্রেড, বয়স ও প্রতিষ্ঠান অনুযায়ী বাছাই'],
      ['#/updates', 'mega', 'নোটিশ, প্রবেশপত্র ও ফলাফল', 'পরীক্ষার সময়সূচি, প্রবেশপত্র, স্থগিতের ঘোষণা ও ফলাফল'],
      ['#/guide', 'check', 'অনলাইনে আবেদনের পূর্ণ নির্দেশিকা', 'ফরম পূরণ থেকে SMS-এ ফি জমা ও প্রবেশপত্র সংগ্রহ পর্যন্ত'],
      ['#/photo', 'image', 'ছবি ও স্বাক্ষর প্রস্তুত করুন', '৩০০×৩০০ ছবি (১০০ কেবি) ও ৩০০×৮০ স্বাক্ষর (৬০ কেবি) — ফোনেই'],
      ['#/age', 'calc', 'বয়স হিসাব', 'নির্দিষ্ট তারিখে আপনার সঠিক বয়স ও আবেদনের যোগ্যতা'],
      ['#/portals', 'link', 'সরকারি নিয়োগ-পোর্টাল', 'পিএসসি, ব্যাংক, পুলিশ, প্রতিরক্ষা বাহিনীসহ দাপ্তরিক ঠিকানা'],
      ['#/plan', 'plan', 'পড়ার পরিকল্পনা', 'পরীক্ষার তারিখ অনুযায়ী দিনভিত্তিক অধ্যয়নসূচি'],
      ['#/daily', 'cal', 'আজকের অনুশীলনী', 'প্রতিদিন নতুন ১৫টি প্রশ্ন'],
      ['#/tricks', 'brain', 'মনে রাখার কৌশল', 'সক্রিয় স্মরণ, স্মৃতিপ্রাসাদ, ফাইনম্যান কৌশল ও প্রতিটি বিষয়ের স্মরণসূত্র'],
      ['#/bank', 'grid', 'প্রশ্নব্যাংক', 'নয়টি বিষয়ে ১০০০টি করে প্রশ্ন; অধ্যায় ধরে পড়া, অনুশীলন ও চিহ্নিত করে রাখা'],
      ['#/past', 'pdf', 'বিগত ও মডেল প্রশ্নপত্র', 'পদভিত্তিক পূর্ণ প্রশ্নপত্র; যাচাইকৃত বিগত প্রশ্নপত্র যুক্ত করার সুবিধা'],
      ['#/exam', 'test', 'মডেল টেস্ট', 'পদভিত্তিক প্রশ্নবিন্যাস, সময় ও নেতিবাচক নম্বরসহ'],
      ['#/revise', 'cards', 'ফ্ল্যাশকার্ডে পুনরাবৃত্তি', 'বিরতিপূর্ণ পুনরাবৃত্তির মাধ্যমে দীর্ঘমেয়াদি স্মরণ'],
      ['#/typing', 'key', 'টাইপিং পরীক্ষা', 'বাংলা ও ইংরেজি লেখার গতি ও নির্ভুলতা যাচাই'],
      ['#/prep/written', 'mic', 'লিখিত ও মৌখিক পরীক্ষা', 'দরখাস্ত, অনুবাদ, মৌখিক পরীক্ষার প্রশ্ন ও আচরণবিধি'],
      ['#/saved', 'bookmark', 'সংরক্ষিত বিজ্ঞপ্তি', 'আপনার বাছাই করা পদ, শেষ সময়ের ক্রমানুসারে'],
      ['#/search', 'search', 'অনুসন্ধান', 'বিজ্ঞপ্তি, পাঠ্যসূচি ও প্রশ্নব্যাংক — সব জায়গায় একসঙ্গে খোঁজ'],
      ['#/settings', 'gear', 'পড়ার সুবিধা ও সেটিংস', 'ফন্ট, অক্ষরের আকার, থিম, নোটিফিকেশন ও তথ্যের ব্যাকআপ']
    ];
    app.innerHTML = '<h1>সেবাসমূহ</h1><p class="lead">চাকরির খোঁজ থেকে আবেদন, প্রস্তুতি থেকে ফলাফল — প্রয়োজনীয় সব সেবা এক জায়গায়।</p>' +
      '<div class="grid cols-3">' + items.map(function (i) { return '<a class="card tool-card" href="' + i[0] + '"><span class="ic">' + icon(i[1]) + '</span><span><b>' + i[2] + '</b><span>' + i[3] + '</span></span></a>'; }).join('') + '</div>';
  }

  /* ---------- আবেদন নির্দেশিকা ---------- */
  function smsCode(job) {
    var m = String((job && job.applyUrl) || '').match(/^https?:\/\/([a-z0-9-]+)\.teletalk\.com\.bd/i);
    return m && !/^(alljobs|www)$/i.test(m[1]) ? m[1].toUpperCase() : null;
  }
  function smsBox(job) {
    var code = smsCode(job);
    if (!code) return '';
    return '<div class="box tip" style="margin-top:14px"><div class="t">' + icon('mega') + 'আবেদন ফি জমার SMS (টেলিটক প্রি-পেইড নম্বর থেকে)</div>' +
      '<p style="margin:4px 0">অনলাইন ফরম জমার পর পাওয়া <b>User ID</b> দিয়ে ৭২ ঘণ্টার মধ্যে দুটি SMS পাঠাতে হয়:</p>' +
      '<div class="sms">' + code + ' &lt;স্পেস&gt; User ID  →  16222</div>' +
      '<div class="sms">' + code + ' &lt;স্পেস&gt; YES &lt;স্পেস&gt; PIN &lt;স্পেস&gt; যোগাযোগের মোবাইল নম্বর  →  16222</div>' +
      '<p class="small muted" style="margin:4px 0 0">কোডটি আবেদনের ওয়েবসাইটের ঠিকানা থেকে নেওয়া; বিজ্ঞপ্তিতে উল্লিখিত কোডের সঙ্গে মিলিয়ে নিন। <a href="#/guide">পূর্ণ নির্দেশিকা</a></p></div>';
  }
  function renderGuide(app) {
    app.innerHTML = '<div class="lesson"><h1>অনলাইনে সরকারি চাকরির আবেদন: ধাপে ধাপে নির্দেশিকা</h1>' +
      '<p class="lead">বাংলাদেশের অধিকাংশ সরকারি দপ্তর টেলিটকের মাধ্যমে আবেদন গ্রহণ করে। প্রতিটি ধাপ সঠিকভাবে সম্পন্ন না হলে আবেদন অসম্পূর্ণ থেকে যায় — ফি জমা না হওয়াই সবচেয়ে সাধারণ ভুল। নিচের ক্রম অনুসরণ করুন।</p>' +
      '<div class="card lesson-body"><ol class="steps">' +
      '<li><b>বিজ্ঞপ্তি মনোযোগ দিয়ে পড়ুন।</b> পদের নাম, শিক্ষাগত যোগ্যতা, বয়সসীমা (কোন তারিখে গণনা হবে), জেলা কোটা, অভিজ্ঞতা ও আবেদনের শেষ সময় চিহ্নিত করুন। যোগ্যতা না থাকলে আবেদন করলে পরে প্রার্থিতা বাতিল হয়।</li>' +
      '<li><b>ছবি ও স্বাক্ষর প্রস্তুত রাখুন।</b> সাধারণ মান: রঙিন ছবি <b>৩০০ × ৩০০ পিক্সেল, সর্বোচ্চ ১০০ কিলোবাইট</b>; স্বাক্ষর <b>৩০০ × ৮০ পিক্সেল, সর্বোচ্চ ৬০ কিলোবাইট</b>, JPG ফরম্যাটে। <a href="#/photo">এই সেবাটি</a> দিয়ে মোবাইলেই ঠিক মাপে তৈরি করতে পারবেন।</li>' +
      '<li><b>অনলাইন ফরম পূরণ করুন।</b> বিজ্ঞপ্তিতে দেওয়া ওয়েবসাইটে (যেমন <i>xxx.teletalk.com.bd</i>) “Application Form”-এ প্রবেশ করে নিজের নাম, পিতা-মাতার নাম, জন্মতারিখ, জাতীয় পরিচয়পত্র/জন্মনিবন্ধন নম্বর ও শিক্ষাগত তথ্য সনদ অনুযায়ী হুবহু লিখুন। জমা দেওয়ার আগে প্রিভিউ দেখে প্রতিটি তথ্য যাচাই করুন।</li>' +
      '<li><b>Applicant’s Copy সংরক্ষণ করুন।</b> ফরম জমা দিলে ছবিসহ একটি কপি আসে, যাতে আপনার <b>User ID</b> লেখা থাকে। এটি প্রিন্ট বা PDF করে রাখুন; এই User ID ছাড়া ফি জমা দেওয়া যায় না।</li>' +
      '<li><b>৭২ ঘণ্টার মধ্যে SMS-এ ফি জমা দিন।</b> যেকোনো টেলিটক প্রি-পেইড নম্বর থেকে প্রয়োজনীয় ব্যালান্স রেখে দুটি SMS পাঠান:' +
      '<div class="sms">প্রথম SMS:  JOBCODE &lt;স্পেস&gt; User ID  →  16222</div>' +
      '<div class="sms">দ্বিতীয় SMS:  JOBCODE &lt;স্পেস&gt; YES &lt;স্পেস&gt; PIN &lt;স্পেস&gt; যোগাযোগের মোবাইল নম্বর  →  16222</div>' +
      'প্রথম SMS-এর ফিরতি বার্তায় ফি-র পরিমাণ ও একটি PIN আসে; দ্বিতীয় SMS-এর পর ফি কেটে নিয়ে নিশ্চিতকরণ বার্তায় User ID ও Password পাঠানো হয়। এই দুটি তথ্য পরীক্ষা শেষ না হওয়া পর্যন্ত সংরক্ষণ করুন। <i>JOBCODE</i> হলো বিজ্ঞপ্তিতে উল্লিখিত প্রতিষ্ঠানের সংক্ষিপ্ত কোড।</li>' +
      '<li><b>প্রবেশপত্র ডাউনলোড করুন।</b> পরীক্ষার আগে যোগাযোগের নম্বরে SMS আসে। একই ওয়েবসাইটে User ID ও Password দিয়ে “Admit Card” ডাউনলোড করে রঙিন প্রিন্ট নিন। পরীক্ষা ও মৌখিক পরীক্ষায় এটি সঙ্গে রাখতে হয়। এই ওয়েবসাইটের <a href="#/updates?t=admit">প্রবেশপত্র</a> অংশেও ঘোষণা দেখতে পাবেন।</li>' +
      '</ol></div>' +
      '<div class="card lesson-body"><h2>User ID বা PIN হারিয়ে গেলে</h2>' +
      '<div class="sms">User ID জানতে:  JOBCODE Help User SSC-বোর্ড SSC-রোল SSC-সাল  →  16222</div>' +
      '<div class="sms">PIN জানতে:  JOBCODE Help PIN PIN-নম্বর  →  16222</div>' +
      '<p class="small muted">উদাহরণ: <i>TAX24 Help User Dhaka 123456 2015</i>। নির্দিষ্ট বিজ্ঞপ্তিতে ভিন্ন নির্দেশনা থাকলে সেটিই অনুসরণীয়।</p></div>' +
      '<div class="card lesson-body"><h2>যে ভুলগুলোর কারণে আবেদন বাতিল হয়</h2><ul>' +
      '<li>ফরম জমা দিয়েছেন, কিন্তু ৭২ ঘণ্টার মধ্যে SMS-এ ফি দেননি — আবেদন গ্রহণযোগ্য হয় না।</li>' +
      '<li>সনদের সঙ্গে নাম বা জন্মতারিখের বানান মেলে না।</li>' +
      '<li>ঝাপসা, সেলফি ধরনের বা পুরোনো ছবি; অন্যের মোবাইল নম্বর ব্যবহার করে পরে যোগাযোগ হারানো।</li>' +
      '<li>জেলা কোটা বা স্থায়ী ঠিকানা ভুল দেওয়া; প্রযোজ্য না হলেও কোটা দাবি করা।</li>' +
      '<li>শেষ দিনে আবেদন — সার্ভারের চাপে প্রায়ই ফরম জমা হয় না। অন্তত দুই দিন আগে আবেদন সারুন।</li></ul></div>' +
      '<div class="card lesson-body"><h2>বয়সসীমা ও কোটা সম্পর্কে</h2>' +
      '<p>২০২৪ সালে জারি হওয়া সরকারি সিদ্ধান্ত অনুযায়ী সরকারি চাকরিতে প্রবেশের সাধারণ সর্বোচ্চ বয়সসীমা <b>৩২ বছর</b>। একই বছর আপিল বিভাগের রায় ও সরকারি প্রজ্ঞাপনের আলোকে নবম থেকে বিশতম গ্রেডের সরাসরি নিয়োগে কোটা পুনর্নির্ধারিত হয়: মেধা <b>৯৩%</b>, বীর মুক্তিযোদ্ধা, শহীদ মুক্তিযোদ্ধা ও বীরাঙ্গনার সন্তান <b>৫%</b>, ক্ষুদ্র নৃ-গোষ্ঠী <b>১%</b>, প্রতিবন্ধী ও তৃতীয় লিঙ্গ <b>১%</b>।</p>' +
      H.warn('বয়স কোন তারিখের ভিত্তিতে গণনা হবে, কোন কোটায় বয়স শিথিলযোগ্য এবং কোটা বণ্টনের সর্বশেষ নিয়ম প্রতিটি বিজ্ঞপ্তিতে আলাদাভাবে উল্লেখ থাকে। বিজ্ঞপ্তির নির্দেশনাই চূড়ান্ত; নীতিমালা পরিবর্তিত হলে সর্বশেষ প্রজ্ঞাপন অনুসরণ করুন।', 'বিজ্ঞপ্তিই চূড়ান্ত') +
      '<p><a class="btn" href="#/age">' + icon('calc') + 'আমার বয়স হিসাব করুন</a></p></div></div>';
  }

  /* ---------- ছবি ও স্বাক্ষর ---------- */
  function renderPhoto(app) {
    var SPECS = {
      photo: { w: 300, h: 300, kb: 100, name: 'photo', label: 'ছবি (৩০০ × ৩০০, সর্বোচ্চ ১০০ কেবি)' },
      sign: { w: 300, h: 80, kb: 60, name: 'signature', label: 'স্বাক্ষর (৩০০ × ৮০, সর্বোচ্চ ৬০ কেবি)' }
    };
    var mode = 'photo', img = null, zoom = 1, ox = 0, oy = 0, bright = 0, clean = false;
    app.innerHTML = '<h1>ছবি ও স্বাক্ষর প্রস্তুত করুন</h1><p class="lead">টেলিটকের আবেদনে নির্ধারিত মাপ ও আকারে ছবি এবং স্বাক্ষর তৈরি করুন। ছবি আপনার ডিভাইসেই প্রক্রিয়াজাত হয়; কোনো সার্ভারে পাঠানো হয় না।</p>' +
      '<div class="tabs" id="pm"><button data-m="photo" class="on">ছবি</button><button data-m="sign">স্বাক্ষর</button></div>' +
      '<div class="photo-tool"><div class="card"><label class="drop" id="drop"><input type="file" accept="image/*" id="file" hidden>' + icon('image') + '<div><b>ছবি বাছাই করুন বা এখানে টেনে আনুন</b></div><div class="muted small" id="hint">সাদা বা হালকা পটভূমিতে, মুখমণ্ডল স্পষ্ট এমন সাম্প্রতিক ছবি</div></label>' +
      '<div id="ctrls" class="hide" style="margin-top:12px">' +
      '<label class="small"><b>বড়/ছোট করুন</b></label><div class="range-row"><input type="range" id="z" min="1" max="3" step="0.01" value="1"></div>' +
      '<label class="small"><b>ডানে-বাঁয়ে সরান</b></label><div class="range-row"><input type="range" id="x" min="-1" max="1" step="0.01" value="0"></div>' +
      '<label class="small"><b>ওপরে-নিচে সরান</b></label><div class="range-row"><input type="range" id="y" min="-1" max="1" step="0.01" value="0"></div>' +
      '<label class="small"><b>উজ্জ্বলতা</b></label><div class="range-row"><input type="range" id="b" min="-40" max="60" step="1" value="0"></div>' +
      '<label class="row small" id="cleanRow" style="font-weight:500"><input type="checkbox" id="cl"> পটভূমি সাদা ও কালি গাঢ় করুন (স্বাক্ষরের জন্য)</label>' +
      '</div></div>' +
      '<div class="card"><h3 id="olabel"></h3><div class="preview-box"><canvas id="out"></canvas></div><div id="meta" class="muted small center" style="margin-top:8px">কোনো ছবি বাছাই করা হয়নি</div>' +
      '<div class="row" style="justify-content:center;margin-top:10px"><a class="btn" id="dl" download>' + icon('check') + 'ডাউনলোড করুন</a></div>' +
      '<ul class="small muted" style="margin-top:12px"><li>স্বাক্ষর সাদা কাগজে কালো বা নীল কালিতে করে আলোয় ছবি তুলুন।</li><li>চশমার প্রতিফলন, টুপি বা সানগ্লাস এড়িয়ে চলুন।</li><li>ফাইলের নাম ইংরেজিতে রাখুন; অনেক ওয়েবসাইট বাংলা নাম গ্রহণ করে না।</li></ul></div></div>';
    var out = app.querySelector('#out'), ctx = out.getContext('2d'), dl = app.querySelector('#dl'), meta = app.querySelector('#meta');
    function spec() { return SPECS[mode]; }
    function setMode(m) {
      mode = m; app.querySelectorAll('#pm button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-m') === m); });
      app.querySelector('#olabel').textContent = spec().label;
      app.querySelector('#cl').checked = clean = m === 'sign';
      app.querySelector('#hint').textContent = m === 'sign' ? 'সাদা কাগজে করা স্বাক্ষরের স্পষ্ট ছবি' : 'সাদা বা হালকা পটভূমিতে, মুখমণ্ডল স্পষ্ট এমন সাম্প্রতিক ছবি';
      render();
    }
    function render() {
      var s = spec(); out.width = s.w; out.height = s.h;
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, s.w, s.h);
      if (!img) { dl.classList.add('hide'); return; }
      var scale = Math.max(s.w / img.width, s.h / img.height) * zoom;
      var dw = img.width * scale, dh = img.height * scale;
      var dx = (s.w - dw) / 2 + ox * (dw - s.w) / 2, dy = (s.h - dh) / 2 + oy * (dh - s.h) / 2;
      ctx.filter = 'brightness(' + (100 + bright) + '%)' + (clean ? ' grayscale(1) contrast(1.6)' : '');
      ctx.drawImage(img, dx, dy, dw, dh);
      ctx.filter = 'none';
      if (clean) {
        var d = ctx.getImageData(0, 0, s.w, s.h), p = d.data;
        for (var i = 0; i < p.length; i += 4) { var v = (p[i] + p[i + 1] + p[i + 2]) / 3; if (v > 165) { p[i] = p[i + 1] = p[i + 2] = 255; } else { var k = Math.max(0, v - 40); p[i] = p[i + 1] = p[i + 2] = k; } }
        ctx.putImageData(d, 0, 0);
      }
      encode();
    }
    var encTimer;
    function encode() {
      clearTimeout(encTimer);
      encTimer = setTimeout(function () {
        var s = spec(), q = 0.92;
        (function tryQ() {
          out.toBlob(function (blob) {
            if (!blob) return;
            if (blob.size > s.kb * 1024 && q > 0.3) { q -= 0.07; return tryQ(); }
            if (dl.href) URL.revokeObjectURL(dl.href);
            dl.href = URL.createObjectURL(blob);
            dl.download = s.name + '_' + s.w + 'x' + s.h + '.jpg';
            dl.classList.remove('hide');
            meta.innerHTML = 'মাপ: ' + bn(s.w) + ' × ' + bn(s.h) + ' পিক্সেল · আকার: <b>' + bn((blob.size / 1024).toFixed(1)) + ' কেবি</b> ' + (blob.size <= s.kb * 1024 ? '<span class="chip">নির্ধারিত সীমার মধ্যে</span>' : '<span class="chip red">সীমা অতিক্রম</span>');
          }, 'image/jpeg', q);
        })();
      }, 120);
    }
    function load(file) {
      if (!file || !/^image\//.test(file.type)) return U.toast('একটি ছবি ফাইল বাছাই করুন');
      var r = new FileReader();
      r.onload = function () { var im = new Image(); im.onload = function () { img = im; zoom = 1; ox = oy = 0; ['z', 'x', 'y', 'b'].forEach(function (k) { app.querySelector('#' + k).value = k === 'z' ? 1 : 0; }); bright = 0; app.querySelector('#ctrls').classList.remove('hide'); render(); }; im.src = r.result; };
      r.readAsDataURL(file);
    }
    app.querySelector('#file').onchange = function () { load(this.files[0]); };
    var drop = app.querySelector('#drop');
    ['dragover', 'dragenter'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.add('over'); }); });
    ['dragleave', 'drop'].forEach(function (ev) { drop.addEventListener(ev, function (e) { e.preventDefault(); drop.classList.remove('over'); }); });
    drop.addEventListener('drop', function (e) { load(e.dataTransfer.files[0]); });
    app.querySelector('#z').oninput = function () { zoom = +this.value; render(); };
    app.querySelector('#x').oninput = function () { ox = -this.value; render(); };
    app.querySelector('#y').oninput = function () { oy = -this.value; render(); };
    app.querySelector('#b').oninput = function () { bright = +this.value; render(); };
    app.querySelector('#cl').onchange = function () { clean = this.checked; render(); };
    app.querySelector('#pm').onclick = function (e) { var b = e.target.closest('[data-m]'); if (b) setMode(b.getAttribute('data-m')); };
    setMode('photo');
  }

  /* ---------- বয়স হিসাব ---------- */
  function ageBetween(a, b) {
    var y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
    if (d < 0) { m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
    if (m < 0) { y--; m += 12; }
    return { y: y, m: m, d: d };
  }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function renderAge(app) {
    var dob = store.get('dob', ''), ref = iso(new Date());
    app.innerHTML = '<h1>বয়স হিসাব</h1><p class="lead">বিজ্ঞপ্তিতে উল্লিখিত তারিখে আপনার বয়স কত হবে এবং সাধারণ বয়সসীমার মধ্যে আছেন কি না, তা নির্ভুলভাবে দেখুন।</p>' +
      '<div class="card"><div class="form-grid"><div><label for="d1">জন্মতারিখ (সনদ অনুযায়ী)</label><input class="input" type="date" id="d1" value="' + esc(dob) + '"></div>' +
      '<div><label for="d2">যে তারিখে বয়স গণনা হবে</label><input class="input" type="date" id="d2" value="' + ref + '"></div>' +
      '<div><label for="mx">সর্বোচ্চ বয়সসীমা (বছর)</label><select class="input" id="mx"><option value="30">৩০</option><option value="32" selected>৩২</option><option value="35">৩৫</option><option value="40">৪০</option></select></div></div>' +
      '<div id="res" style="margin-top:16px"></div></div>' +
      '<div class="card small"><b>মনে রাখুন:</b> অধিকাংশ বিজ্ঞপ্তিতে নির্দিষ্ট একটি তারিখে (প্রায়ই বিজ্ঞপ্তি প্রকাশ বা আবেদন শুরুর তারিখে) বয়স গণনা করা হয়। সাধারণভাবে নির্দিষ্ট বয়স “পূর্ণ” হওয়ার দিন পর্যন্ত আবেদনের যোগ্যতা বজায় থাকে; তবে প্রতিটি বিজ্ঞপ্তির শর্ত আলাদাভাবে দেখে নিন।</div>';
    function calc() {
      var a = app.querySelector('#d1').value, b = app.querySelector('#d2').value, mx = +app.querySelector('#mx').value;
      store.set('dob', a);
      var res = app.querySelector('#res');
      if (!a || !b) { res.innerHTML = '<p class="muted">জন্মতারিখ দিন।</p>'; return; }
      var A = new Date(a + 'T00:00:00'), B = new Date(b + 'T00:00:00');
      if (B < A) { res.innerHTML = '<p class="muted">গণনার তারিখ জন্মতারিখের পরে হতে হবে।</p>'; return; }
      var g = ageBetween(A, B);
      var limit = new Date(A); limit.setFullYear(A.getFullYear() + mx);
      var min18 = new Date(A); min18.setFullYear(A.getFullYear() + 18);
      var ok = B >= min18 && B <= limit;
      res.innerHTML = '<div class="big-result">' + bn(g.y) + ' বছর ' + bn(g.m) + ' মাস ' + bn(g.d) + ' দিন</div>' +
        '<p>' + (ok ? '<span class="chip">সাধারণ বয়সসীমার (১৮–' + bn(mx) + ') মধ্যে</span>' : '<span class="chip red">সাধারণ বয়সসীমার (১৮–' + bn(mx) + ') বাইরে</span>') + '</p>' +
        '<p>আপনার ' + bn(mx) + ' বছর পূর্ণ হচ্ছে <b>' + U.fmtDate(limit, true) + '</b>। ' + (limit > new Date() ? 'আজ থেকে আর ' + bn(Math.ceil((limit - new Date()) / 86400000)) + ' দিন।' : '') + '</p>';
    }
    ['d1', 'd2', 'mx'].forEach(function (k) { app.querySelector('#' + k).addEventListener('input', calc); app.querySelector('#' + k).addEventListener('change', calc); });
    calc();
  }

  /* ---------- নিয়োগ-পোর্টাল ---------- */
  function renderPortals(app) {
    var P = [
      ['টেলিটক সরকারি নিয়োগ-পোর্টাল', 'https://alljobs.teletalk.com.bd/jobs/government', 'অধিকাংশ মন্ত্রণালয়, অধিদপ্তর ও জেলা কার্যালয়ের বিজ্ঞপ্তি, প্রবেশপত্র ও ফলাফল। এই ওয়েবসাইটের মূল উৎস।'],
      ['বাংলাদেশ সরকারি কর্ম কমিশন (পিএসসি)', 'https://bpsc.gov.bd', 'বিসিএস ও নন-ক্যাডার প্রথম শ্রেণি থেকে দ্বিতীয় শ্রেণির (৯ম–১২তম গ্রেড) পদের বিজ্ঞপ্তি ও ফলাফল।'],
      ['ব্যাংকার্স সিলেকশন কমিটি / বাংলাদেশ ব্যাংক', 'https://erecruitment.bb.org.bd', 'রাষ্ট্রায়ত্ত ও বিশেষায়িত ব্যাংকের অফিসার, ক্যাশ অফিসার প্রভৃতি পদের সমন্বিত নিয়োগ।'],
      ['বাংলাদেশ পুলিশ', 'https://www.police.gov.bd', 'ট্রেইনি রিক্রুট কনস্টেবল, এসআই ও সার্জেন্ট নিয়োগের বিজ্ঞপ্তি।'],
      ['বাংলাদেশ সেনাবাহিনী', 'https://joinbangladesharmy.army.mil.bd', 'সৈনিক, বেসামরিক কর্মচারী ও কমিশনড পদে নিয়োগ।'],
      ['বাংলাদেশ নৌবাহিনী', 'https://joinnavy.navy.mil.bd', 'নাবিক, এমওডিসি ও বেসামরিক পদে নিয়োগ।'],
      ['বাংলাদেশ বিমানবাহিনী', 'https://joinbangladeshairforce.mil.bd', 'বিমানসেনা ও বেসামরিক পদে নিয়োগ।'],
      ['বর্ডার গার্ড বাংলাদেশ', 'https://joinborderguard.bgb.gov.bd', 'সিপাহি ও বেসামরিক পদে নিয়োগ।'],
      ['প্রাথমিক শিক্ষা অধিদপ্তর', 'https://dpe.gov.bd', 'সরকারি প্রাথমিক বিদ্যালয়ের সহকারী শিক্ষক নিয়োগ ও ফলাফল।'],
      ['বেসরকারি শিক্ষক নিবন্ধন ও প্রত্যয়ন কর্তৃপক্ষ (এনটিআরসিএ)', 'https://ntrca.gov.bd', 'শিক্ষক নিবন্ধন পরীক্ষা ও গণবিজ্ঞপ্তি।'],
      ['বাংলাদেশ রেলওয়ে', 'https://railway.gov.bd', 'রেলওয়ের বিভিন্ন গ্রেডের নিয়োগ বিজ্ঞপ্তি ও নোটিশ।'],
      ['জনপ্রশাসন মন্ত্রণালয়', 'https://mopa.gov.bd', 'নিয়োগবিধি, বয়সসীমা, কোটা ও চাকরি-সংক্রান্ত প্রজ্ঞাপন।'],
      ['মুদ্রণ ও প্রকাশনা অধিদপ্তর (বাংলাদেশ গেজেট)', 'https://dpp.gov.bd', 'সরকারি গেজেট ও প্রজ্ঞাপনের দাপ্তরিক উৎস।'],
      ['জাতীয় তথ্য বাতায়ন', 'https://bangladesh.gov.bd', 'সব দপ্তরের ওয়েবসাইটের সূচি; প্রতিটি দপ্তরের নোটিশ বোর্ডে স্থানীয় নিয়োগের ঘোষণা থাকে।']
    ];
    app.innerHTML = '<h1>সরকারি নিয়োগ-পোর্টাল</h1><p class="lead">কিছু প্রতিষ্ঠান নিজস্ব ওয়েবসাইটে আবেদন নেয়। নিচের তালিকায় দাপ্তরিক ঠিকানাগুলো দেওয়া হলো; প্রতারণা এড়াতে সবসময় <b>.gov.bd</b> বা <b>.mil.bd</b> ডোমেইন এবং টেলিটকের ঠিকানা যাচাই করুন।</p>' +
      H.warn('সরকারি চাকরির জন্য কোনো ব্যক্তি বা ফেসবুক পাতাকে টাকা দেবেন না। নির্ধারিত আবেদন ফি ছাড়া নিয়োগে কোনো অর্থ লেনদেন হয় না; এমন প্রস্তাব পেলে নিকটস্থ থানায় বা ৯৯৯-এ জানান।', 'প্রতারণা থেকে সাবধান') +
      '<div class="grid cols-2">' + P.map(function (p) { return '<a class="card tool-card" href="' + p[1] + '" target="_blank" rel="noopener"><span class="ic">' + icon('link') + '</span><span><b>' + p[0] + '</b><span>' + p[2] + '</span><span class="small" style="display:block;color:var(--brand);margin-top:4px">' + p[1].replace(/^https?:\/\//, '') + '</span></span></a>'; }).join('') + '</div>';
  }

  /* ---------- পড়ার পরিকল্পনা ---------- */
  function renderPlan(app) {
    var plan = store.get('plan', null);
    var subs = Prep.subjects();
    if (!plan) {
      var def = new Date(Date.now() + 60 * 86400000);
      app.innerHTML = '<h1>পড়ার পরিকল্পনা</h1><p class="lead">পরীক্ষার সম্ভাব্য তারিখ ও প্রতিদিনের সময় জানালে পুরো পাঠ্যক্রমকে দিনভিত্তিক সূচিতে ভাগ করে দেওয়া হবে। প্রতি সপ্তাহের শেষ দিন পুনরাবৃত্তি ও মডেল টেস্ট, আর শেষ সপ্তাহ সম্পূর্ণ রিভিশনের জন্য রাখা হয় — যা শিক্ষাবিজ্ঞানে প্রমাণিত কার্যকর বিন্যাস।</p>' +
        '<div class="card"><div class="form-grid"><div><label for="pd">পরীক্ষার সম্ভাব্য তারিখ</label><input class="input" type="date" id="pd" value="' + iso(def) + '"></div>' +
        '<div><label for="ph">প্রতিদিন কতটুকু সময়</label><select class="input" id="ph"><option value="1">প্রায় ১ ঘণ্টা (দিনে ১টি পাঠ)</option><option value="2" selected>প্রায় ২ ঘণ্টা (দিনে ২টি পাঠ)</option><option value="3">৩ ঘণ্টা বা বেশি (দিনে ৩টি পাঠ)</option></select></div></div>' +
        '<h3 style="margin-top:16px">যে বিষয়গুলো অন্তর্ভুক্ত হবে</h3><div class="grid cols-3" id="ps">' + subs.map(function (s) { return '<label class="opt" style="align-items:center"><input type="checkbox" value="' + s.id + '" checked> ' + Prep.glyph(s, true) + ' ' + esc(s.name) + '</label>'; }).join('') + '</div>' +
        '<div style="margin-top:14px"><button class="btn" id="mk">' + icon('plan') + 'পরিকল্পনা তৈরি করুন</button></div></div>';
      app.querySelector('#mk').onclick = function () {
        var date = app.querySelector('#pd').value, per = +app.querySelector('#ph').value;
        var sids = [].slice.call(app.querySelectorAll('#ps input:checked')).map(function (x) { return x.value; });
        if (!date || !sids.length) return U.toast('তারিখ ও অন্তত একটি বিষয় বাছাই করুন');
        var start = U.dayNumber(Date.now()), end = U.dayNumber(new Date(date + 'T12:00:00').getTime());
        var days = end - start;
        if (days < 7) return U.toast('পরিকল্পনার জন্য অন্তত এক সপ্তাহ সময় প্রয়োজন');
        // বিষয়গুলো পর্যায়ক্রমে সাজানো — একঘেয়েমি কমে, মিশ্র অনুশীলনে (Interleaving) শেখা দৃঢ় হয়
        var lists = sids.map(function (id) { return subs.find(function (s) { return s.id === id; }).lessons.map(function (l) { return l.id; }); });
        var queue = [], k = 0;
        while (lists.some(function (l) { return l.length; })) { var L = lists[k % lists.length]; if (L.length) queue.push(L.shift()); k++; }
        var studyDays = days - 7, items = [];
        for (var i = 0; i < days; i++) {
          var dn = start + i, type, ls = [];
          if (i >= studyDays) type = i === days - 1 ? 'rest' : 'final';
          else if ((i + 1) % 7 === 0) type = 'review';
          else { type = 'study'; ls = queue.splice(0, per); if (!ls.length) type = 'review'; }
          items.push({ d: dn, t: type, l: ls });
        }
        if (queue.length) {
          // সময় কম হলে বাকি পাঠগুলো পড়ার দিনে সমভাবে যোগ
          var sd = items.filter(function (x) { return x.t === 'study'; }), j = 0;
          while (queue.length && sd.length) { sd[j % sd.length].l.push(queue.shift()); j++; }
        }
        store.set('plan', { created: Date.now(), exam: date, items: items, done: {} });
        renderPlan(app);
      };
      return;
    }
    var today = U.dayNumber(Date.now()), doneMap = plan.done || {};
    var total = plan.items.length, completed = plan.items.filter(function (x) { return doneMap[x.d]; }).length;
    var LBL = { study: 'নতুন পাঠ', review: 'সাপ্তাহিক পুনরাবৃত্তি ও মডেল টেস্ট', final: 'চূড়ান্ত প্রস্তুতি: পূর্ণ মডেল টেস্ট ও ভুলের পুনরাবৃত্তি', rest: 'পরীক্ষার আগের দিন: হালকা রিভিশন ও বিশ্রাম' };
    app.innerHTML = '<h1>আমার পড়ার পরিকল্পনা</h1><div class="card"><div class="row"><div><b>পরীক্ষা: ' + U.fmtDate(plan.exam + 'T12:00:00', true) + '</b><div class="muted small">সম্পন্ন ' + bn(completed) + '/' + bn(total) + ' দিন</div></div><span class="spacer"></span><button class="btn ghost sm" id="rp">নতুন পরিকল্পনা</button></div><div class="progress" style="margin-top:10px"><i style="width:' + Math.round(completed / total * 100) + '%"></i></div></div>' +
      '<div id="days">' + plan.items.map(function (x) {
        var past = x.d < today;
        return '<div class="plan-day ' + (x.d === today ? 'today ' : '') + (doneMap[x.d] ? 'done' : '') + '" id="pd' + x.d + '"><div class="d">' + U.fmtDate(x.d * 86400000 - 6 * 3600000 + 43200000).replace(/ \d+$/, '').replace(/ [০-৯]{4}$/, '') + (x.d === today ? '<div class="chip" style="margin-top:4px">আজ</div>' : '') + '</div>' +
          '<div style="flex:1"><b>' + LBL[x.t] + '</b>' + (x.l.length ? '<ul>' + x.l.map(function (lid) { var f = Prep.findLesson(lid); return f ? '<li><a href="#/learn/' + lid + '">' + esc(f.l.title) + '</a> <span class="muted small">(' + esc(f.s.name) + ')</span></li>' : ''; }).join('') + '</ul>' :
            x.t === 'review' ? '<div class="small"><a href="#/revise">পুনরাবৃত্তি-কার্ড</a> · <a href="#/exam">মডেল টেস্ট</a></div>' : x.t === 'final' ? '<div class="small"><a href="#/exam">পূর্ণ মডেল টেস্ট</a> · <a href="#/revise">ভুল প্রশ্নের পুনরাবৃত্তি</a></div>' : '') + '</div>' +
          '<label class="small" style="white-space:nowrap"><input type="checkbox" data-d="' + x.d + '"' + (doneMap[x.d] ? ' checked' : '') + '> সম্পন্ন</label></div>';
      }).join('') + '</div>';
    app.querySelector('#rp').onclick = function () { if (confirm('বর্তমান পরিকল্পনা মুছে নতুন পরিকল্পনা তৈরি করবেন?')) { store.set('plan', null); renderPlan(app); } };
    app.querySelector('#days').addEventListener('change', function (e) {
      var c = e.target.closest('[data-d]'); if (!c) return;
      var p = store.get('plan', plan); p.done = p.done || {}; if (c.checked) p.done[c.getAttribute('data-d')] = 1; else delete p.done[c.getAttribute('data-d')]; store.set('plan', p);
      c.closest('.plan-day').classList.toggle('done', c.checked);
    });
    var t = app.querySelector('#pd' + today); if (t) setTimeout(function () { t.scrollIntoView({ block: 'center' }); }, 50);
  }

  /* ---------- সেটিংস ---------- */
  function renderSettings(app) {
    var font = localStorage.getItem('ck_font') || 'sans', size = parseInt(localStorage.getItem('ck_fsize') || '100', 10);
    var FONTS = [['sans', 'নোটো সান্স বাংলা', 'স্পষ্ট ও আধুনিক; পর্দায় পড়ার জন্য সবচেয়ে উপযোগী', "'Noto Sans Bengali'"], ['serif', 'নোটো সেরিফ বাংলা', 'ছাপা বইয়ের মতো; দীর্ঘ পাঠে আরামদায়ক', "'Noto Serif Bengali'"], ['tiro', 'তিরো বাংলা', 'ধ্রুপদি মুদ্রণরীতির অক্ষর', "'Tiro Bangla'"], ['hind', 'হিন্দ শিলিগুড়ি', 'হালকা ও সংক্ষিপ্ত', "'Hind Siliguri'"], ['anek', 'আনেক বাংলা', 'প্রশস্ত ও সমকালীন', "'Anek Bangla'"]];
    app.innerHTML = '<h1>পড়ার সুবিধা ও সেটিংস</h1>' +
      '<div class="card"><h3>বাংলা ফন্ট</h3><div class="font-opt" id="fo">' + FONTS.map(function (f) { return '<button data-f="' + f[0] + '" class="' + (font === f[0] ? 'on' : '') + '"><b>' + f[1] + '</b><small>' + f[2] + '</small></button>'; }).join('') + '</div>' +
      '<h3 style="margin-top:18px">অক্ষরের আকার</h3><div class="range-row"><span>অ</span><input type="range" id="fs" min="85" max="140" step="5" value="' + size + '"><span style="font-size:1.4em">অ</span><b id="fsv">' + bn(size) + '%</b></div>' +
      '<p class="lesson-body" style="margin-top:10px">নমুনা: আমার সোনার বাংলা, আমি তোমায় ভালোবাসি। যুক্তবর্ণ: ক্ষ, জ্ঞ, ঞ্চ, ন্ধ, ষ্ণ, হ্ম, ক্ত্র।</p></div>' +
      '<div class="card"><h3>অন্যান্য</h3><div class="row"><button class="btn ghost" id="th">' + icon('moon') + 'রাত্রি/দিবা রূপ বদলান</button><button class="btn ghost" id="nt">' + icon('bell') + 'নতুন বিজ্ঞপ্তির নোটিফিকেশন</button></div></div>' +
      '<div class="card"><h3>আপনার তথ্য</h3><p class="small muted">পড়ার অগ্রগতি, সংরক্ষিত বিজ্ঞপ্তি ও পরীক্ষার ফলাফল কেবল এই ডিভাইসে সংরক্ষিত থাকে। অন্য ফোন বা কম্পিউটারে নিতে চাইলে ব্যাকআপ ফাইল নামিয়ে সেখানে পুনরুদ্ধার করুন।</p>' +
      '<div class="row"><button class="btn ghost" id="ex">ব্যাকআপ নামান</button><label class="btn ghost">ব্যাকআপ থেকে পুনরুদ্ধার<input type="file" accept="application/json" id="im" hidden></label><button class="btn ghost" id="rs" style="color:var(--accent)">সব অগ্রগতি মুছুন</button></div></div>';
    app.querySelector('#fo').onclick = function (e) {
      var b = e.target.closest('[data-f]'); if (!b) return;
      localStorage.setItem('ck_font', b.getAttribute('data-f'));
      location.reload();
    };
    app.querySelector('#fs').oninput = function () { localStorage.setItem('ck_fsize', this.value); document.documentElement.style.fontSize = (this.value / 100 * 17) + 'px'; app.querySelector('#fsv').textContent = bn(this.value) + '%'; };
    app.querySelector('#th').onclick = function () { document.getElementById('themeBtn').click(); };
    app.querySelector('#nt').onclick = function () { Jobs.enableNotifications(); };
    app.querySelector('#ex').onclick = function () {
      var o = {}; for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k.indexOf('ck_') === 0 && k !== 'ck_jobs_cache') o[k] = localStorage.getItem(k); }
      var a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(o)], { type: 'application/json' })); a.download = 'chakri-khuji-backup-' + iso(new Date()) + '.json'; a.click();
    };
    app.querySelector('#im').onchange = function () {
      var f = this.files[0]; if (!f) return;
      f.text().then(function (t) { var o = JSON.parse(t); Object.keys(o).forEach(function (k) { if (k.indexOf('ck_') === 0) localStorage.setItem(k, o[k]); }); U.toast('তথ্য পুনরুদ্ধার হয়েছে'); setTimeout(function () { location.reload(); }, 600); }).catch(function () { U.toast('ফাইলটি পড়া যায়নি'); });
    };
    if (window.Support) Support.settingsExtra(app);
    app.querySelector('#rs').onclick = function () {
      if (!confirm('পড়ার অগ্রগতি, পুনরাবৃত্তি-কার্ড, পরীক্ষার ফলাফল ও সংরক্ষিত বিজ্ঞপ্তি — সব মুছে যাবে; এটি ফেরানো যাবে না। নিশ্চিত?')) return;
      Object.keys(localStorage).filter(function (k) { return k.indexOf('ck_') === 0 && ['ck_theme', 'ck_font', 'ck_fsize'].indexOf(k) === -1; }).forEach(function (k) { localStorage.removeItem(k); });
      U.toast('সব অগ্রগতি মুছে ফেলা হয়েছে');
    };
  }

  /* ---------- অনুসন্ধান ---------- */
  function tricksHits(v) {
    var h = window.Tricks ? Tricks.search(v) : [];
    if (!h.length) return '';
    return '<h3>মনে রাখার কৌশল (' + bn(h.length) + ')</h3><div class="card" style="padding:0">' + h.slice(0, 8).map(function (x) {
      var s = x.sid && Prep.subject(x.sid);
      return '<a class="search-hit" href="#/tricks' + (x.sid ? '/' + x.sid : '') + '"><b>' + esc(x.it.t) + '</b> <span class="muted small">· ' + (s ? esc(s.name) : 'সব বিষয়ে প্রযোজ্য') + '</span></a>';
    }).join('') + '</div>';
  }
  function renderSearch(app, params) {
    var q = (params && params.q) || '';
    app.innerHTML = '<h1>অনুসন্ধান</h1><div class="toolbar"><input class="input" id="sq" type="search" placeholder="যেমন: সমাস, পিথাগোরাস, অফিস সহায়ক, জাতিসংঘ" value="' + esc(q) + '" autofocus></div><div id="sr"></div>';
    var sr = app.querySelector('#sr'), t;
    function run(v) {
      if (GradeGuess.norm(v).length < 2) { sr.innerHTML = '<p class="muted">অন্তত দুটি অক্ষর লিখুন।</p>'; return; }
      var hits = Prep.searchLessons(v);
      var jobs = ((Jobs.state.data && Jobs.state.data.jobs) || []).filter(function (j) { return GradeGuess.norm([j.titleBn, j.titleEn, j.org.nameBn, j.org.short].join(' ')).indexOf(GradeGuess.norm(v)) !== -1; }).slice(0, 8);
      var re = new RegExp(v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
      sr.innerHTML = (jobs.length ? '<h3>নিয়োগ বিজ্ঞপ্তি (' + bn(jobs.length) + ')</h3><div class="card" style="padding:0">' + jobs.map(function (j) { return '<a class="search-hit" href="#/job/' + j.id + '"><b>' + esc(j.titleBn) + '</b> — ' + esc(j.org.nameBn) + '<div class="muted small">শেষ সময় ' + U.fmtDate(j.deadline) + '</div></a>'; }).join('') + '</div>' : '') +
        '<h3>পাঠ্যসূচি (' + bn(hits.length) + ')</h3>' + (hits.length ? '<div class="card" style="padding:0">' + hits.map(function (h) {
          return '<a class="search-hit" href="#/learn/' + h.l.id + '"><b>' + esc(h.l.title) + '</b> <span class="muted small">· ' + esc(h.s.name) + '</span><div class="small muted">' + esc(h.snip).replace(re, function (m) { return '<mark>' + m + '</mark>'; }) + '…</div>' +
            (h.q.length ? '<div class="small" style="margin-top:4px">প্রশ্ন: ' + h.q.map(function (x) { return esc(x.q.replace(/<[^>]+>/g, '')); }).join(' | ') + '</div>' : '') + '</a>';
        }).join('') + '</div>' : '<p class="muted">কোনো পাঠে এই শব্দ পাওয়া যায়নি; বানান পরিবর্তন করে দেখুন।</p>') +
        tricksHits(v) + '<div id="sbank"></div>';
      // প্রশ্নব্যাংকে খোঁজ (প্রথমবার প্রশ্নগুলো তৈরি হতে সামান্য সময় লাগে, তাই আলাদা ধাপে)
      setTimeout(function () {
        var box = sr.querySelector('#sbank'); if (!box || !window.Bank) return;
        var all = Bank.search(v), list = all.slice(0, 8);
        box.innerHTML = '<div class="section-title"><h3 style="margin:0">প্রশ্নব্যাংক (' + bn(all.length) + ')</h3>' + (all.length > list.length ? '<a href="#/bank?q=' + encodeURIComponent(v) + '">সব দেখুন</a>' : '') + '</div>' +
          (list.length ? '<div class="card">' + list.map(function (x, i) { return Bank.qCard(x, i + 1, true, true); }).join('') + '</div>' : '<p class="muted">প্রশ্নব্যাংকে এই শব্দ পাওয়া যায়নি।</p>');
        Bank.bindList(box, list);
      }, 20);
    }
    app.querySelector('#sq').addEventListener('input', function () { var v = this.value; clearTimeout(t); t = setTimeout(function () { run(v); }, 250); });
    if (q) run(q);
    Jobs.load().catch(function () {});
  }

  window.Tools = {
    renderUpdates: renderUpdates, renderServices: renderServices, renderGuide: renderGuide, renderPhoto: renderPhoto, renderAge: renderAge,
    renderPortals: renderPortals, renderPlan: renderPlan, renderSettings: renderSettings, renderSearch: renderSearch, loadUpdates: loadUpdates,
    noticeItem: noticeItem, smsBox: smsBox
  };
})();
