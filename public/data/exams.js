/* ===================== লক্ষ্য-পদ ও পরীক্ষার কাঠামো =====================
 * প্রতিটি পদের পরীক্ষার ধাপ, নম্বর ও সময়। এই তথ্যের ভিত্তিতে তৈরি হয়:
 * শেখার পথ, প্রস্তুতি স্কোর ও সম্ভাব্য নম্বর, মডেল প্রশ্নপত্র এবং বিজ্ঞপ্তি থেকে প্রস্তুতির পরিকল্পনা।
 *
 * status — তথ্যটি কতটা নিশ্চিত:
 *   current  : বিধিমালা বা দাপ্তরিক বিজ্ঞপ্তিতে নির্ধারিত (উৎস দেওয়া আছে)
 *   example  : একটি নির্দিষ্ট সাম্প্রতিক নিয়োগের কাঠামো; অন্য প্রতিষ্ঠানে ভিন্ন হতে পারে
 *   typical  : প্রচলিত ধারা; প্রতিটি বিজ্ঞপ্তিতে মানবণ্টন মিলিয়ে নিন
 * model.dist — মডেল প্রশ্নপত্রে কোন বিষয় থেকে কয়টি প্রশ্ন (MCQ)
 * marks      — প্রস্তুতি স্কোরের জন্য মূল (লিখিত/MCQ) পরীক্ষার বিষয়ভিত্তিক নম্বর
 * '$tech'    — ডিপ্লোমা পদে ব্যবহারকারীর বাছাই করা টেকনোলজির বিষয়
 * সর্বশেষ যাচাই: checked তারিখ। তারিখ পেরোলে নতুন বিজ্ঞপ্তি বা গেজেট দেখে হালনাগাদ করুন।
 */
