/* প্রশ্নব্যাংক ২: মানসিক দক্ষতা — ভাষাগত যুক্তি, সংখ্যাগত ক্ষমতা, যান্ত্রিক দক্ষতা, প্রতিবিম্ব, ঘনক-ছক্কা, চিত্র গণনা, সমস্যা সমাধান
   প্রতিটি উত্তর হিসাব করে নির্ণীত; ভুল বিকল্প আসে প্রচলিত ভুল থেকে */
QB.add('mental', function (T) {
  var b = T.bn;
  function range(a, z, s) { var o = []; for (var i = a; i <= z; i += (s || 1)) o.push(i); return o; }
  function lim(arr, n) { return T.shuffle(arr).slice(0, n); }
  function list(s) { return s.trim().split(/\s+/); }
  function nCr(n, r) { var x = 1; for (var i = 1; i <= r; i++) x = x * (n - r + i) / i; return Math.round(x); }
  function isInt(x) { return Number.isInteger(x); }

  /* ================= ভাষাগত যুক্তি ================= */
  var VT = 'ভাষাগত যুক্তি';

  /* --- অভিধানের ক্রম --- */
  var DICT = [
    'Appear Append Apple Apply Approach Approve April Apron Appoint Applaud',
    'Bank Banner Band Bangle Banish Banana Bandit Banquet Bandage Bankrupt',
    'Car Card Care Career Carpet Carry Cart Carve Cargo Carbon',
    'Cell Cement Center Century Ceremony Certain Cereal Ceiling Celebrate Census',
    'Dance Danger Dark Data Date Daughter Dawn Day Damage Dairy',
    'Form Formal Format Former Formula Fort Forum Forward Fortune Forty',
    'Main Maintain Major Make Male Manage Mango Manner Map March Margin Market',
    'Paper Page Pain Paint Pair Palace Pale Palm Pan Panel Panic Pant',
    'Press Pressure Prestige Pretend Pretty Prevent Preview Previous Price Pride Priest Prime',
    'Star Start State Station Statue Status Stay Steady Steal Steam Steel Stem',
    'Table Tablet Tackle Tactic Tail Tailor Take Tale Talent Talk Tall Tame',
    'Trace Track Trade Traffic Tragic Train Trait Transfer Trap Travel Tray Treat'
  ];
  function alpha(x, y) { x = x.toLowerCase(); y = y.toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; }
  DICT.forEach(function (g) {
    var words = list(g), seen = {}, made = 0;
    for (var tries = 0; tries < 120 && made < 15; tries++) {
      var set = T.shuffle(words).slice(0, 4), key = set.slice().sort().join();
      if (seen[key]) continue; seen[key] = 1; made++;
      var sorted = set.slice().sort(alpha), expl = 'অভিধানের ক্রম: ' + sorted.join(' → ') + '। বাঁ থেকে প্রথম যে অক্ষরে শব্দগুলো আলাদা, সেটি তুলনা করুন।';
      var kind = made % 3;
      if (kind === 0) T.q(set.join(', ') + ' — শব্দগুলো অভিধানের ক্রমে সাজালে সবার আগে কোনটি আসবে?', sorted[0], sorted.slice(1), VT, expl);
      else if (kind === 1) T.q(set.join(', ') + ' — শব্দগুলো অভিধানের ক্রমে সাজালে সবার শেষে কোনটি আসবে?', sorted[3], sorted.slice(0, 3), VT, expl);
      else {
        var idx = sorted.map(function (w) { return set.indexOf(w) + 1; });
        var fmt = function (a) { return a.map(b).join(', '); };
        var sw = function (i, j) { var a = idx.slice(), t = a[i]; a[i] = a[j]; a[j] = t; return fmt(a); };
        T.q(set.map(function (w, i) { return b(i + 1) + '. ' + w; }).join('  ') + ' — অভিধানের ক্রমে সঠিক বিন্যাস কোনটি?', fmt(idx), [sw(0, 1), sw(2, 3), sw(1, 2)], VT, expl);
      }
    }
  });

  /* --- প্রদত্ত শব্দের বর্ণ দিয়ে শব্দ গঠন --- */
  var BASES = list('DEPARTMENT EDUCATION GOVERNMENT INFORMATION ESTABLISHMENT MANAGEMENT PARLIAMENT CONSTITUTION ADMINISTRATION TEMPERATURE INTERNATIONAL COMMUNICATION INDEPENDENCE CHARACTERISTIC');
  var POOL = list('ACT AIM AIR ANT ARM ART ATE BAT BED BET CAN CAP CAR CAT COT CUT DEN DIE DIM DOT EAR EAT END GAP GEM GET HAT HEN HIT ICE INK MAN MAP MAT MEN MET NET NOT NUT OAT ONE ORE OUR PAN PAT PEN PET PIN POT RAN RAT RED RUN SAT SEA SET SIT SUN TAN TAP TEA TEN TIE TIN TOE TON TOP ' +
    'AUNT BEAT CARE CART CITE COAT CODE COIN CORE CURE DATE DEAN DIET DONE EDIT GATE GOAT GONE HEAT IDEA IRON LATE LINE MAIN MATE MEAT MENU MINT MODE MOVE NAME NEAT NEST NINE NOTE ONCE OPEN PAIN PART PEAR PINE PINT PORT RACE RAIN RATE READ RENT REST RICE RIDE RIOT ROAD SAID SEAT SENT SITE SOIL STAR TAME TEAM TEND TENT TIDE TIME TONE TOUR TRIM TUNE UNIT VOTE ' +
    'ACTOR ADMIT AUDIT CHAIN CHART CHEAT CREAM CRIME DANCE DEMON DOUBT EATEN ENTER GIANT GRANT GREAT HEART LEMON MEANT METER MINOR MOTOR NIGHT OCEAN OPERA PAINT PIANO PILOT PRINT RADIO RATIO REACT ROUTE SAINT SCORE STAIR STONE TENOR TIMER TOAST TRAIN TREAT TREND UNITE VOTER ' +
    'ACTION AMOUNT ANIMAL CENTRE CREDIT DECENT DETAIN DOMAIN ENTIRE INMATE INTENT MENTAL MENTOR MOMENT NATION NOTION ORIENT PARENT PATENT REASON RECENT RETAIN STATION TENANT TONIGHT');
  function cnt(w) { var c = {}; w.split('').forEach(function (ch) { c[ch] = (c[ch] || 0) + 1; }); return c; }
  function lack(base, w) { var cb = cnt(base), cw = cnt(w); return Object.keys(cw).filter(function (ch) { return cw[ch] > (cb[ch] || 0); }); }
  BASES.forEach(function (base) {
    var can = POOL.filter(function (w) { return w !== base && !lack(base, w).length; });
    var near = POOL.filter(function (w) { return lack(base, w).length === 1 && w.length >= 4; });
    if (can.length < 3) return;
    var ex = function (w) {
      var ch = lack(base, w)[0], have = cnt(base)[ch] || 0;
      return have ? '“' + base + '”-এ “' + ch + '” আছে মাত্র ' + b(have) + 'টি, কিন্তু ' + w + '-এ লাগে ' + b(cnt(w)[ch]) + 'টি।' : '“' + base + '”-এ “' + ch + '” বর্ণটি নেই।';
    };
    var q1 = '“' + base + '” শব্দের বর্ণগুলো দিয়ে (প্রতিটি বর্ণ যতবার আছে ততবারই ব্যবহার করে) নিচের কোন শব্দটি গঠন করা যায় না?';
    lim(near, 8).forEach(function (w) { T.q(q1, w, lim(can, 3), VT, ex(w)); });
    if (near.length >= 3) {
      var q2 = '“' + base + '” শব্দের বর্ণগুলো দিয়ে (প্রতিটি বর্ণ যতবার আছে ততবারই ব্যবহার করে) নিচের কোন শব্দটি গঠন করা যায়?';
      lim(can.filter(function (w) { return w.length >= 4; }), 6).forEach(function (w) {
        var bad = lim(near, 3);
        T.q(q2, w, bad, VT, w + '-এর সব বর্ণ “' + base + '”-এ আছে। বাকিগুলোর ক্ষেত্রে: ' + bad.map(ex).join(' '));
      });
    }
  });

  /* --- সিলোজিজম (দুই বিবৃতি থেকে নিশ্চিত সিদ্ধান্ত) --- */
  var NO = 'কোনো নিশ্চিত সিদ্ধান্ত টানা যায় না';
  var SYL = [
    ['সব {A} {B}', 'সব {B} {C}', 'সব {A} {C}', ['সব {C} {A}', 'কোনো {A} {C} নয়', 'সব {B} {A}'], 'সব + সব = সব।'],
    ['সব {A} {B}', 'কোনো {B} {C} নয়', 'কোনো {A} {C} নয়', ['সব {A} {C}', 'কিছু {A} {C}', 'সব {C} {B}'], 'সব + কোনো নয় = কোনো নয়।'],
    ['কিছু {A} {B}', 'সব {B} {C}', 'কিছু {A} {C}', ['সব {A} {C}', 'কোনো {A} {C} নয়', 'সব {C} {A}'], 'কিছু + সব = কিছু।'],
    ['সব {A} {B}', 'কিছু {B} {C}', NO, ['কিছু {A} {C}', 'সব {A} {C}', 'কোনো {A} {C} নয়'], 'মাঝের পদ “{B}” কোনো বিবৃতিতেই পুরোটা ধরা হয়নি, তাই নিশ্চিত সিদ্ধান্ত নেই।'],
    ['কিছু {A} {B}', 'কিছু {B} {C}', NO, ['কিছু {A} {C}', 'সব {A} {C}', 'কোনো {A} {C} নয়'], 'কিছু + কিছু = নিশ্চিত সিদ্ধান্ত নেই।'],
    ['কোনো {A} {B} নয়', 'সব {B} {C}', 'কিছু {C} {A} নয়', ['কোনো {A} {C} নয়', 'সব {C} {A}', 'সব {A} {C}'], 'সব {B} {C} এবং কোনো {B} {A} নয় — তাই যে {C} আসলে {B}, সেগুলো {A} নয়।'],
    ['কিছু {A} {B}', 'কোনো {B} {C} নয়', 'কিছু {A} {C} নয়', ['কোনো {A} {C} নয়', 'সব {A} {C}', 'কিছু {C} {B}'], 'যে {A} {B}, সেগুলো {C} নয়।'],
    ['সব {A} {B}', 'সব {A} {C}', 'কিছু {B} {C}', ['সব {B} {C}', 'কোনো {B} {C} নয়', 'সব {C} {B}'], 'প্রতিটি {A} একই সঙ্গে {B} ও {C}; তাই অন্তত কিছু {B} {C}।'],
    ['কোনো {A} {B} নয়', 'কোনো {B} {C} নয়', NO, ['কোনো {A} {C} নয়', 'সব {A} {C}', 'কিছু {A} {C}'], 'দুটি নেতিবাচক বিবৃতি থেকে কোনো নিশ্চিত সিদ্ধান্ত আসে না।']
  ];
  var NOUNS = [['কলম', 'বই', 'খাতা'], ['গাছ', 'পাখি', 'নদী'], ['ছাত্র', 'শিক্ষক', 'লেখক'], ['বিড়াল', 'কুকুর', 'ইঁদুর'], ['চেয়ার', 'টেবিল', 'দরজা'], ['ফুল', 'ফল', 'পাতা'],
    ['গাড়ি', 'নৌকা', 'বিমান'], ['ডাক্তার', 'প্রকৌশলী', 'শিল্পী'], ['আম', 'কাঁঠাল', 'লিচু'], ['মেঘ', 'পাহাড়', 'সাগর'], ['শহর', 'গ্রাম', 'বাজার'], ['নক্ষত্র', 'গ্রহ', 'চাঁদ'],
    ['সোনা', 'রুপা', 'লোহা'], ['খেলোয়াড়', 'গায়ক', 'নর্তক'], ['ঘড়ি', 'মোবাইল', 'রেডিও'], ['বাঘ', 'হরিণ', 'হাতি']];
  function fill(s, A, B, C) { return s.replace(/\{A\}/g, A).replace(/\{B\}/g, B).replace(/\{C\}/g, C); }
  NOUNS.forEach(function (n) {
    [[n[0], n[1], n[2]], [n[1], n[2], n[0]]].forEach(function (v) {
      SYL.forEach(function (f) {
        var F = function (s) { return fill(s, v[0], v[1], v[2]); };
        T.q('বিবৃতি দুটি সত্য ধরে নিন: ' + F(f[0]) + '। ' + F(f[1]) + '। — নিচের কোনটি নিশ্চিত সিদ্ধান্ত?', F(f[2]), f[3].map(F), VT, F(f[4]) + ' বাস্তবে কী সত্য তা নয়, শুধু বিবৃতি থেকে যা অবশ্যই আসে সেটিই সিদ্ধান্ত।');
      });
    });
  });

  /* --- শব্দ-সাদৃশ্য: একই সম্পর্কের জোড়া; ভুল বিকল্প আসে একই ছকের অন্য জোড়া থেকে --- */
  var ANA = [
    ['কর্মী ও তার যন্ত্র', 'কৃষক=লাঙল|ছুতার=করাত|লেখক=কলম|চিত্রশিল্পী=তুলি|জেলে=জাল|ডাক্তার=স্টেথোস্কোপ|মাঝি=বৈঠা|কুমার=চাক|দর্জি=সেলাই মেশিন'],
    ['প্রাণী ও তার বাসস্থান', 'মৌমাছি=মৌচাক|ঘোড়া=আস্তাবল|গরু=গোয়াল|সিংহ=গুহা|পাখি=বাসা|ইঁদুর=গর্ত|মানুষ=ঘর'],
    ['যন্ত্র ও যা মাপে', 'থার্মোমিটার=তাপমাত্রা|ব্যারোমিটার=বায়ুচাপ|হাইগ্রোমিটার=আর্দ্রতা|সিসমোগ্রাফ=ভূমিকম্প|অ্যামিটার=বিদ্যুৎপ্রবাহ|ভোল্টমিটার=বিভব পার্থক্য|স্পিডোমিটার=গতি|ল্যাক্টোমিটার=দুধের বিশুদ্ধতা|ওডোমিটার=অতিক্রান্ত দূরত্ব'],
    ['সৃষ্টি ও স্রষ্টা', 'উপন্যাস=ঔপন্যাসিক|কবিতা=কবি|চিত্রকর্ম=চিত্রশিল্পী|মূর্তি=ভাস্কর|ভবনের নকশা=স্থপতি|চলচ্চিত্র=পরিচালক|সংবাদ=সাংবাদিক'],
    ['কাঁচামাল ও তৈরি পণ্য', 'সুতা=কাপড়|কাঠ=আসবাব|দুধ=দই|আখ=চিনি|ধান=চাল|মাটি=ইট|বালি=কাচ|লোহা=ইস্পাত|চামড়া=জুতা'],
    ['রাশি ও তার SI একক', 'দৈর্ঘ্য=মিটার|ভর=কিলোগ্রাম|সময়=সেকেন্ড|তাপমাত্রা=কেলভিন|বিদ্যুৎপ্রবাহ=অ্যাম্পিয়ার|বল=নিউটন|কাজ=জুল|ক্ষমতা=ওয়াট|চাপ=প্যাসকেল'],
    ['বিপরীত শব্দ', 'দিন=রাত|আলো=অন্ধকার|ধনী=গরিব|জয়=পরাজয়|সুখ=দুঃখ|উত্থান=পতন|আয়=ব্যয়|সত্য=মিথ্যা|আধুনিক=প্রাচীন'],
    ['অঙ্গ ও তার কাজ', 'চোখ=দেখা|কান=শোনা|নাক=ঘ্রাণ নেওয়া|জিহ্বা=স্বাদ নেওয়া|ফুসফুস=শ্বাসকার্য|হৃৎপিণ্ড=রক্ত পাম্প করা|বৃক্ক=রক্ত ছেঁকে মূত্র তৈরি']
  ];
  ANA.forEach(function (c) {
    var rows = c[1].split('|').map(function (r) { return r.split('='); }), ys = rows.map(function (r) { return r[1]; }), pairs = [];
    rows.forEach(function (p) { rows.forEach(function (q) { if (p !== q) pairs.push([p, q]); }); });
    lim(pairs, 22).forEach(function (pq) {
      var p = pq[0], q = pq[1];
      T.q(p[0] + ' : ' + p[1] + ' :: ' + q[0] + ' : ?', q[1], lim(ys.filter(function (y) { return y !== q[1] && y !== p[1]; }), 3), VT, 'সম্পর্ক: ' + c[0] + ' — ' + q[0] + ' → ' + q[1] + '।');
    });
  });

  /* --- বেমানান শব্দ --- */
  var GRP = {
    'ফল': list('আম কাঁঠাল লিচু পেয়ারা কলা আনারস জাম তরমুজ'),
    'সবজি': list('আলু বেগুন লাউ পটল ঢেঁড়স শিম করলা মুলা'),
    'স্তন্যপায়ী প্রাণী': list('গরু ছাগল বাঘ হাতি বিড়াল ঘোড়া ভেড়া হরিণ'),
    'পাখি': list('কাক শালিক দোয়েল চড়ুই কবুতর ময়না টিয়া বক'),
    'মাছ': list('রুই কাতলা ইলিশ পাঙাশ বোয়াল শোল মৃগেল চিতল'),
    'ধাতু': list('লোহা তামা সোনা রুপা অ্যালুমিনিয়াম দস্তা'),
    'অধাতু': list('কার্বন সালফার অক্সিজেন ফসফরাস নাইট্রোজেন ক্লোরিন'),
    'বাংলা মাস': list('বৈশাখ জ্যৈষ্ঠ আষাঢ় শ্রাবণ ভাদ্র আশ্বিন কার্তিক অগ্রহায়ণ পৌষ মাঘ ফাল্গুন চৈত্র'),
    'ঋতু': list('গ্রীষ্ম বর্ষা শরৎ হেমন্ত শীত বসন্ত'),
    'দৈর্ঘ্যের একক': list('মিটার ফুট ইঞ্চি গজ মাইল কিলোমিটার সেন্টিমিটার'),
    'ভরের একক': list('কিলোগ্রাম গ্রাম টন মিলিগ্রাম কুইন্টাল'),
    'দ্বিমাত্রিক আকৃতি': list('ত্রিভুজ বর্গ আয়ত বৃত্ত রম্বস ট্রাপিজিয়াম'),
    'ত্রিমাত্রিক বস্তু': list('ঘনক গোলক কোণক বেলন পিরামিড প্রিজম'),
    'বাদ্যযন্ত্র': list('তবলা সেতার বাঁশি একতারা হারমোনিয়াম ঢোল বেহালা'),
    'খেলা': list('ফুটবল ক্রিকেট হকি কাবাডি দাবা ব্যাডমিন্টন')
  };
  [['ফল', 'সবজি'], ['সবজি', 'ফল'], ['স্তন্যপায়ী প্রাণী', 'পাখি'], ['পাখি', 'স্তন্যপায়ী প্রাণী'], ['মাছ', 'পাখি'], ['ধাতু', 'অধাতু'], ['অধাতু', 'ধাতু'], ['বাংলা মাস', 'ঋতু'], ['ঋতু', 'বাংলা মাস'],
    ['দৈর্ঘ্যের একক', 'ভরের একক'], ['ভরের একক', 'দৈর্ঘ্যের একক'], ['দ্বিমাত্রিক আকৃতি', 'ত্রিমাত্রিক বস্তু'], ['ত্রিমাত্রিক বস্তু', 'দ্বিমাত্রিক আকৃতি'], ['বাদ্যযন্ত্র', 'খেলা']].forEach(function (pr) {
    var main = GRP[pr[0]], odd = GRP[pr[1]];
    for (var i = 0; i < 12; i++) {
      var three = T.shuffle(main).slice(0, 3), o = T.pick(odd);
      T.q('বেমানান শব্দটি কোনটি? ' + T.shuffle(three.concat(o)).join(', '), o, three, VT, 'বাকি তিনটি ' + pr[0] + ', কিন্তু ' + o + ' ' + pr[1] + '।');
    }
  });

  /* ================= সংখ্যাগত ক্ষমতা ================= */
  var NT = 'সংখ্যাগত ক্ষমতা';

  /* --- চিহ্ন বদলের অঙ্ক --- */
  var OPS = ['+', '−', '×', '÷'];
  function evalB(n, o) {
    var vals = [n[0]], ad = [];
    for (var i = 0; i < o.length; i++) {
      var x = n[i + 1];
      if (o[i] === '×') vals[vals.length - 1] *= x;
      else if (o[i] === '÷') { if (vals[vals.length - 1] % x) return null; vals[vals.length - 1] /= x; }
      else { ad.push(o[i]); vals.push(x); }
    }
    var r = vals[0];
    for (var j = 0; j < ad.length; j++) r = ad[j] === '+' ? r + vals[j + 1] : r - vals[j + 1];
    return r;
  }
  function evalL(n, o) {
    var r = n[0];
    for (var i = 0; i < o.length; i++) { var x = n[i + 1]; r = o[i] === '+' ? r + x : o[i] === '−' ? r - x : o[i] === '×' ? r * x : (r % x ? NaN : r / x); }
    return r;
  }
  function perms(a) { if (a.length < 2) return [a]; var o = []; a.forEach(function (x, i) { perms(a.slice(0, i).concat(a.slice(i + 1))).forEach(function (p) { o.push([x].concat(p)); }); }); return o; }
  function show(n, o) { var s = b(n[0]); o.forEach(function (op, i) { s += ' ' + op + ' ' + b(n[i + 1]); }); return s; }
  perms(OPS).filter(function (p) { return p.every(function (x, i) { return x !== OPS[i]; }); }).forEach(function (p) {
    var rule = OPS.map(function (s, i) { return s + ' মানে ' + p[i]; }), ruleTxt = rule.slice(0, 3).join(', ') + ' এবং ' + rule[3];
    for (var made = 0, tries = 0; made < 12 && tries < 4000; tries++) {
      var real = T.shuffle(OPS), n = [T.int(2, 30), T.int(2, 12), T.int(2, 12), T.int(2, 12), T.int(2, 12)];
      var v = evalB(n, real);
      if (v === null || v < 1 || v > 300) continue;
      var disp = real.map(function (r) { return OPS[p.indexOf(r)]; });
      var lit = evalB(n, disp), lr = evalL(n, real), extra = [];
      if (lit !== null && isInt(lit) && lit >= 0) extra.push(lit);
      if (isInt(lr) && lr >= 0) extra.push(lr);
      T.num('যদি ' + ruleTxt + ' হয়, তবে ' + show(n, disp) + ' = ?', v, NT, 'চিহ্ন বদলে লিখলে: ' + show(n, real) + '; ভাগ ও গুণ আগে, তারপর যোগ-বিয়োগ করে = ' + b(v) + '।', '', extra);
      made++;
    }
  });

  /* --- n!-এর শেষে শূন্য --- */
  function zeros(n) { var c = 0; for (var p = 5; p <= n; p *= 5) c += Math.floor(n / p); return c; }
  lim(range(10, 400), 45).concat([500, 625, 750, 1000]).forEach(function (n) {
    var parts = []; for (var p = 5; p <= n; p *= 5) parts.push(b(Math.floor(n / p)));
    T.num(b(n) + '! (অর্থাৎ ১ × ২ × ৩ × … × ' + b(n) + ') গুণফলের শেষে কয়টি শূন্য আছে?', zeros(n), NT, 'শুধু ৫-এর গুণনীয়ক গুনুন: ' + parts.join(' + ') + ' = ' + b(zeros(n)) + '।', 'টি', [Math.floor(n / 5), Math.floor(n / 10), zeros(n) + 1]);
  });

  /* --- অঙ্ক গণনা --- */
  function digitsUpTo(N) { var d = 0; for (var i = 1; i <= N; i++) d += String(i).length; return d; }
  function digitExplain(N) { var s = '১–৯: ৯টি; ১০–' + b(Math.min(N, 99)) + ': ' + b(2 * (Math.min(N, 99) - 9)) + 'টি'; if (N >= 100) s += '; ১০০–' + b(N) + ': ' + b(3 * (N - 99)) + 'টি'; return s; }
  lim(range(20, 999), 40).forEach(function (N) {
    T.num('১ থেকে ' + b(N) + ' পর্যন্ত সব সংখ্যা লিখতে মোট কতটি অঙ্ক লাগে?', digitsUpTo(N), NT, digitExplain(N) + ' → মোট ' + b(digitsUpTo(N)) + 'টি।', 'টি', [N * String(N).length, digitsUpTo(N) - 9]);
  });
  var PLACE = ['এককের', 'দশকের', 'শতকের', 'হাজারের'];
  [50, 100, 150, 200, 300, 500, 1000].forEach(function (N) {
    lim(range(0, 9), 6).forEach(function (k) {
      var per = [0, 0, 0, 0], tot = 0;
      for (var i = 1; i <= N; i++) { var s = String(i); for (var j = 0; j < s.length; j++) if (s[s.length - 1 - j] === String(k)) { per[j]++; tot++; } }
      var ex = per.map(function (c, j) { return c ? PLACE[j] + ' ঘরে ' + b(c) + ' বার' : ''; }).filter(Boolean).join(', ');
      T.num('১ থেকে ' + b(N) + ' পর্যন্ত সব সংখ্যা লিখতে ' + b(k) + ' অঙ্কটি মোট কতবার লিখতে হয়?', tot, NT, ex + ' → মোট ' + b(tot) + ' বার।', ' বার', [N / 10, tot - 1, tot + 1]);
    });
  });

  /* --- নির্দিষ্ট অঙ্কের বৃহত্তম ও ক্ষুদ্রতম বিভাজ্য সংখ্যা --- */
  [2, 3, 4, 5].forEach(function (k) {
    var mx = Math.pow(10, k) - 1, mn = Math.pow(10, k - 1);
    [7, 9, 11, 12, 13, 15, 17, 19, 23, 29, 37].forEach(function (d) {
      var L = mx - mx % d, rm = mn % d, S = rm ? mn + d - rm : mn;
      T.num(b(k) + ' অঙ্কের বৃহত্তম কোন সংখ্যা ' + b(d) + ' দ্বারা বিভাজ্য?', L, NT, b(mx) + ' ÷ ' + b(d) + '-এর ভাগশেষ ' + b(mx % d) + ' → ' + b(mx) + ' − ' + b(mx % d) + ' = ' + b(L) + '।', '', [L - d, mx, L + d, L - 1]);
      T.num(b(k) + ' অঙ্কের ক্ষুদ্রতম কোন সংখ্যা ' + b(d) + ' দ্বারা বিভাজ্য?', S, NT, b(mn) + ' ÷ ' + b(d) + '-এর ভাগশেষ ' + b(rm) + (rm ? ' → ' + b(mn) + ' + (' + b(d) + ' − ' + b(rm) + ') = ' + b(S) : ' → সংখ্যাটি নিজেই বিভাজ্য') + '।', '', [S + d, mn, S - d, S + 1]);
    });
  });

  /* --- অঙ্ক উল্টানোর ধাঁধা --- */
  var REV = [];
  range(1, 9).forEach(function (a) { range(1, 9).forEach(function (c) { if (a !== c) REV.push([a, c]); }); });
  lim(REV, 40).forEach(function (p) {
    var a = p[0], c = p[1], n = 10 * a + c, r = 10 * c + a, diff = Math.abs(r - n);
    T.num('দুই অঙ্কের একটি সংখ্যার অঙ্ক দুটির যোগফল ' + b(a + c) + '। অঙ্ক দুটি স্থান বদল করলে সংখ্যাটি ' + b(diff) + (r > n ? ' বেড়ে' : ' কমে') + ' যায়। সংখ্যাটি কত?', n, NT,
      'অঙ্ক দুটির অন্তর = ' + b(diff) + ' ÷ ৯ = ' + b(Math.abs(a - c)) + '; যোগফল ' + b(a + c) + ' → অঙ্ক ' + b(a) + ' ও ' + b(c) + '; ' + (r > n ? 'বাড়ে বলে দশকের অঙ্ক ছোট' : 'কমে বলে দশকের অঙ্ক বড়') + ' → ' + b(n) + '।', '', [r]);
  });

  /* --- ভাগশেষের যুক্তি --- */
  var RM = [];
  range(5, 13).forEach(function (d) { range(1, d - 1).forEach(function (r) { range(2, 5).forEach(function (k) { RM.push([d, r, k]); }); }); });
  lim(RM, 30).forEach(function (x) {
    var d = x[0], r = x[1], k = x[2], a = (k * r) % d;
    T.num('একটি সংখ্যাকে ' + b(d) + ' দিয়ে ভাগ করলে ভাগশেষ ' + b(r) + ' থাকে। সংখ্যাটির ' + b(k) + ' গুণকে ' + b(d) + ' দিয়ে ভাগ করলে ভাগশেষ কত হবে?', a, NT, b(k) + ' × ' + b(r) + ' = ' + b(k * r) + '; একে ' + b(d) + ' দিয়ে ভাগ করলে ভাগশেষ ' + b(a) + '।', '', [k * r, r, (a + 1) % d]);
  });
  lim(RM.filter(function (x) { return x[2] === 2; }), 15).forEach(function (x) {
    var d = x[0], r = x[1], a = (r * r) % d;
    T.num('একটি সংখ্যাকে ' + b(d) + ' দিয়ে ভাগ করলে ভাগশেষ ' + b(r) + ' থাকে। সংখ্যাটির বর্গকে ' + b(d) + ' দিয়ে ভাগ করলে ভাগশেষ কত হবে?', a, NT, b(r) + '² = ' + b(r * r) + '; একে ' + b(d) + ' দিয়ে ভাগ করলে ভাগশেষ ' + b(a) + '।', '', [r * r, r, 2 * r % d]);
  });
  var DD = [];
  range(4, 13).forEach(function (d) { range(2, 8).forEach(function (m) { if (d * m <= 120) range(d, d * m - 1).forEach(function (r) { DD.push([d * m, r, d]); }); }); });
  lim(DD, 30).forEach(function (x) {
    var D = x[0], r = x[1], d = x[2], a = r % d;
    T.num('একটি সংখ্যাকে ' + b(D) + ' দিয়ে ভাগ করলে ভাগশেষ ' + b(r) + ' থাকে। একই সংখ্যাকে ' + b(d) + ' দিয়ে ভাগ করলে ভাগশেষ কত হবে?', a, NT, b(D) + ' সংখ্যাটি ' + b(d) + ' দ্বারা বিভাজ্য, তাই শুধু ভাগশেষ ' + b(r) + '-কে ' + b(d) + ' দিয়ে ভাগ করলেই হয়: ভাগশেষ ' + b(a) + '।', '', [r, d - a, a + 1]);
  });

  /* --- চিহ্নের ধাঁধা: তিন উদাহরণ থেকে নিয়ম খোঁজা --- */
  var PAT = [
    ['(a − b) ও (a + b) পাশাপাশি লেখা', function (a, c) { return String(a - c) + String(a + c); }],
    ['(a × b) ও (a + b) পাশাপাশি লেখা', function (a, c) { return String(a * c) + String(a + c); }],
    ['a × b + a', function (a, c) { return String(a * c + a); }],
    ['a² − b²', function (a, c) { return String(a * a - c * c); }],
    ['a² + b²', function (a, c) { return String(a * a + c * c); }],
    ['(a + b) ও (a − b) পাশাপাশি লেখা', function (a, c) { return String(a + c) + String(a - c); }],
    ['a × b − b', function (a, c) { return String(a * c - c); }]
  ];
  var AB2 = []; range(2, 9).forEach(function (a) { range(1, a - 1).forEach(function (c) { AB2.push([a, c]); }); });
  PAT.forEach(function (pt, pi) {
    for (var i = 0; i < 9; i++) {
      var four = T.shuffle(AB2).slice(0, 4), ex = four.slice(0, 3), qq = four[3], ans = pt[1](qq[0], qq[1]);
      var w = PAT.filter(function (o, oi) { return oi !== pi && !ex.every(function (e) { return o[1](e[0], e[1]) === pt[1](e[0], e[1]); }); }).map(function (o) { return b(o[1](qq[0], qq[1])); });
      w.push(b(String(Number(ans) + 1)));
      T.q('যদি ' + ex.map(function (e) { return b(e[0]) + ' + ' + b(e[1]) + ' = ' + b(pt[1](e[0], e[1])); }).join(', ') + ' হয়, তবে ' + b(qq[0]) + ' + ' + b(qq[1]) + ' = ?', b(ans), T.shuffle(w), NT, 'এখানে a + b মানে ' + pt[0] + '।');
    }
  });

  /* ================= যান্ত্রিক দক্ষতা ================= */
  var MT = 'যান্ত্রিক দক্ষতা';
  var CW = 'ঘড়ির কাঁটার দিকে', ACW = 'ঘড়ির কাঁটার বিপরীত দিকে';

  /* --- গিয়ারের দাঁত ও ঘূর্ণন --- */
  var GR = [];
  range(10, 80, 5).forEach(function (t1) { range(10, 80, 5).forEach(function (t2) { if (t1 !== t2) range(6, 60, 6).forEach(function (n1) { if ((n1 * t1) % t2 === 0) GR.push([t1, t2, n1, n1 * t1 / t2]); }); }); });
  lim(GR, 35).forEach(function (g) {
    T.num(b(g[0]) + ' দাঁতের একটি গিয়ার ' + b(g[1]) + ' দাঁতের একটি গিয়ারের সঙ্গে যুক্ত। প্রথমটি ' + b(g[2]) + ' বার ঘুরলে দ্বিতীয়টি কতবার ঘুরবে?', g[3], MT,
      'দাঁত × ঘূর্ণন সমান: ' + b(g[0]) + ' × ' + b(g[2]) + ' = ' + b(g[1]) + ' × ? → ' + b(g[3]) + ' বার।', ' বার', isInt(g[2] * g[1] / g[0]) ? [g[2] * g[1] / g[0], g[2]] : [g[2]]);
  });
  lim(GR, 25).forEach(function (g) {
    T.num('একটি গিয়ারে ' + b(g[0]) + 'টি দাঁত এবং এটি মিনিটে ' + b(g[2]) + ' বার ঘোরে। এর সঙ্গে যুক্ত দ্বিতীয় গিয়ারটি মিনিটে ' + b(g[3]) + ' বার ঘুরলে তার দাঁত কয়টি?', g[1], MT,
      b(g[0]) + ' × ' + b(g[2]) + ' = ? × ' + b(g[3]) + ' → ' + b(g[1]) + 'টি দাঁত।', 'টি', isInt(g[3] * g[0] / g[2]) ? [g[3] * g[0] / g[2]] : []);
  });

  /* --- গিয়ারের দিক --- */
  var GD = []; range(3, 12).forEach(function (n) { range(2, n).forEach(function (k) { GD.push([n, k]); }); });
  lim(GD, 40).forEach(function (x) {
    var first = T.r() < 0.5 ? CW : ACW, other = first === CW ? ACW : CW, ans = x[1] % 2 ? first : other;
    T.q('একটি সারিতে পরপর যুক্ত ' + b(x[0]) + 'টি গিয়ারের প্রথমটি ' + first + ' ঘুরছে। ' + b(x[1]) + ' নম্বর গিয়ারটি কোন দিকে ঘুরবে?', ans, [ans === CW ? ACW : CW, 'ঘুরবে না', 'বলা সম্ভব নয়'], MT,
      'যুক্ত গিয়ার পরস্পর বিপরীত দিকে ঘোরে; বিজোড় নম্বর গিয়ার প্রথমটির দিকে, জোড় নম্বর বিপরীত দিকে। ' + b(x[1]) + ' ' + (x[1] % 2 ? 'বিজোড়' : 'জোড়') + '।');
  });
  var LOOPOK = 'স্বাভাবিকভাবে ঘুরবে; পাশাপাশি দুটি গিয়ার বিপরীত দিকে', JAM = 'আটকে যাবে, কোনোটিই ঘুরবে না';
  range(3, 12).forEach(function (n) {
    var ans = n % 2 ? JAM : LOOPOK;
    T.q(b(n) + 'টি গিয়ার বৃত্তাকারে এমনভাবে সাজানো যে প্রতিটি দুই পাশের দুটির সঙ্গে যুক্ত (শেষটি প্রথমটির সঙ্গেও)। একটিকে ঘোরাতে চাইলে কী ঘটবে?', ans, [n % 2 ? LOOPOK : JAM, 'সবগুলো একই দিকে ঘুরবে', 'শুধু প্রথম গিয়ারটি ঘুরবে'], MT,
      'পাশাপাশি গিয়ার বিপরীত দিকে ঘোরে। বৃত্তে গিয়ার ' + (n % 2 ? 'বিজোড় সংখ্যক হলে শেষটি ও প্রথমটি একই দিকে ঘুরতে চায়, অথচ তারা যুক্ত — তাই আটকে যায়।' : 'জোড় সংখ্যক হলে দিকের কোনো বিরোধ হয় না।'));
  });

  /* --- বেল্ট ও পুলি --- */
  var BP = [];
  range(10, 60, 5).forEach(function (d1) { range(10, 60, 5).forEach(function (d2) { if (d1 !== d2) range(60, 600, 30).forEach(function (n1) { if ((n1 * d1) % d2 === 0) BP.push([d1, d2, n1, n1 * d1 / d2]); }); }); });
  lim(BP, 35).forEach(function (p) {
    T.num('বেল্ট দিয়ে যুক্ত দুটি পুলির ব্যাস ' + b(p[0]) + ' সেমি ও ' + b(p[1]) + ' সেমি। প্রথম পুলিটি মিনিটে ' + b(p[2]) + ' বার ঘুরলে দ্বিতীয়টি মিনিটে কতবার ঘুরবে? (বেল্ট পিছলায় না)', p[3], MT,
      'ঘূর্ণন × ব্যাস সমান: ' + b(p[2]) + ' × ' + b(p[0]) + ' = ? × ' + b(p[1]) + ' → ' + b(p[3]) + ' বার।', ' বার', isInt(p[2] * p[1] / p[0]) ? [p[2] * p[1] / p[0], p[2]] : [p[2]]);
  });
  T.q('খোলা (সোজা) বেল্ট দিয়ে যুক্ত দুটি পুলির একটি ঘড়ির কাঁটার দিকে ঘুরলে অন্যটি কোন দিকে ঘুরবে?', CW, [ACW, 'ঘুরবে না', 'পর্যায়ক্রমে দুই দিকে'], MT, 'খোলা বেল্টে দুই পুলি একই দিকে ঘোরে।');
  T.q('আড়াআড়ি (ক্রস) বেল্ট দিয়ে যুক্ত দুটি পুলির একটি ঘড়ির কাঁটার দিকে ঘুরলে অন্যটি কোন দিকে ঘুরবে?', ACW, [CW, 'ঘুরবে না', 'পর্যায়ক্রমে দুই দিকে'], MT, 'ক্রস বেল্টে দুই পুলি বিপরীত দিকে ঘোরে।');
  T.q('দুটি পুলিকে বিপরীত দিকে ঘোরাতে কোন ধরনের বেল্ট ব্যবহার করতে হয়?', 'আড়াআড়ি (ক্রস) বেল্ট', ['খোলা (সোজা) বেল্ট', 'যেকোনো বেল্ট', 'বেল্টে তা সম্ভব নয়'], MT, 'ক্রস বেল্টে দিক উল্টে যায়।');

  /* --- লিভার: বল × বলবাহু = ভার × ভারবাহু --- */
  var LV = [];
  range(20, 400, 20).forEach(function (W) { range(10, 60, 5).forEach(function (a) { range(10, 200, 10).forEach(function (e) { if (e !== a && (W * a) % e === 0) LV.push([W, a, e, W * a / e]); }); }); });
  lim(LV, 35).forEach(function (x) {
    T.num('একটি লিভারের ভারবাহু ' + b(x[1]) + ' সেমি ও বলবাহু ' + b(x[2]) + ' সেমি। ' + b(x[0]) + ' কেজি-ওজনের ভার তুলতে কত বল প্রয়োগ করতে হবে?', x[3], MT,
      'বল × ' + b(x[2]) + ' = ' + b(x[0]) + ' × ' + b(x[1]) + ' → বল = ' + b(x[3]) + ' কেজি-ওজন।', ' কেজি-ওজন', isInt(x[0] * x[2] / x[1]) ? [x[0] * x[2] / x[1], x[0]] : [x[0]]);
  });
  lim(LV, 25).forEach(function (x) {
    T.num('একটি লিভারের বলবাহু ' + b(x[2]) + ' সেমি ও ভারবাহু ' + b(x[1]) + ' সেমি। ' + b(x[3]) + ' কেজি-ওজন বল প্রয়োগ করে সর্বোচ্চ কত ভার তোলা যাবে?', x[0], MT,
      'ভার × ' + b(x[1]) + ' = ' + b(x[3]) + ' × ' + b(x[2]) + ' → ভার = ' + b(x[0]) + ' কেজি-ওজন।', ' কেজি-ওজন', isInt(x[3] * x[1] / x[2]) ? [x[3] * x[1] / x[2]] : []);
  });
  lim(LV, 25).forEach(function (x) {
    T.num(b(x[0]) + ' কেজি-ওজনের একটি ভার আলম্ব থেকে ' + b(x[1]) + ' সেমি দূরে আছে। ' + b(x[3]) + ' কেজি-ওজন বল দিয়ে ভারসাম্য রাখতে বলটি আলম্ব থেকে কত দূরে প্রয়োগ করতে হবে?', x[2], MT,
      b(x[3]) + ' × বলবাহু = ' + b(x[0]) + ' × ' + b(x[1]) + ' → বলবাহু = ' + b(x[2]) + ' সেমি।', ' সেমি', isInt(x[3] * x[1] / x[0]) ? [x[3] * x[1] / x[0]] : []);
  });
  var SS = [];
  range(20, 60, 5).forEach(function (m1) { range(100, 300, 10).forEach(function (x1) { range(20, 60, 5).forEach(function (m2) { var x2 = m1 * x1 / m2; if (m1 !== m2 && isInt(x2) && x2 <= 400) SS.push([m1, x1, m2, x2]); }); }); });
  lim(SS, 25).forEach(function (s) {
    T.num('একটি সি-সতে আলম্ব থেকে ' + b(s[1]) + ' সেমি দূরে ' + b(s[0]) + ' কেজি ভরের একটি শিশু বসে আছে। অপর পাশে ' + b(s[2]) + ' কেজি ভরের শিশুকে আলম্ব থেকে কত দূরে বসলে সি-স ভারসাম্যে থাকবে?', s[3], MT,
      b(s[0]) + ' × ' + b(s[1]) + ' = ' + b(s[2]) + ' × ? → ' + b(s[3]) + ' সেমি। ভারী শিশু আলম্বের কাছে বসে।', ' সেমি', [s[1]]);
  });
  var MA = []; range(10, 50, 5).forEach(function (a) { range(20, 200, 10).forEach(function (e) { if (e > a && e % a === 0) MA.push([e, a]); }); });
  lim(MA, 20).forEach(function (m) {
    T.num('একটি লিভারের বলবাহু ' + b(m[0]) + ' সেমি ও ভারবাহু ' + b(m[1]) + ' সেমি। এর যান্ত্রিক সুবিধা কত?', m[0] / m[1], MT, 'যান্ত্রিক সুবিধা = বলবাহু ÷ ভারবাহু = ' + b(m[0]) + ' ÷ ' + b(m[1]) + ' = ' + b(m[0] / m[1]) + '।', '', [m[0] - m[1]]);
  });

  /* --- লিভারের শ্রেণি --- */
  var LC = [['প্রথম শ্রেণি', 'আলম্ব', list('কাঁচি প্লায়ার্স ঢেঁকি সি-স দাঁড়িপাল্লা').concat(['টিউবওয়েলের হাতল'])],
    ['দ্বিতীয় শ্রেণি', 'ভার', ['জাঁতি (সুপারি কাটার যন্ত্র)', 'এক চাকার ঠেলাগাড়ি', 'বোতলের ছিপি খোলার যন্ত্র', 'হাতলওয়ালা লেবু চিপার যন্ত্র', 'কবজায় ঝোলানো দরজা']],
    ['তৃতীয় শ্রেণি', 'বল', ['চিমটা', 'মাছ ধরার ছিপ', 'মানুষের হাত (কনুই সন্ধি আলম্ব)', 'ঝাড়ু দিয়ে ঝাড়ু দেওয়া', 'বেলচা দিয়ে মাটি তোলা']]];
  var CLS = LC.map(function (c) { return c[0]; });
  LC.forEach(function (c) {
    c[2].forEach(function (it) {
      T.q('“' + it + '” কোন শ্রেণির লিভার?', c[0], CLS.filter(function (x) { return x !== c[0]; }).concat(['এটি লিভার নয়']), MT, c[0] + ' লিভারে মাঝখানে থাকে ' + c[1] + ' (আ-ভা-ব)।');
      var others = []; LC.forEach(function (d) { if (d !== c) others = others.concat(d[2]); });
      T.q('নিচের কোনটি ' + c[0] + 'র লিভারের উদাহরণ?', it, lim(others, 3), MT, c[0] + 'র লিভারে মাঝখানে ' + c[1] + '; ' + it + ' এর উদাহরণ।');
    });
  });

  /* --- কপিকল, নততল, চাকা-অক্ষদণ্ড --- */
  var PL = []; range(2, 6).forEach(function (n) { range(60, 600, 20).forEach(function (W) { if (W % n === 0) PL.push([n, W]); }); });
  lim(PL, 30).forEach(function (p) {
    T.num('একটি কপিকল-ব্যবস্থায় ভার ধরে রাখা দড়ির অংশ ' + b(p[0]) + 'টি। ঘর্ষণ ও কপিকলের ওজন উপেক্ষা করলে ' + b(p[1]) + ' কেজি-ওজনের ভার তুলতে কত বল লাগবে?', p[1] / p[0], MT,
      'আদর্শ যান্ত্রিক সুবিধা = দড়ির অংশ = ' + b(p[0]) + '; বল = ' + b(p[1]) + ' ÷ ' + b(p[0]) + ' = ' + b(p[1] / p[0]) + ' কেজি-ওজন।', ' কেজি-ওজন', [p[1], isInt(p[1] / (p[0] + 1)) ? p[1] / (p[0] + 1) : p[1] / 2]);
  });
  lim(PL, 15).forEach(function (p) {
    var h = T.int(2, 9);
    T.num('ভার ধরে রাখা দড়ির অংশ ' + b(p[0]) + 'টি এমন একটি কপিকল-ব্যবস্থায় ভারটিকে ' + b(h) + ' মিটার ওপরে তুলতে দড়ি কত মিটার টানতে হবে?', p[0] * h, MT,
      'বল কমলে দূরত্ব বাড়ে: ' + b(p[0]) + ' × ' + b(h) + ' = ' + b(p[0] * h) + ' মিটার।', ' মিটার', [h, p[0] + h]);
  });
  var IP = []; range(1, 5).forEach(function (h) { range(2, 20).forEach(function (L) { if (L > h && L % h === 0) range(50, 500, 50).forEach(function (W) { if ((W * h) % L === 0) IP.push([L, h, W]); }); }); });
  lim(IP, 30).forEach(function (p) {
    T.num('একটি নততলের দৈর্ঘ্য ' + b(p[0]) + ' মিটার ও উচ্চতা ' + b(p[1]) + ' মিটার। ঘর্ষণ উপেক্ষা করলে ' + b(p[2]) + ' কেজি-ওজনের একটি বস্তু ঠেলে তুলতে কত বল লাগবে?', p[2] * p[1] / p[0], MT,
      'বল × দৈর্ঘ্য = ভার × উচ্চতা → বল = ' + b(p[2]) + ' × ' + b(p[1]) + ' ÷ ' + b(p[0]) + ' = ' + b(p[2] * p[1] / p[0]) + ' কেজি-ওজন।', ' কেজি-ওজন', [p[2], p[2] / 2]);
  });
  lim(IP, 12).forEach(function (p) {
    T.num('একটি নততলের দৈর্ঘ্য ' + b(p[0]) + ' মিটার ও উচ্চতা ' + b(p[1]) + ' মিটার হলে আদর্শ যান্ত্রিক সুবিধা কত?', p[0] / p[1], MT, 'দৈর্ঘ্য ÷ উচ্চতা = ' + b(p[0] / p[1]) + '। নততল যত লম্বা ও কম খাড়া, বল তত কম।', '', [p[0] * p[1], p[0] - p[1]]);
  });
  var WA = []; range(2, 10).forEach(function (r) { range(10, 60, 5).forEach(function (R) { if (R > r && R % r === 0) range(50, 500, 50).forEach(function (W) { if ((W * r) % R === 0) WA.push([R, r, W]); }); }); });
  lim(WA, 25).forEach(function (w) {
    T.num('একটি চাকা ও অক্ষদণ্ডে চাকার ব্যাসার্ধ ' + b(w[0]) + ' সেমি ও অক্ষদণ্ডের ব্যাসার্ধ ' + b(w[1]) + ' সেমি। অক্ষদণ্ডে ঝোলানো ' + b(w[2]) + ' কেজি-ওজনের ভার তুলতে চাকার কিনারায় কত বল লাগবে?', w[2] * w[1] / w[0], MT,
      'বল × ' + b(w[0]) + ' = ' + b(w[2]) + ' × ' + b(w[1]) + ' → ' + b(w[2] * w[1] / w[0]) + ' কেজি-ওজন। যান্ত্রিক সুবিধা ' + b(w[0] / w[1]) + '।', ' কেজি-ওজন', [w[2] * w[0] / w[1], w[2]]);
  });
  var EF = []; [2, 4, 5, 8, 10].forEach(function (v) { [40, 50, 60, 75, 80, 90].forEach(function (p) { var m = v * p / 100; if (isInt(m * 10)) EF.push([v, p, m]); }); });
  lim(EF, 20).forEach(function (e) {
    T.num('একটি যন্ত্রের যান্ত্রিক সুবিধা ' + b(e[2]) + ' এবং বেগ-অনুপাত ' + b(e[0]) + '। যন্ত্রটির কর্মদক্ষতা কত?', e[1], MT,
      'কর্মদক্ষতা = যান্ত্রিক সুবিধা ÷ বেগ-অনুপাত × ১০০% = ' + b(e[2]) + ' ÷ ' + b(e[0]) + ' × ১০০ = ' + b(e[1]) + '%।', '%', [100 - e[1], 100]);
  });
  [['সরল যন্ত্র মোট কয়টি?', '৬টি', ['৪টি', '৫টি', '৮টি'], 'লিভার, কপিকল, চাকা ও অক্ষদণ্ড, নততল, কীলক ও স্ক্রু।'],
    ['নিচের কোনটি সরল যন্ত্র নয়?', 'বৈদ্যুতিক মোটর', ['লিভার', 'কপিকল', 'নততল'], 'মোটর জটিল যন্ত্র; বাকিগুলো সরল যন্ত্র।'],
    ['স্ক্রু মূলত কোন সরল যন্ত্রের রূপান্তর?', 'নততল', ['লিভার', 'কপিকল', 'চাকা ও অক্ষদণ্ড'], 'স্ক্রু হলো দণ্ডের চারপাশে পেঁচানো নততল।'],
    ['কুড়াল বা ছুরির ফলা কোন সরল যন্ত্রের উদাহরণ?', 'কীলক', ['লিভার', 'নততল', 'স্ক্রু'], 'কীলক (wedge) বলকে দুই পাশে ছড়িয়ে বস্তু চিরে ফেলে।'],
    ['যান্ত্রিক সুবিধা নির্ণয়ের সূত্র কোনটি?', 'ভার ÷ বল', ['বল ÷ ভার', 'ভার × বল', 'বল − ভার'], 'যান্ত্রিক সুবিধা = ভার ÷ প্রযুক্ত বল।'],
    ['কোনো সরল যন্ত্র কী কমাতে পারে না?', 'মোট কাজের পরিমাণ', ['প্রয়োজনীয় বলের পরিমাণ', 'বলের দিক', 'বল প্রয়োগের বিন্দু'], 'যন্ত্র বল কমায় বা দিক বদলায়, কিন্তু কাজ কমায় না — বল কমলে দূরত্ব বাড়ে।'],
    ['ঘর্ষণহীন আদর্শ যন্ত্রের কর্মদক্ষতা কত?', '১০০%', ['৫০%', '৮০%', '২০০%'], 'আদর্শ যন্ত্রে প্রদত্ত কাজ = প্রাপ্ত কাজ।'],
    ['বাস্তব যন্ত্রের কর্মদক্ষতা ১০০%-এর কম হয় মূলত কেন?', 'ঘর্ষণের কারণে শক্তি অপচয় হয় বলে', ['অভিকর্ষ থাকে না বলে', 'ভার বেশি থাকে বলে', 'যান্ত্রিক সুবিধা ১-এর বেশি বলে'], 'ঘর্ষণে কিছু শক্তি তাপে রূপ নেয়।'],
    ['একটি স্থির কপিকল ব্যবহারের মূল সুবিধা কী?', 'বলের দিক সুবিধাজনকভাবে বদলানো যায়', ['প্রয়োজনীয় বল অর্ধেক হয়', 'কাজ কমে যায়', 'ভার দ্বিগুণ তোলা যায়'], 'স্থির কপিকলের যান্ত্রিক সুবিধা ১।'],
    ['গাড়ির স্টিয়ারিং হুইল কোন সরল যন্ত্রের উদাহরণ?', 'চাকা ও অক্ষদণ্ড', ['লিভার', 'কীলক', 'নততল'], 'বড় চাকায় অল্প বলে সরু অক্ষদণ্ড ঘোরে।']
  ].forEach(function (x) { T.q(x[0], x[1], x[2], MT, x[3]); });

  /* ================= আয়না ও পানির প্রতিবিম্ব ================= */
  var RT = 'আয়না ও পানির প্রতিবিম্ব';
  function tm(t) { t = ((t % 720) + 720) % 720; var h = Math.floor(t / 60), m = t % 60; return b(h || 12) + 'টা' + (m ? ' ' + b(m) + ' মিনিট' : ''); }
  function mirror(t) { return (720 - t) % 720; }
  var TIMES = range(0, 715, 5).filter(function (t) { return t !== 0 && t !== 360; });
  function clockWrongs(t) {
    var h = Math.floor(t / 60), m = t % 60, mi = mirror(t);
    return [((12 - h) % 12) * 60 + m, ((12 - h) % 12) * 60 + (60 - m) % 60, mi + 60, mi - 60, t + 360, t, mi + 30, mi - 30].map(tm);
  }
  lim(TIMES, 70).forEach(function (t) {
    T.q('ঘড়িতে প্রকৃত সময় ' + tm(t) + '। আয়নায় ঘড়িটিতে কয়টা দেখাবে?', tm(mirror(t)), T.shuffle(clockWrongs(t)), RT, '১১টা ৬০ মিনিট থেকে প্রকৃত সময় বিয়োগ করুন (১২টা পার হলে ২৩টা ৬০ মিনিট থেকে) → ' + tm(mirror(t)) + '।');
  });
  lim(TIMES, 60).forEach(function (t) {
    T.q('আয়নায় একটি ঘড়িতে ' + tm(t) + ' দেখা যাচ্ছে। প্রকৃত সময় কত?', tm(mirror(t)), T.shuffle(clockWrongs(t)), RT, 'প্রতিবিম্বের প্রতিবিম্বই আসল সময়, তাই একই সূত্র: ১১টা ৬০ মিনিট − ' + tm(t) + ' = ' + tm(mirror(t)) + '।');
  });
  T.q('কোন দুটি সময়ে ঘড়ির আয়না-প্রতিবিম্ব প্রকৃত সময়ের সমান দেখায়?', '১২টা ও ৬টা', ['৩টা ও ৯টা', '১টা ও ১১টা', '৬টা ৩০ মিনিট ও ১২টা ৩০ মিনিট'], RT, 'এই দুই সময়ে দুই কাঁটাই খাড়া রেখায় থাকে।');
  T.q('আয়নায় ঘড়ির দুই কাঁটার মধ্যবর্তী কোণ প্রকৃত সময়ের কোণের তুলনায় কেমন থাকে?', 'সমান থাকে', ['দ্বিগুণ হয়', 'অর্ধেক হয়', '৯০° বেড়ে যায়'], RT, 'প্রতিফলনে আকার ও কোণ বদলায় না, শুধু দিক উল্টায়।');
  T.q('অ্যাম্বুলেন্সের সামনে AMBULANCE শব্দটি উল্টো করে লেখা থাকে কেন?', 'সামনের গাড়ির চালক রিয়ারভিউ আয়নায় সোজা পড়তে পারেন বলে', ['সৌন্দর্য বাড়ানোর জন্য', 'রাতে আলো প্রতিফলনের জন্য', 'আইনি নকশা মানার জন্য'], RT, 'আয়নায় ডান-বাম উল্টে গিয়ে লেখাটি সোজা দেখায়।');
  T.q('সমতল আয়নায় প্রতিবিম্বের আকার বস্তুর তুলনায় কেমন হয়?', 'সমান', ['বড়', 'ছোট', 'দ্বিগুণ'], RT, 'সমতল আয়নার প্রতিবিম্ব বস্তুর সমান আকারের।');
  T.q('সমতল আয়না থেকে একটি বস্তু ২ মিটার দূরে থাকলে বস্তু ও তার প্রতিবিম্বের মধ্যে দূরত্ব কত?', '৪ মিটার', ['২ মিটার', '১ মিটার', '৮ মিটার'], RT, 'প্রতিবিম্ব আয়নার পেছনে সমান দূরত্বে (২ মিটার) তৈরি হয়।');
  [['বাঁ দিকে (←)', 'ডান দিকে', 'বাঁ দিকে'], ['ডান দিকে (→)', 'বাঁ দিকে', 'ডান দিকে'], ['ওপরের দিকে (↑)', 'ওপরের দিকে', 'নিচের দিকে'], ['নিচের দিকে (↓)', 'নিচের দিকে', 'ওপরের দিকে']].forEach(function (a) {
    var D = ['ডান দিকে', 'বাঁ দিকে', 'ওপরের দিকে', 'নিচের দিকে'];
    T.q('খাড়া আয়নায় ' + a[0] + ' নির্দেশকারী একটি তীরচিহ্নের প্রতিবিম্ব কোন দিকে নির্দেশ করবে?', a[1], D.filter(function (d) { return d !== a[1]; }), RT, 'খাড়া আয়নায় শুধু ডান-বাম উল্টায়।');
    T.q('পানিতে ' + a[0] + ' নির্দেশকারী একটি তীরচিহ্নের প্রতিবিম্ব কোন দিকে নির্দেশ করবে?', a[2], D.filter(function (d) { return d !== a[2]; }), RT, 'পানিতে শুধু ওপর-নিচ উল্টায়।');
  });
  var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), VS = list('A H I M O T U V W X Y'), HS = list('B C D E H I K O X');
  var nonV = ABC.filter(function (c) { return VS.indexOf(c) < 0; }), nonH = ABC.filter(function (c) { return HS.indexOf(c) < 0; });
  var BOTH = VS.filter(function (c) { return HS.indexOf(c) >= 0; }), nonBoth = ABC.filter(function (c) { return BOTH.indexOf(c) < 0; });
  VS.forEach(function (c) { T.q('খাড়া আয়নায় কোন বড় হাতের ইংরেজি বর্ণের প্রতিবিম্ব হুবহু একই দেখায়?', c, lim(nonV, 3), RT, 'আয়না-প্রতিসম বর্ণ: A H I M O T U V W X Y।'); });
  nonV.forEach(function (c) { T.q('খাড়া আয়নায় কোন বড় হাতের ইংরেজি বর্ণের প্রতিবিম্ব মূল বর্ণের মতো দেখায় না?', c, lim(VS, 3), RT, 'আয়না-প্রতিসম বর্ণ শুধু A H I M O T U V W X Y; ' + c + ' এর মধ্যে নেই।'); });
  HS.forEach(function (c) { T.q('পানিতে কোন বড় হাতের ইংরেজি বর্ণের প্রতিবিম্ব হুবহু একই দেখায়?', c, lim(nonH, 3), RT, 'পানি-প্রতিসম (আড়াআড়ি অক্ষে প্রতিসম) বর্ণ: B C D E H I K O X।'); });
  nonH.forEach(function (c) { T.q('পানিতে কোন বড় হাতের ইংরেজি বর্ণের প্রতিবিম্ব মূল বর্ণের মতো দেখায় না?', c, lim(HS, 3), RT, 'পানি-প্রতিসম বর্ণ শুধু B C D E H I K O X; ' + c + ' এর মধ্যে নেই।'); });
  BOTH.forEach(function (c) { T.q('কোন বর্ণটি আয়না ও পানি — দুই প্রতিবিম্বেই অপরিবর্তিত থাকে?', c, lim(nonBoth, 3), RT, 'দুই অক্ষেই প্রতিসম বর্ণ: H, I, O, X।'); });
  function mirrorSame(w) { return w.split('').every(function (c) { return VS.indexOf(c) >= 0; }) && w === w.split('').reverse().join(''); }
  function waterSame(w) { return w.split('').every(function (c) { return HS.indexOf(c) >= 0; }); }
  var WORDS = list('TOOT MOM WOW OTTO TOT AHA BOOK NOON DEED LEVEL RADAR CIVIC REFER MADAM KAYAK STATS BOX CHOICE DICE HIDE CODE DECK ECHO BIKE COOK HOOK BED ICE KID OXIDE EXCEED DECIDE CHEEK WATER MOTHER TABLE PAPER RIVER GLASS SMILE PLANT HOUSE LIGHT');
  var mOK = WORDS.filter(mirrorSame), mNo = WORDS.filter(function (w) { return !mirrorSame(w); }), wOK = WORDS.filter(waterSame), wNo = WORDS.filter(function (w) { return !waterSame(w); });
  var mTricky = mNo.filter(function (w) { return w === w.split('').reverse().join(''); });
  mOK.forEach(function (w) { T.q('কোন শব্দের খাড়া আয়নায় প্রতিবিম্ব শব্দটির মতোই দেখায়?', w, lim(mTricky.length >= 3 ? mTricky : mNo, 3), RT, w + '-এর সব বর্ণ আয়না-প্রতিসম এবং শব্দটি উল্টো দিক থেকেও একই পড়া যায়।'); });
  wOK.forEach(function (w) { T.q('কোন শব্দের পানিতে প্রতিবিম্ব শব্দটির মতোই দেখায়?', w, lim(wNo, 3), RT, w + '-এর সব বর্ণ (B C D E H I K O X থেকে) আড়াআড়ি অক্ষে প্রতিসম।'); });

  /* ================= ঘনক, ছক্কা ও কাগজ ভাঁজ ================= */
  var CT = 'ঘনক, ছক্কা ও কাগজ ভাঁজ';
  range(3, 12).forEach(function (n) {
    var k = n - 2, all = n * n * n;
    var Q = [
      ['ঠিক তিনটি তল রঙিন', 8, [24, n, 6], 'তিন তল রঙিন শুধু কোণার ঘনক — সবসময় ৮টি।'],
      ['ঠিক দুটি তল রঙিন', 12 * k, [12 * (n - 1), 12 * n, 8 * k], '১২টি ধারের প্রতিটিতে (n − ২) = ' + b(k) + 'টি → ১২ × ' + b(k) + ' = ' + b(12 * k) + '।'],
      ['ঠিক একটি তল রঙিন', 6 * k * k, [6 * (n - 1) * (n - 1), 6 * n * n, 4 * k * k], '৬টি তলের প্রতিটির মাঝে (n − ২)² = ' + b(k * k) + 'টি → ' + b(6 * k * k) + '।'],
      ['কোনো তল রঙিন নয়', k * k * k, [(n - 1) * (n - 1) * (n - 1), all - 8, k * k], 'ভেতরের ঘনক (n − ২)³ = ' + b(k) + '³ = ' + b(k * k * k) + '।'],
      ['অন্তত একটি তল রঙিন', all - k * k * k, [k * k * k, all - (n - 1) * (n - 1) * (n - 1), all - 8], 'মোট ' + b(all) + ' − রংহীন ' + b(k * k * k) + ' = ' + b(all - k * k * k) + '।'],
      ['অন্তত দুটি তল রঙিন', 8 + 12 * k, [12 * k, 8 + 12 * (n - 1), 6 * k * k], 'তিন তল ৮ + দুই তল ' + b(12 * k) + ' = ' + b(8 + 12 * k) + '।']
    ];
    Q.forEach(function (q, i) {
      var stem = i % 2 ? 'একটি ঘনকের সব তল রং করে সেটিকে ' + b(all) + 'টি সমান ছোট ঘনকে কাটা হলো।' : b(n) + ' সেমি ধারের একটি ঘনকের সব তল রং করে ১ সেমি ধারের ছোট ছোট ঘনকে কাটা হলো।';
      T.num(stem + ' কয়টি ছোট ঘনকের ' + q[0] + '?', q[1], CT, q[3] + ' (এখানে n = ' + b(n) + ')', 'টি', q[2]);
      if (n <= 8) {
        var stem2 = i % 2 ? b(n) + ' সেমি ধারের একটি ঘনকের সব তল রং করে ১ সেমি ধারের ছোট ছোট ঘনকে কাটা হলো।' : 'একটি ঘনকের সব তল রং করে সেটিকে ' + b(all) + 'টি সমান ছোট ঘনকে কাটা হলো।';
        T.num(stem2 + ' কয়টি ছোট ঘনকের ' + q[0] + '?', q[1], CT, q[3] + ' (এখানে n = ' + b(n) + ')', 'টি', q[2]);
      }
    });
  });
  range(2, 10).forEach(function (n) {
    T.num('একটি ঘনককে ' + b(n * n * n) + 'টি সমান ছোট ঘনকে ভাগ করতে ন্যূনতম কয়টি সোজা কাট লাগবে? (টুকরো সরানো যাবে না)', 3 * (n - 1), CT, 'প্রতি দিকে ' + b(n - 1) + 'টি করে, তিন দিকে ৩ × ' + b(n - 1) + ' = ' + b(3 * (n - 1)) + '।', 'টি', [n * n * n - 1, 3 * n, n - 1]);
  });
  range(1, 6).forEach(function (k) {
    T.num('একটি সাধারণ ছক্কায় ' + b(k) + '-এর বিপরীত তলে কোন সংখ্যা থাকে?', 7 - k, CT, 'বিপরীত তলের যোগফল ৭: ৭ − ' + b(k) + ' = ' + b(7 - k) + '।', '', [k === 6 ? 5 : 6 - k, k, (7 - k) % 6 + 1]);
    T.num('একটি সাধারণ ছক্কা টেবিলে রাখা; ওপরের তলে ' + b(k) + '। চারপাশের চারটি তলের সংখ্যার যোগফল কত?', 14, CT, 'মোট ২১ থেকে ওপর ' + b(k) + ' ও নিচ ' + b(7 - k) + ' বাদ: ২১ − ৭ = ১৪ (ওপরে যা-ই থাকুক)।', '', [21 - k, 15, 7]);
    T.num('একটি সাধারণ ছক্কা টেবিলে রাখা; ওপরের তলে ' + b(k) + '। নিচের তল বাদে দৃশ্যমান পাঁচটি তলের যোগফল কত?', 14 + k, CT, 'মোট ২১ − নিচের তল ' + b(7 - k) + ' = ' + b(14 + k) + '।', '', [21 - k, 14, 21]);
  });
  [['একটি সাধারণ ছক্কার সব তলের সংখ্যার যোগফল কত?', 21, [36, 20, 18], '১ + ২ + ৩ + ৪ + ৫ + ৬ = ২১।', ''],
    ['একটি ছক্কার এক কোণে মিলিত তিনটি তল একসঙ্গে দেখা গেলে দৃশ্যমান সংখ্যার যোগফল সর্বোচ্চ কত হতে পারে?', 15, [18, 16, 21], 'বিপরীত জোড়া থেকে একটি করে বড় সংখ্যা: ৬ + ৫ + ৪ = ১৫।', ''],
    ['একটি ছক্কার এক কোণে মিলিত তিনটি তল একসঙ্গে দেখা গেলে দৃশ্যমান সংখ্যার যোগফল সর্বনিম্ন কত হতে পারে?', 6, [3, 7, 9], '১ + ২ + ৩ = ৬ (তিনটি পরস্পর বিপরীত নয়)।', ''],
    ['একটি ঘনকের ধার কয়টি?', 12, [8, 6, 24], 'তল ৬, ধার ১২, শীর্ষ ৮।', 'টি'],
    ['একটি ঘনকের শীর্ষবিন্দু কয়টি?', 8, [6, 12, 4], 'তল ৬, ধার ১২, শীর্ষ ৮।', 'টি'],
    ['একটি ঘনকের কর্ণ (এক শীর্ষ থেকে বিপরীত শীর্ষ, ভেতর দিয়ে) কয়টি?', 4, [8, 6, 12], '৮টি শীর্ষের জোড়া → ৪টি কর্ণ।', 'টি'],
    ['একটি ঘনকের তলের কর্ণ মোট কয়টি?', 12, [6, 8, 24], 'প্রতিটি তলে ২টি, ৬ তলে ১২টি।', 'টি'],
    ['একটি ঘনকের কয় রকম ভিন্ন জাল (net) আঁকা যায়?', 11, [6, 8, 12], 'ঘনকের ঠিক ১১টি ভিন্ন জাল আছে।', 'টি']
  ].forEach(function (x) { T.num(x[0], x[1], CT, x[3], x[4], x[2]); });
  T.q('ঘনকের জালে একই সারিতে মাঝে একটি ঘর রেখে থাকা দুটি ঘর ঘনকে কোথায় থাকে?', 'বিপরীত তলে', ['পাশাপাশি তলে', 'একই তলে', 'যেকোনো অবস্থানে'], CT, 'একটি বাদ দিয়ে বিপরীত।');
  T.q('ঘনকের জালে পাশাপাশি দুটি ঘর ঘনকে কোথায় থাকে?', 'পাশাপাশি (সংলগ্ন) তলে', ['বিপরীত তলে', 'একই তলে', 'কখনো সংলগ্ন নয়'], CT, 'জালে পাশাপাশি ঘর ভাঁজ করলে সংলগ্ন তল হয়।');
  T.q('একটি ছক্কার দুটি ছবিতে একই তল দেখা গেলে এবং সেই তলের সঙ্গে দুটি ভিন্ন সংখ্যা দেখা গেলে, ওই দুটি সংখ্যা সম্পর্কে কী বলা যায়?', 'দুটোই ওই তলের সংলগ্ন, কোনোটিই তার বিপরীত নয়', ['দুটোই ওই তলের বিপরীত', 'দুটি পরস্পর বিপরীত নিশ্চিত', 'কিছুই বলা যায় না'], CT, 'একসঙ্গে দেখা যায় এমন দুটি তল কখনো বিপরীত নয়।');
  var POLY = ['', '', '', 'ত্রিভুজ', 'চতুর্ভুজ', 'পঞ্চভুজ', 'ষড়ভুজ', 'সপ্তভুজ', 'অষ্টভুজ', 'নবভুজ', 'দশভুজ'];
  range(3, 10).forEach(function (n) {
    [['প্রিজমের', 'শীর্ষবিন্দু', 2 * n, [n, 3 * n, n + 2]], ['প্রিজমের', 'ধার', 3 * n, [2 * n, n + 2, 4 * n]], ['প্রিজমের', 'তল', n + 2, [n, 2 * n, n + 1]],
      ['পিরামিডের', 'শীর্ষবিন্দু', n + 1, [n, 2 * n, n + 2]], ['পিরামিডের', 'ধার', 2 * n, [n + 1, 3 * n, 2 * n + 1]], ['পিরামিডের', 'তল', n + 1, [n, n + 2, 2 * n]]].forEach(function (x) {
      T.num(POLY[n] + ' ভূমির একটি ' + x[0] + ' ' + x[1] + ' কয়টি?', x[2], CT, (x[0] === 'প্রিজমের' ? 'প্রিজম: শীর্ষ ২n, ধার ৩n, তল n + ২' : 'পিরামিড: শীর্ষ n + ১, ধার ২n, তল n + ১') + ' (n = ' + b(n) + ')। যাচাই: শীর্ষ − ধার + তল = ২।', 'টি', x[3]);
    });
  });
  range(1, 5).forEach(function (k) {
    range(1, 4).forEach(function (h) {
      var p = Math.pow(2, k);
      T.num('একটি কাগজ ' + b(k) + ' বার ভাঁজ করে (প্রতিবার অর্ধেক করে) সব স্তর ভেদ করে ' + b(h) + 'টি ছিদ্র করা হলো। ভাঁজ খুললে মোট কয়টি ছিদ্র দেখা যাবে?', h * p, CT, b(k) + ' ভাঁজে ২^' + b(k) + ' = ' + b(p) + ' স্তর; ' + b(h) + ' × ' + b(p) + ' = ' + b(h * p) + '।', 'টি', [h * 2 * k, h * k, h * p / 2]);
    });
  });

  /* ================= চিত্র গণনা ================= */
  var FT = 'চিত্র গণনা';
  function sq(m, n) { var s = 0; for (var k = 1; k <= Math.min(m, n); k++) s += (m - k + 1) * (n - k + 1); return s; }
  range(2, 12).forEach(function (n) {
    T.num(b(n) + ' × ' + b(n) + ' আকারের একটি বর্গাকার ছকে (' + b(n * n) + 'টি ছোট বর্গ) মোট কয়টি বর্গ আছে?', sq(n, n), FT, '১² + ২² + … + ' + b(n) + '² = ' + b(sq(n, n)) + '।', 'টি', [n * n, sq(n, n) - 1, (n + 1) * (n + 1)]);
  });
  var RC = []; range(1, 6).forEach(function (m) { range(m + 1, 10).forEach(function (n) { RC.push([m, n]); }); });
  lim(RC, 25).forEach(function (r) {
    T.num(b(r[0]) + ' সারি ও ' + b(r[1]) + ' কলামের একটি ছকে (' + b(r[0] * r[1]) + 'টি ছোট বর্গ) মোট কয়টি বর্গ আছে?', sq(r[0], r[1]), FT, 'প্রতিটি আকারের বর্গ আলাদা গুনুন: ১ × ১ বর্গ ' + b(r[0] * r[1]) + 'টি, এভাবে ' + b(r[0]) + ' × ' + b(r[0]) + ' পর্যন্ত যোগ = ' + b(sq(r[0], r[1])) + '।', 'টি', [r[0] * r[1], sq(r[0], r[1]) + r[0], nCr(r[0] + 1, 2) * nCr(r[1] + 1, 2)]);
  });
  var RR = []; range(1, 6).forEach(function (m) { range(m, 8).forEach(function (n) { RR.push([m, n]); }); });
  RR.forEach(function (r) {
    var tot = nCr(r[0] + 1, 2) * nCr(r[1] + 1, 2);
    T.num(b(r[0]) + ' × ' + b(r[1]) + ' আকারের একটি ছকে (' + b(r[0] * r[1]) + 'টি ছোট বর্গ) বর্গসহ মোট কয়টি আয়তক্ষেত্র আছে?', tot, FT, 'আড়াআড়ি ' + b(r[0] + 1) + 'টি রেখা থেকে ২টি ও খাড়া ' + b(r[1] + 1) + 'টি রেখা থেকে ২টি বাছাই: ' + b(nCr(r[0] + 1, 2)) + ' × ' + b(nCr(r[1] + 1, 2)) + ' = ' + b(tot) + '।', 'টি', [r[0] * r[1], sq(r[0], r[1]), tot - sq(r[0], r[1])]);
    if (r[0] >= 2 && T.r() < 0.6) T.num(b(r[0]) + ' × ' + b(r[1]) + ' আকারের একটি ছকে বর্গ নয় এমন আয়তক্ষেত্র কয়টি?', tot - sq(r[0], r[1]), FT, 'মোট আয়ত ' + b(tot) + ' − বর্গ ' + b(sq(r[0], r[1])) + ' = ' + b(tot - sq(r[0], r[1])) + '।', 'টি', [tot, sq(r[0], r[1])]);
  });
  range(1, 6).forEach(function (k) {
    range(0, 3).forEach(function (p) {
      var base = nCr(k + 2, 2), tot = (p + 1) * base;
      T.num('একটি ত্রিভুজের শীর্ষ থেকে ভূমিতে ' + b(k) + 'টি রেখা টানা হলো' + (p ? ' এবং ভূমির সমান্তরাল ' + b(p) + 'টি রেখা দুই বাহুর মধ্যে আঁকা হলো (সব রেখাকে ছেদ করে)' : '') + '। চিত্রে মোট কয়টি ত্রিভুজ?', tot, FT,
        'শীর্ষ থেকে k রেখায় প্রতি আড়াআড়ি রেখার ওপর (k + ২)C₂ = ' + b(base) + 'টি ত্রিভুজ' + (p ? '; আড়াআড়ি রেখা ' + b(p + 1) + 'টি (ভূমিসহ) → ' + b(p + 1) + ' × ' + b(base) + ' = ' + b(tot) : '') + '।', 'টি', [tot - 1, (k + 1) * (p + 1), base + p]);
    });
  });
  function eqTri(n) { var s = 0; for (var k = 1; k <= n; k++) s += (n - k + 1) * (n - k + 2) / 2; for (var j = 1; 2 * j <= n; j++) s += (n - 2 * j + 1) * (n - 2 * j + 2) / 2; return s; }
  range(2, 8).forEach(function (n) {
    T.num('একটি সমবাহু ত্রিভুজের প্রতিটি বাহু ' + b(n) + ' সমান ভাগ করে রেখা টেনে ছোট সমবাহু ত্রিভুজে ভাগ করা হলো। চিত্রে মোট কয়টি ত্রিভুজ আছে?', eqTri(n), FT, 'ওপরমুখী ও নিচমুখী সব আকারের ত্রিভুজ গুনে মোট ' + b(eqTri(n)) + '।', 'টি', [n * n, n * n + 1, eqTri(n) - 1]);
    T.num('একটি সমবাহু ত্রিভুজের প্রতিটি বাহু ' + b(n) + ' সমান ভাগ করে ছোট সমবাহু ত্রিভুজে ভাগ করলে সবচেয়ে ছোট আকারের ত্রিভুজ কয়টি হবে?', n * n, FT, 'ছোট ত্রিভুজের সংখ্যা n² = ' + b(n * n) + '।', 'টি', [eqTri(n), 3 * n, n * (n + 1) / 2]);
  });
  range(3, 15).forEach(function (n) {
    T.num('একটি সরলরেখার ওপর ' + b(n) + 'টি বিন্দু আছে। এদের দিয়ে মোট কয়টি রেখাংশ পাওয়া যায়?', nCr(n, 2), FT, 'যেকোনো ২টি বিন্দু একটি রেখাংশ: ' + b(n) + 'C₂ = ' + b(nCr(n, 2)) + '।', 'টি', [n - 1, n, n * (n - 1)]);
  });
  range(4, 12).forEach(function (n) {
    T.num('সমতলে ' + b(n) + 'টি বিন্দু আছে, যার কোনো তিনটি একই সরলরেখায় নয়। এদের দিয়ে কয়টি ত্রিভুজ আঁকা যায়?', nCr(n, 3), FT, b(n) + 'C₃ = ' + b(nCr(n, 3)) + '।', 'টি', [nCr(n, 2), n * (n - 1) * (n - 2), nCr(n, 3) * 2]);
    T.num('সমতলে ' + b(n) + 'টি বিন্দু আছে, যার কোনো তিনটি একই সরলরেখায় নয়। এদের দিয়ে কয়টি সরলরেখা আঁকা যায়?', nCr(n, 2), FT, b(n) + 'C₂ = ' + b(nCr(n, 2)) + '।', 'টি', [n * (n - 1), nCr(n, 3), n]);
  });
  range(4, 15).forEach(function (n) {
    T.num(b(n) + ' বাহুবিশিষ্ট একটি বহুভুজের কর্ণ কয়টি?', n * (n - 3) / 2, FT, 'কর্ণ = n(n − ৩)/২ = ' + b(n) + ' × ' + b(n - 3) + ' ÷ ২ = ' + b(n * (n - 3) / 2) + '।', 'টি', [nCr(n, 2), n * (n - 3), n - 3]);
  });
  range(1, 10).forEach(function (n) {
    T.num('দেশলাই কাঠি দিয়ে ' + b(n) + ' × ' + b(n) + ' আকারের বর্গাকার ছক বানাতে মোট কয়টি কাঠি লাগবে?', 2 * n * (n + 1), FT, 'আড়াআড়ি ' + b(n + 1) + 'টি সারিতে ' + b(n) + 'টি করে, খাড়া একই: ২ × ' + b(n) + ' × ' + b(n + 1) + ' = ' + b(2 * n * (n + 1)) + '।', 'টি', [4 * n * n, 2 * n * n, 2 * n * (n + 1) + 2]);
  });
  range(2, 12).forEach(function (n) {
    T.num('দেশলাই কাঠি দিয়ে এক সারিতে পাশাপাশি ' + b(n) + 'টি বর্গ বানাতে কয়টি কাঠি লাগবে?', 3 * n + 1, FT, 'প্রথম বর্গে ৪টি, পরের প্রতিটিতে ৩টি: ৩n + ১ = ' + b(3 * n + 1) + '।', 'টি', [4 * n, 3 * n, 4 * n - 1]);
    T.num('দেশলাই কাঠি দিয়ে এক সারিতে পাশাপাশি (একটি ওপরমুখী, একটি নিচমুখী করে) ' + b(n) + 'টি ত্রিভুজ বানাতে কয়টি কাঠি লাগবে?', 2 * n + 1, FT, 'প্রথম ত্রিভুজে ৩টি, পরের প্রতিটিতে ২টি: ২n + ১ = ' + b(2 * n + 1) + '।', 'টি', [3 * n, 2 * n, 3 * n - 1]);
  });
  range(2, 10).forEach(function (n) {
    T.num('ঘনক দিয়ে বানানো একটি স্তূপের সবচেয়ে ওপরের তলায় ১টি, তার নিচে ২ × ২টি, তার নিচে ৩ × ৩টি — এভাবে মোট ' + b(n) + 'টি তলা। স্তূপে মোট কয়টি ঘনক?', sq(n, n), FT, '১² + ২² + … + ' + b(n) + '² = ' + b(sq(n, n)) + '।', 'টি', [n * n, n * (n + 1) / 2, sq(n, n) + n]);
    T.num('ঘনক দিয়ে সিঁড়ি বানানো হলো: প্রথম ধাপে ১টি, দ্বিতীয় ধাপে ২টি … এভাবে ' + b(n) + 'টি ধাপ। মোট কয়টি ঘনক লাগবে?', n * (n + 1) / 2, FT, '১ + ২ + … + ' + b(n) + ' = n(n + ১)/২ = ' + b(n * (n + 1) / 2) + '।', 'টি', [n * n, n * (n - 1) / 2, sq(n, n)]);
  });

  /* ================= সমস্যা সমাধান ================= */
  var DT = 'সমস্যা সমাধান';
  var HL = [['মুরগি', 'গরু'], ['হাঁস', 'ছাগল'], ['কবুতর', 'খরগোশ'], ['মানুষ', 'ঘোড়া']], HX = [];
  HL.forEach(function (p) { range(3, 40).forEach(function (x) { range(3, 40).forEach(function (y) { HX.push([p, x, y]); }); }); });
  lim(HX, 60).forEach(function (h, i) {
    var p = h[0], x = h[1], y = h[2], H = x + y, L = 2 * x + 4 * y, askFour = i % 2 === 0;
    T.num('কিছু ' + p[0] + ' ও ' + p[1] + ' মিলে মোট মাথা ' + b(H) + 'টি এবং পা ' + b(L) + 'টি। ' + (askFour ? p[1] : p[0]) + ' কয়টি?', askFour ? y : x, DT,
      'সবাইকে দুই পায়ের ধরলে পা হতো ' + b(2 * H) + '; বাড়তি ' + b(L - 2 * H) + ' ÷ ২ = ' + b(y) + 'টি ' + p[1] + '; ' + p[0] + ' ' + b(x) + 'টি।', 'টি', [askFour ? x : y, Math.round(L / 4), H - Math.round(L / 4)]);
  });
  var TR = []; [2, 4, 5, 8, 10, 12, 15, 20, 25].forEach(function (s) { range(5, 40).forEach(function (k) { TR.push([s, s * k]); }); });
  lim(TR, 80).forEach(function (t, i) {
    var s = t[0], L = t[1], k = L / s, kind = i % 5;
    var Q = [
      [L + ' মিটার লম্বা একটি সোজা রাস্তার এক পাশে দুই প্রান্তসহ ' + s + ' মিটার পরপর গাছ লাগালে মোট কয়টি গাছ লাগবে?', k + 1, 'দুই প্রান্তসহ: দৈর্ঘ্য ÷ দূরত্ব + ১ = ' + b(k) + ' + ১।'],
      [L + ' মিটার লম্বা একটি সোজা রাস্তার দুই পাশে দুই প্রান্তসহ ' + s + ' মিটার পরপর গাছ লাগালে মোট কয়টি গাছ লাগবে?', 2 * (k + 1), 'এক পাশে ' + b(k + 1) + 'টি, দুই পাশে দ্বিগুণ।'],
      [L + ' মিটার পরিধির একটি বৃত্তাকার পুকুরের পাড়ে ' + s + ' মিটার পরপর খুঁটি পুঁততে কয়টি খুঁটি লাগবে?', k, 'বৃত্তে শুরু ও শেষ একই বিন্দু: পরিধি ÷ দূরত্ব = ' + b(k) + '।'],
      [L + ' মিটার লম্বা একটি সোজা দেয়ালের দুই প্রান্তে খুঁটি না রেখে মাঝখানে ' + s + ' মিটার পরপর খুঁটি পুঁতলে কয়টি খুঁটি লাগবে?', k - 1, 'দুই প্রান্ত বাদ: দৈর্ঘ্য ÷ দূরত্ব − ১ = ' + b(k - 1) + '।'],
      [L + ' মিটার লম্বা একটি সোজা রাস্তার শুরুতে গাছ রেখে শেষ প্রান্তে না রেখে ' + s + ' মিটার পরপর গাছ লাগালে কয়টি গাছ লাগবে?', k, 'এক প্রান্তসহ: দৈর্ঘ্য ÷ দূরত্ব = ' + b(k) + '।']
    ][kind];
    T.num(Q[0].replace(/\d+/g, function (d) { return b(d); }), Q[1], DT, Q[2], 'টি', [k, k + 1, k - 1, 2 * k]);
  });
  var PO = []; range(4, 30).forEach(function (N) { range(2, 25).forEach(function (s) { PO.push([N, s]); }); });
  lim(PO, 25).forEach(function (p) {
    var D = (p[0] - 1) * p[1];
    T.num('একটি সোজা লাইনে ' + b(p[0]) + 'টি খুঁটি সমান দূরত্বে পোঁতা। প্রথম খুঁটি থেকে শেষ খুঁটির দূরত্ব ' + b(D) + ' মিটার। পাশাপাশি দুটি খুঁটির দূরত্ব কত?', p[1], DT, b(p[0]) + 'টি খুঁটির মাঝে ফাঁক ' + b(p[0] - 1) + 'টি: ' + b(D) + ' ÷ ' + b(p[0] - 1) + ' = ' + b(p[1]) + ' মিটার।', ' মিটার', isInt(D / p[0]) ? [D / p[0], p[1] + 1] : [p[1] + 1]);
  });
  var CS = []; range(2, 12).forEach(function (a) { range(2, 12).forEach(function (c) { if (a !== c) range(1, 5).forEach(function (iv) { CS.push([a, c, iv]); }); }); });
  lim(CS, 50).forEach(function (x) {
    var a = x[0], c = x[1], iv = x[2], s = iv * (a - 1), ans = iv * (c - 1), ex = [iv * c];
    if (isInt(s * c / a)) ex.unshift(s * c / a);
    T.num('একটি ঘড়ি ' + b(a) + 'টা বাজাতে (' + b(a) + 'বার ঘণ্টা দিতে) ' + b(s) + ' সেকেন্ড সময় নেয়। ' + b(c) + 'টা বাজাতে কত সেকেন্ড নেবে?', ans, DT,
      b(a) + 'টি ঘণ্টার মাঝে বিরতি ' + b(a - 1) + 'টি → প্রতিটি ' + b(iv) + ' সেকেন্ড; ' + b(c) + 'টা বাজাতে ' + b(c - 1) + ' বিরতি × ' + b(iv) + ' = ' + b(ans) + ' সেকেন্ড।', ' সেকেন্ড', ex);
  });
  range(3, 20).forEach(function (n) {
    var t = T.int(2, 9);
    T.num('একটি লোহার রড কাটতে প্রতিবার ' + b(t) + ' মিনিট লাগে। রডটিকে ' + b(n) + 'টি টুকরো করতে মোট কত মিনিট লাগবে?', t * (n - 1), DT, b(n) + ' টুকরো → ' + b(n - 1) + 'টি কাট × ' + b(t) + ' = ' + b(t * (n - 1)) + ' মিনিট।', ' মিনিট', [t * n, t * (n + 1), n - 1]);
  });
  lim(range(3, 20), 10).forEach(function (n) {
    T.num('একটি বৃত্তাকার আংটি (বালা) কেটে ' + b(n) + 'টি টুকরো করতে কয়টি কাট লাগবে?', n, DT, 'বৃত্তাকার বস্তুতে প্রথম কাটে টুকরো হয় না, তাই n টুকরোয় n কাট।', 'টি', [n - 1, n + 1, 2 * n]);
  });
  var RODS = []; [1, 2, 3, 4, 5].forEach(function (p) { range(4, 20).forEach(function (k) { RODS.push([p, p * k]); }); });
  lim(RODS, 20).forEach(function (r) {
    var k = r[1] / r[0];
    T.num(b(r[1]) + ' মিটার লম্বা একটি পাইপ থেকে ' + b(r[0]) + ' মিটার করে টুকরো কাটতে কয়টি কাট লাগবে?', k - 1, DT, b(k) + 'টি টুকরো → ' + b(k - 1) + 'টি কাট (শেষ টুকরোটি আপনা থেকেই আলাদা হয়)।', 'টি', [k, k + 1, k - 2]);
  });
  range(4, 64).filter(function (n) { return n % 4 === 0 || n < 12; }).forEach(function (n) {
    T.num(b(n) + 'টি দলের একটি নকআউট টুর্নামেন্টে চ্যাম্পিয়ন নির্ধারণে মোট কয়টি খেলা হবে?', n - 1, DT, 'প্রতি খেলায় একটি দল বাদ পড়ে; চ্যাম্পিয়ন ছাড়া সবাই একবার বাদ → n − ১ = ' + b(n - 1) + '।', 'টি', [n, n / 2, nCr(n, 2)]);
  });
  range(3, 20).forEach(function (n) {
    T.num(b(n) + 'টি দলের প্রত্যেকে প্রত্যেকের সঙ্গে একবার করে খেললে মোট কয়টি খেলা হবে?', nCr(n, 2), DT, 'n(n − ১)/২ = ' + b(n) + ' × ' + b(n - 1) + ' ÷ ২ = ' + b(nCr(n, 2)) + '।', 'টি', [n * (n - 1), n - 1, nCr(n, 2) + n]);
  });
  lim(range(4, 25), 12).forEach(function (n) {
    T.num('একটি সভায় ' + b(n) + ' জন উপস্থিত। প্রত্যেকে প্রত্যেকের সঙ্গে একবার করমর্দন করলে মোট কতবার করমর্দন হবে?', nCr(n, 2), DT, 'প্রতিটি জোড়ায় একবার: ' + b(n) + 'C₂ = ' + b(nCr(n, 2)) + '।', ' বার', [n * (n - 1), n * n, nCr(n, 2) - n]);
    T.num('একটি সভায় প্রত্যেকে প্রত্যেকের সঙ্গে একবার করমর্দন করায় মোট ' + b(nCr(n, 2)) + ' বার করমর্দন হলো। সভায় কতজন ছিলেন?', n, DT, 'n(n − ১)/২ = ' + b(nCr(n, 2)) + ' → n(n − ১) = ' + b(2 * nCr(n, 2)) + ' = ' + b(n) + ' × ' + b(n - 1) + '।', ' জন', [n - 1, n + 1, 2 * n]);
  });
  lim(range(6, 20), 8).forEach(function (n) {
    T.num(b(n) + 'টি দলের প্রত্যেকে প্রত্যেকের সঙ্গে দুবার (হোম ও অ্যাওয়ে) খেললে মোট কয়টি খেলা হবে?', n * (n - 1), DT, 'একবার করে হলে ' + b(nCr(n, 2)) + '; দুবার হলে দ্বিগুণ = ' + b(n * (n - 1)) + '।', 'টি', [nCr(n, 2), n * n, 2 * n]);
  });
  lim(range(10, 999), 40).forEach(function (P) {
    var D = digitsUpTo(P);
    T.num('একটি বইয়ের প্রথম পৃষ্ঠা থেকে পৃষ্ঠা নম্বর দিতে মোট ' + b(D) + 'টি অঙ্ক লেগেছে। বইটির পৃষ্ঠা কয়টি?', P, DT, digitExplain(P) + ' → মোট ' + b(D) + 'টি অঙ্ক।', '', [P + 1, P - 1, Math.round(D / 3)]);
  });
  var FW = [];
  range(10, 60).forEach(function (D) { range(3, 8).forEach(function (u) { range(1, u - 1).forEach(function (d) { if (D > u) FW.push([D, u, d]); }); }); });
  lim(FW, 45).forEach(function (f) {
    var D = f[0], u = f[1], d = f[2], days = Math.ceil((D - u) / (u - d)) + 1, ex = [Math.ceil(D / (u - d))];
    T.num(b(D) + ' মিটার গভীর একটি কুয়ার তলা থেকে একটি ব্যাঙ দিনে ' + b(u) + ' মিটার ওঠে এবং রাতে ' + b(d) + ' মিটার নেমে যায়। কত দিনে ব্যাঙটি কুয়া থেকে বের হবে?', days, DT,
      'শেষ দিনে ' + b(u) + ' মিটার উঠেই বের হবে, তাই আগে ' + b(D - u) + ' মিটার উঠতে হবে দিনে নিট ' + b(u - d) + ' মিটার হারে: ' + b(days - 1) + ' দিন; সঙ্গে শেষ দিন → ' + b(days) + ' দিন।', ' দিন', ex.concat([days + 1, days - 1]));
  });
  var QF = []; range(20, 80, 5).forEach(function (N) { range(3, N - 3).forEach(function (f) { QF.push([N, f]); }); });
  lim(QF, 25).forEach(function (q) {
    T.num(b(q[0]) + ' জনের একটি লাইনে একজনের সামনে ' + b(q[1]) + ' জন আছে। তার পেছনে কতজন আছে?', q[0] - q[1] - 1, DT, 'মোট − সামনের জন − নিজে = ' + b(q[0]) + ' − ' + b(q[1]) + ' − ১ = ' + b(q[0] - q[1] - 1) + '।', ' জন', [q[0] - q[1], q[0] - q[1] + 1]);
  });
  lim(range(10, 60), 20).forEach(function (n, i) {
    var parts = [['অর্ধেক', 1], ['এক-চতুর্থাংশ', 2], ['এক-অষ্টমাংশ', 3]][i % 3];
    T.num('একটি পুকুরে কচুরিপানা প্রতিদিন দ্বিগুণ হয় এবং ' + b(n) + ' দিনে পুরো পুকুর ঢেকে যায়। কততম দিনে পুকুরের ' + parts[0] + ' ঢাকা ছিল?', n - parts[1], DT, 'প্রতিদিন দ্বিগুণ হয়, তাই পেছন থেকে প্রতিদিন অর্ধেক: ' + b(n) + ' − ' + b(parts[1]) + ' = ' + b(n - parts[1]) + 'তম দিন।', 'তম দিনে', [Math.round(n / Math.pow(2, parts[1])), n - parts[1] - 1, n - 1 === n - parts[1] ? n - 2 : n - 1]);
  });
  lim(range(10, 40), 6).forEach(function (n) {
    T.num('একটি কচুরিপানা প্রতিদিন দ্বিগুণ হয়ে ' + b(n) + ' দিনে পুরো পুকুর ঢাকে। শুরুতে একটির বদলে দুটি কচুরিপানা রাখলে কত দিনে পুরো পুকুর ঢাকবে?', n - 1, DT, 'দুটি দিয়ে শুরু মানে এক দিন এগিয়ে থাকা: ' + b(n) + ' − ১ = ' + b(n - 1) + ' দিন।', ' দিন', [Math.round(n / 2), n, n - 2]);
  });
  var NS = [[10, 20, 50], [1, 2, 5], [5, 10, 20], [2, 5, 10], [10, 50, 100], [20, 50, 100]], NX = [];
  NS.forEach(function (d) { range(3, 20).forEach(function (k) { NX.push([d, k]); }); });
  lim(NX, 30).forEach(function (x) {
    var d = x[0], k = x[1], s = d[0] + d[1] + d[2];
    T.num(d.map(b).join(', ') + ' টাকার সমান সংখ্যক নোট মিলে মোট ' + b(k * s) + ' টাকা। প্রতিটি ধরনের নোট কয়টি?', k, DT, 'প্রতি সেটে ' + b(s) + ' টাকা: ' + b(k * s) + ' ÷ ' + b(s) + ' = ' + b(k) + 'টি করে।', 'টি', [3 * k, Math.round(k * s / d[2]), k + 1]);
  });
  var SK = []; range(3, 15).forEach(function (r) { range(3, 15).forEach(function (k) { if (r !== k) SK.push([r, k]); }); });
  lim(SK, 30).forEach(function (x, i) {
    var r = x[0], k = x[1], kind = i % 3;
    var Q = [
      ['নিশ্চিতভাবে একই রঙের একজোড়া মোজা পেতে', 3, 'সবচেয়ে খারাপ ক্ষেত্রে প্রথম দুটি দুই রঙের; তৃতীয়টি কোনো একটির সঙ্গে মিলবেই → ৩টি।', [2, 4, r + 1]],
      ['নিশ্চিতভাবে দুটি লাল মোজা পেতে', k + 2, 'সবচেয়ে খারাপ ক্ষেত্রে আগে ' + b(k) + 'টি কালো উঠবে, তারপর ২টি লাল → ' + b(k + 2) + 'টি।', [k + 1, r + 2, 3]],
      ['নিশ্চিতভাবে দুই রঙেরই অন্তত একটি করে মোজা পেতে', Math.max(r, k) + 1, 'সবচেয়ে খারাপ ক্ষেত্রে আগে বেশি সংখ্যার রঙের ' + b(Math.max(r, k)) + 'টি উঠবে, তারপর ১টি → ' + b(Math.max(r, k) + 1) + 'টি।', [Math.min(r, k) + 1, 2, Math.max(r, k)]]
    ][kind];
    T.num('অন্ধকার ঘরে একটি ড্রয়ারে ' + b(r) + 'টি লাল ও ' + b(k) + 'টি কালো মোজা আছে। ' + Q[0] + ' ন্যূনতম কয়টি মোজা তুলতে হবে?', Q[1], DT, Q[2], 'টি', Q[3]);
  });
  function weighs(n) { var w = 0, p = 1; while (p < n) { p *= 3; w++; } return w; }
  [3, 4, 5, 8, 9, 10, 12, 20, 26, 27, 28, 50, 80, 81, 100, 243].forEach(function (n) {
    T.num(b(n) + 'টি দেখতে একই রকম মুদ্রার মধ্যে একটি অন্যগুলোর চেয়ে হালকা। একটি দুই পাল্লার দাঁড়িপাল্লায় ন্যূনতম কতবার ওজন করে নিশ্চিতভাবে হালকা মুদ্রাটি খুঁজে পাওয়া যাবে?', weighs(n), DT,
      'প্রতিবার তিন ভাগে ভাগ করুন (দুই পাল্লায় দুই ভাগ, এক ভাগ বাইরে)। ৩^' + b(weighs(n)) + ' = ' + b(Math.pow(3, weighs(n))) + ' ≥ ' + b(n) + ' → ' + b(weighs(n)) + ' বার।', ' বার', [Math.ceil(Math.log2(n)), weighs(n) + 1, Math.max(1, weighs(n) - 1)]);
  });
});