(function () {
  var SRC = {
    teacher: ['প্রাথমিক শিক্ষক নিয়োগ পরীক্ষা: মানবণ্টন ও প্রস্তুতি (প্রথম আলো)', 'https://www.prothomalo.com/education/examination/6g96hpuokx'],
    teacher2: ['সরকারি প্রাথমিক বিদ্যালয়ে শিক্ষক নিয়োগ বিধিমালা ২০২৫ (Live MCQ)', 'https://web.livemcq.com/blog/primary-school-teacher-recruitment-rules-2025'],
    railway: ['রেলওয়ের উপসহকারী প্রকৌশলী নিয়োগ: সিলেবাস ও মানবণ্টন (প্রথম আলো)', 'https://www.prothomalo.com/chakri/chakri-news/viuqjti5da'],
    viva: ['মৌখিক পরীক্ষার নম্বর বাড়ানোর প্রস্তাব (প্রথম আলো)', 'https://www.prothomalo.com/bangladesh/ph4sbzytqq'],
    viva2: ['১১–২০ গ্রেডের প্রস্তাবিত মানবণ্টন (দ্য ডেইলি ক্যাম্পাস)', 'https://thedailycampus.com/career/272576']
  };

  // ১১–২০ গ্রেডের সাধারণ নিয়ম: প্রচলিত ও প্রস্তাবিত
  var RULES = {
    'g11-12': { now: 'লিখিত ৭০ + মৌখিক ৩০ (প্রচলিত)', prop: 'লিখিত ১০০ + মৌখিক ৫০' },
    'g13-16': { now: 'লিখিত ৭০ + মৌখিক ৩০ (প্রচলিত)', prop: 'লিখিত ৬০ + মৌখিক ৪০' },
    'g17-20': { now: 'লিখিত ৭০ + মৌখিক ৩০ (প্রচলিত)', prop: 'লিখিত ২৫ + মৌখিক ২৫' }
  };
  var PROPOSED_NOTE = '২০২৬ সালে “পরীক্ষার মানবণ্টন (বিশেষ বিধান) বিধিমালা”-র খসড়ায় মৌখিকের নম্বর বাড়ানোর প্রস্তাব এসেছে। গেজেট প্রজ্ঞাপন জারি না হওয়া পর্যন্ত এটি প্রস্তাব মাত্র; প্রতিটি বিজ্ঞপ্তির মানবণ্টন দেখে নিন।';

  var LIST = [
    {
      id: 'g20', name: 'অফিস সহায়ক, নিরাপত্তা প্রহরী ও সমমান', short: 'অফিস সহায়ক', grade: '১৭–২০', g: [17, 20], kind: 'general', rule: 'g17-20',
      status: 'typical', checked: '2026-12-12', src: [SRC.viva, SRC.viva2],
      stages: [{ t: 'written', name: 'লিখিত/MCQ', marks: 70 }, { t: 'viva', name: 'মৌখিক', marks: 30 }],
      main: 70, model: { time: 40, neg: 0.25, dist: { bangla: 12, english: 12, math: 12, bangladesh: 8, international: 6 } },
      match: ['অফিস সহায়ক', 'এমএলএসএস', 'নিরাপত্তা প্রহরী', 'দারোয়ান', 'পরিচ্ছন্নতা', 'বার্তাবাহক', 'নৈশ প্রহরী', 'মালী', 'বাবুর্চি', 'অফিস পিয়ন']
    },
    {
      id: 'typist', name: 'অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক', short: 'অফিস সহকারী', grade: '১৬', g: [16, 16], kind: 'general', rule: 'g13-16',
      status: 'typical', checked: '2026-12-12', src: [SRC.viva, SRC.viva2],
      stages: [{ t: 'written', name: 'লিখিত/MCQ', marks: 70 }, { t: 'practical', name: 'ব্যবহারিক (কম্পিউটার ও টাইপিং)', marks: null, note: 'নম্বর প্রতিষ্ঠানভেদে ভিন্ন' }, { t: 'viva', name: 'মৌখিক', marks: 30 }],
      main: 70, model: { time: 55, neg: 0.25, dist: { bangla: 15, english: 15, math: 15, bangladesh: 10, international: 5, ict: 10 } },
      match: ['অফিস সহকারী', 'মুদ্রাক্ষরিক', 'কম্পিউটার মুদ্রাক্ষরিক', 'অফিস সহকারী কাম']
    },
    {
      id: 'accounts', name: 'হিসাব সহকারী, ক্যাশিয়ার ও সমমান', short: 'হিসাব সহকারী', grade: '১৪–১৬', g: [14, 16], kind: 'general', rule: 'g13-16',
      status: 'typical', checked: '2026-12-12', src: [SRC.viva, SRC.viva2],
      stages: [{ t: 'written', name: 'লিখিত/MCQ', marks: 70 }, { t: 'viva', name: 'মৌখিক', marks: 30 }],
      main: 70, model: { time: 55, neg: 0.25, dist: { bangla: 15, english: 15, math: 20, bangladesh: 8, international: 7, ict: 5 } },
      match: ['হিসাব সহকারী', 'ক্যাশিয়ার', 'হিসাবরক্ষক', 'অডিটর', 'হিসাব রক্ষক', 'স্টোর কিপার']
    },
    {
      id: 'health', name: 'স্বাস্থ্য সহকারী, পরিবার কল্যাণ সহকারী ও সমমান', short: 'স্বাস্থ্য সহকারী', grade: '১৬', g: [16, 16], kind: 'general', rule: 'g13-16',
      status: 'typical', checked: '2026-12-12', src: [SRC.viva, SRC.viva2],
      stages: [{ t: 'written', name: 'লিখিত/MCQ', marks: 70 }, { t: 'viva', name: 'মৌখিক', marks: 30 }],
      main: 70, model: { time: 55, neg: 0.25, dist: { bangla: 15, english: 15, math: 10, bangladesh: 10, international: 5, science: 15 } },
      match: ['স্বাস্থ্য সহকারী', 'পরিবার কল্যাণ সহকারী', 'পরিবার পরিকল্পনা পরিদর্শক', 'স্বাস্থ্য পরিদর্শক']
    },
    {
      id: 'teacher', name: 'সরকারি প্রাথমিক বিদ্যালয়ের সহকারী শিক্ষক', short: 'প্রাথমিক শিক্ষক', grade: '১৩', g: [13, 13], kind: 'general',
      status: 'current', checked: '2026-12-12', src: [SRC.teacher, SRC.teacher2],
      note: 'সরকারি প্রাথমিক বিদ্যালয় শিক্ষক নিয়োগ বিধিমালা ২০২৫ (প্রজ্ঞাপন: ২৮ আগস্ট ২০২৫) অনুযায়ী। লিখিত পরীক্ষা MCQ পদ্ধতিতে; পাস নম্বর লিখিতে ৪৫, মৌখিকে ৫। প্রতিবেদন অনুযায়ী প্রতি ভুলে ০.৫ নম্বর কাটা যায়।',
      stages: [{ t: 'mcq', name: 'লিখিত (MCQ)', marks: 90, min: 90, neg: 0.5, parts: [['বাংলা', 25], ['ইংরেজি', 25], ['গণিত ও দৈনন্দিন বিজ্ঞান', 20], ['সাধারণ জ্ঞান', 20]] }, { t: 'viva', name: 'মৌখিক', marks: 10 }],
      main: 90, marks: { bangla: 25, english: 25, math: 13, science: 7, bangladesh: 12, international: 8 },
      // গণিত/বিজ্ঞান ও বাংলাদেশ/আন্তর্জাতিকের ভেতরের ভাগ বিধিমালায় নেই; মডেলে আনুমানিক ভাগ
      model: { time: 90, neg: 0.5, dist: { bangla: 25, english: 25, math: 13, science: 7, bangladesh: 12, international: 8 } },
      match: ['সহকারী শিক্ষক', 'প্রাথমিক বিদ্যালয়ের শিক্ষক'],
      // মাধ্যমিক-কলেজ-মাদ্রাসার শিক্ষক ও প্রধান শিক্ষকের (পিএসসি) পরীক্ষা আলাদা
      exclude: ['মাধ্যমিক', 'উচ্চ বিদ্যালয়', 'কলেজ', 'মাদ্রাসা', 'প্রধান শিক্ষক', 'কারিগরি', 'Secondary', 'High School', 'College']
    },
    {
      id: 'operator', name: 'কম্পিউটার অপারেটর ও ডাটা এন্ট্রি অপারেটর', short: 'কম্পিউটার অপারেটর', grade: '১৩–১৬', g: [13, 16], kind: 'general', rule: 'g13-16',
      status: 'typical', checked: '2026-12-12', src: [SRC.viva, SRC.viva2],
      stages: [{ t: 'written', name: 'লিখিত/MCQ', marks: 70 }, { t: 'practical', name: 'ব্যবহারিক (কম্পিউটার)', marks: null, note: 'নম্বর প্রতিষ্ঠানভেদে ভিন্ন' }, { t: 'viva', name: 'মৌখিক', marks: 30 }],
      main: 70, model: { time: 60, neg: 0.25, dist: { bangla: 15, english: 15, math: 15, bangladesh: 5, international: 5, ict: 25 } },
      match: ['কম্পিউটার অপারেটর', 'ডাটা এন্ট্রি', 'ডাটা এন্ট্রি অপারেটর', 'সাঁটমুদ্রাক্ষরিক', 'সাঁট মুদ্রাক্ষরিক']
    },
    {
      id: 'g10', name: 'উপ-সহকারী কর্মকর্তা, পরিদর্শক ও ১০ম গ্রেডের সমমান পদ (সাধারণ)', short: '১০ম গ্রেড (সাধারণ)', grade: '১০', g: [10, 12], kind: 'general', rule: 'g11-12',
      status: 'typical', checked: '2026-12-12', src: [SRC.viva, SRC.viva2],
      stages: [{ t: 'mcq', name: 'MCQ (বাছাই)', marks: 100 }, { t: 'written', name: 'লিখিত', marks: null, note: 'প্রতিষ্ঠানভেদে ভিন্ন' }, { t: 'viva', name: 'মৌখিক', marks: null }],
      main: 100, model: { time: 70, neg: 0.25, dist: { bangla: 15, english: 20, math: 15, mental: 10, bangladesh: 15, international: 10, ict: 5, science: 10 } },
      match: ['উপ-সহকারী', 'পরিদর্শক', 'সহকারী উপজেলা', 'উপসহকারী', 'সাব-ইন্সপেক্টর']
    },
    {
      id: 'sae', name: 'উপ-সহকারী প্রকৌশলী (ডিপ্লোমা) ও সমমান ১০ম গ্রেড', short: 'উপ-সহকারী প্রকৌশলী', grade: '১০', g: [10, 10], kind: 'diploma', techs: ['civil', 'electrical', 'mechanical', 'computer'],
      status: 'example', checked: '2026-12-12', src: [SRC.railway],
      note: 'বাংলাদেশ রেলওয়ের উপসহকারী প্রকৌশলী নিয়োগ (পিএসসি, ২০২৫)-এর কাঠামো। অন্য প্রতিষ্ঠানে টেকনিক্যাল অংশের ভাগ ৪০% থেকে ৭০% পর্যন্ত হতে পারে; মডেল টেস্টে অনুপাত বাছাই করা যায়।',
      stages: [
        { t: 'mcq', name: 'MCQ বাছাই', marks: 100, min: 60 },
        { t: 'written', name: 'লিখিত', marks: 100, parts: [['বাংলা', 20], ['ইংরেজি', 20], ['সাধারণ জ্ঞান (বাংলাদেশ ৫, আন্তর্জাতিক ৫, কম্পিউটার ১০)', 20], ['টেকনিক্যাল (তাত্ত্বিক ১৫, ব্যবহারিক ২৫)', 40]] },
        { t: 'viva', name: 'মৌখিক', marks: null }
      ],
      main: 100, marks: { bangla: 20, english: 20, bangladesh: 5, international: 5, ict: 10, $tech: 40 },
      model: { time: 60, neg: 0.5, techShare: 40, dist: { bangla: 20, english: 20, bangladesh: 5, international: 5, ict: 10, $tech: 40 } },
      match: ['উপ-সহকারী প্রকৌশলী', 'উপসহকারী প্রকৌশলী', 'সাব-অ্যাসিস্ট্যান্ট ইঞ্জিনিয়ার', 'সহকারী প্রকৌশলী (ডিপ্লোমা)', 'উপ সহকারী প্রকৌশলী', 'ড্রাফটসম্যান', 'সার্ভেয়ার', 'ফোরম্যান']
    }
  ];

  function get(id) { return LIST.find(function (e) { return e.id === id; }) || null; }
  // বিষয়ভিত্তিক নম্বর: marks না থাকলে মডেলের প্রশ্নবণ্টনকে মূল নম্বরে রূপান্তর
  function marks(e, tech) {
    if (!e) return {};
    var src = e.marks || (e.model && e.model.dist) || {}, keys = Object.keys(src), sum = 0, out = {};
    keys.forEach(function (k) { sum += src[k]; });
    keys.forEach(function (k) {
      var sid = k === '$tech' ? (tech || (e.techs && e.techs[0])) : k;
      var v = e.marks ? src[k] : Math.round(src[k] / sum * (e.main || sum) * 10) / 10;
      out[sid] = (out[sid] || 0) + v;
    });
    return out;
  }
  // পদবি থেকে সম্ভাব্য লক্ষ্য-পদ
  function matchTitle(title) {
    var t = String(title || ''), best = null, bl = 0;
    LIST.forEach(function (e) {
      if ((e.exclude || []).some(function (x) { return t.indexOf(x) !== -1; })) return;
      (e.match || []).forEach(function (k) { if (t.indexOf(k) !== -1 && k.length > bl) { best = e; bl = k.length; } });
    });
    return best;
  }
  // ডিপ্লোমা পদবি থেকে টেকনোলজি
  var TECH_WORDS = { civil: ['সিভিল', 'পুর', 'Civil'], electrical: ['বিদ্যুৎ', 'তড়িৎ', 'ইলেকট্রিক্যাল', 'Electrical'], mechanical: ['যান্ত্রিক', 'মেকানিক্যাল', 'Mechanical'], computer: ['কম্পিউটার', 'Computer'] };
  function techOf(title) {
    var t = String(title || ''), out = null;
    Object.keys(TECH_WORDS).some(function (k) { return TECH_WORDS[k].some(function (w) { if (t.indexOf(w) !== -1) { out = k; return true; } }); });
    return out;
  }

  window.EXAMS = { checked: '2026-12-12', list: LIST, get: get, marks: marks, rules: RULES, proposedNote: PROPOSED_NOTE, matchTitle: matchTitle, techOf: techOf, src: SRC };
})();
