/*
 * পদবি থেকে আনুমানিক বেতন-গ্রেড নির্ণয় (জাতীয় বেতন স্কেল ২০১৫ অনুযায়ী প্রচলিত গ্রেড)।
 * সার্কুলারের API-তে গ্রেড আলাদা করে দেওয়া থাকে না, তাই পদবির নাম দেখে অনুমান করা হয়।
 * এটি সার্ভার (Node) ও ব্রাউজার—দুই জায়গাতেই চলে।
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.GradeGuess = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  // বানানের ভিন্নতা (ী/ি, ূ/ু, স্পেস, হাইফেন) দূর করে তুলনা করা হয়
  function norm(s) {
    var t = String(s || '').toLowerCase();
    // ড়, ঢ়, য় দুইভাবে লেখা যায় (একক অক্ষর বা নুকতাসহ) — একরূপ করা হয়
    t = t.replace(/ড়/g, 'ড়').replace(/ঢ়/g, 'ঢ়').replace(/য়/g, 'য়');
    return t
      .replace(/[\s\-–—_()\[\]{}.,/:;'"।‌‍]+/g, '')
      .replace(/ী/g, 'ি')
      .replace(/ূ/g, 'ু')
      .replace(/ষ্ট/g, 'স্ট')
      .replace(/এ্যা/g, 'অ্যা')
      .replace(/এ্য/g, 'অ্য');
  }

  // [কীওয়ার্ড তালিকা, সর্বনিম্ন গ্রেড, সর্বোচ্চ গ্রেড]; প্রথম মিল যেটা পাবে সেটাই ধরা হবে।
  // বেশি নির্দিষ্ট পদবি আগে রাখা হয়েছে (যেমন "উপ-সহকারী প্রকৌশলী" আগে, "সহকারী প্রকৌশলী" পরে)।
  var RULES = [
    // ---------- ১০ম গ্রেড ও কাছাকাছি ----------
    [['উপসহকারিপ্রকৌশলি', 'subassistantengineer', 'উপসহকারিকারিগরিকর্মকর্তা', 'সহকারিকারিগরিকর্মকর্তা', 'assistanttechnicalofficer'], 10, 10],
    [['উপসহকারিকৃষি', 'subassistantagriculture'], 14, 14],
    [['উপপরিদর্শক', 'সাবইন্সপেক্টর', 'subinspector'], 10, 10],
    [['সিনিয়রস্টাফনার্স', 'নার্স', 'সেবিকা', 'মিডওয়াইফ', 'nurse', 'midwife'], 10, 10],
    [['ফার্মাসিস্ট', 'মেডিকেলটেকনোলজিস্ট', 'pharmacist', 'medicaltechnologist'], 10, 10],
    [['ইউনিয়নপরিষদপ্রশাসনিক', 'ইউনিয়নপরিষদসচিব'], 10, 14],
    [['উপজেলাপোস্টমাস্টার', 'পোস্টমাস্টার', 'postmaster'], 10, 12],
    [['ইন্সপেক্টরঅবপোস্ট', 'inspectorofpost'], 10, 10],
    [['সহকারিউপজেলা', 'সহকারিথানা'], 10, 10],
    [['প্রধানশিক্ষক', 'headteacher'], 10, 11],
    [['সহকারিশিক্ষক', 'assistantteacher'], 13, 13],
    [['সহকারিগ্রন্থাগারিক', 'assistantlibrarian', 'অ্যাসিস্ট্যান্টলাইব্রেরিয়ান'], 10, 12],
    [['ক্যাটালগার', 'cataloger'], 12, 14],

    // ---------- ১১–১৬ গ্রেড: দপ্তরের সহকারী পদ ----------
    [['প্রধানসহকারি', 'headassistant'], 13, 13],
    [['উচ্চমানসহকারি', 'upperdivisionassistant'], 13, 14],
    [['ব্যক্তিগতসহকারি', 'personalassistant'], 13, 13],
    [['সাঁটলিপিকার', 'stenographer'], 13, 13],
    [['সাঁটমুদ্রাক্ষরিক', 'stenotypist', 'stenotypist'], 14, 14],
    [['অফিসসহকারি', 'officeassistantcumcomputer', 'কম্পিউটারমুদ্রাক্ষরিক', 'মুদ্রাক্ষরিক', 'computertypist', 'typist', 'অফিসসহকারিকামকম্পিউটারঅপারেটর'], 16, 16],
    [['জুনিয়রএসিস্ট্যান্ট', 'জুনিয়রঅ্যাসিস্ট্যান্ট', 'juniorassistant'], 14, 16],
    [['ডাটাএন্ট্রি', 'ডাটাএন্ট্রি', 'dataentry'], 16, 16],
    [['কম্পিউটারঅপারেটর', 'computeroperator'], 13, 13],
    [['জুনিয়রএকাউন্ট্যান্ট', 'জুনিয়রহিসাবরক্ষক', 'junioraccountant'], 14, 16],
    [['হিসাবসহকারি', 'একাউন্টসঅ্যাসিসট্যান্ট', 'একাউন্টসঅ্যাসিস্ট্যান্ট', 'accountsassistant', 'হিসাবরক্ষণসহকারি'], 14, 16],
    [['হিসাবরক্ষক', 'accountant'], 11, 14],
    [['অডিটর', 'auditor'], 11, 11],
    [['নাজির', 'nazir'], 16, 16],
    [['সার্টিফিকেট', 'মিউটেশন', 'সায়রাত', 'সায়রাত', 'পেশকার', 'certificate', 'mutation', 'sairat', 'sayrat', 'peshkar'], 16, 16],
    [['রেজিস্ট্রেশনসহকারি', 'registrationassistant'], 16, 16],
    [['ক্যাশিয়ার', 'cashier'], 14, 16],
    [['স্টোরকিপার', 'storekeeper'], 15, 16],
    [['সংরক্ষণওবিক্রয়সহকারি', 'storesalesassistant'], 16, 17],
    [['গ্রন্থাগারসহকারি', 'libraryassistant'], 14, 16],
    [['আইনসহকারি', 'legalassistant'], 14, 16],
    [['প্রটোকল', 'protocol'], 14, 16],
    [['লেজিসলেটিভ', 'legislative'], 13, 16],
    [['মাঠওবাজারপরিদর্শক', 'fieldmarketinspector'], 14, 16],
    [['সহকারিসিকিউরিটিইন্সপেক্টর', 'assistantsecurityinspector', 'সিকিউরিটিঅ্যাসিস্ট্যান্ট', 'securityassistant'], 14, 16],
    [['সহকারিপরিদর্শক', 'assistantinspector'], 11, 14],
    [['স্বাস্থ্যসহকারি', 'healthassistant'], 16, 16],
    [['ওয়ার্ডমাস্টার', 'ওয়ার্ডমাষ্টার', 'wardmaster'], 14, 16],
    [['ড্রাফটসম্যান', 'draftsman', 'নকশাকার'], 12, 15],
    [['ট্রেসার', 'tracer'], 15, 16],
    [['প্রুফরিডার', 'proofreader'], 14, 16],
    [['ক্যালিগ্রাফিস্ট', 'calligraphist'], 13, 16],
    [['ফটোগ্রাফার', 'photographer'], 13, 16],
    [['ক্যামেরাম্যান', 'cameraman'], 14, 16],
    [['অডিওভিস্যুয়েল', 'অডিওভিজ্যুয়াল', 'audiovisual'], 14, 16],
    [['টেলেক্স', 'telex', 'পোস্টালঅপারেটর', 'postaloperator'], 16, 17],
    [['টেকনিশিয়ান', 'technician', 'ইলেকট্রিশিয়ান', 'electrician'], 14, 16],
    [['মেশিনিস্ট', 'machinist'], 14, 16],
    [['মেশিনম্যান', 'machineman', 'কম্পোজিটর', 'compositor', 'অফসেটপ্রিন্টার', 'offsetprinter', 'মনোটাইপ', 'monotype'], 15, 17],
    [['প্লেটমেকার', 'platemaker'], 16, 18],
    [['মেকানিক', 'mechanic'], 15, 17],
    [['ড্রিলার', 'driller'], 12, 16],
    [['গাড়িচালকভারি', 'মটরচালকভারি', 'ড্রাইভারভারি', 'driverheavy'], 15, 15],
    [['গাড়িচালকহালকা', 'মটরচালকহালকা', 'ড্রাইভারহালকা', 'driverlight'], 16, 16],
    [['গাড়িচালক', 'গাড়িচালক', 'মটরচালক', 'মোটরচালক', 'ড্রাইভার', 'স্পিডবোটচালক', 'driver'], 15, 16],
    [['ভেহিক্যালসুপারভাইজার', 'vehiclesupervisor'], 14, 16],
    [['ডেসপাচরাইডার', 'dispatchrider'], 16, 18],
    [['লাইনম্যান', 'lineman', 'ওয়্যারম্যান', 'wireman', 'লাইনগ্যাং', 'linegang'], 16, 18],
    [['কার্পেন্টার', 'carpenter', 'কাঠমিস্ত্রি'], 16, 18],
    [['ফায়ারম্যান', 'fireman'], 16, 18],
    [['মোয়াজ্জিন', 'মুয়াজ্জিন', 'muezzin'], 16, 18],
    [['গাইড', 'guide'], 14, 16],
    [['ক্যাফেটারিয়াম্যানেজার', 'cafeteriamanager'], 14, 16],
    [['ফটোকপি', 'photocopy'], 18, 20],
    [['চেকার', 'checker', 'কাউন্টার', 'counter'], 17, 20],

    // ---------- ১৭–২০ গ্রেড: সহায়ক পদ ----------
    [['বাবুর্চি', 'cook'], 17, 20],
    [['আর্মডগার্ড', 'armedguard'], 18, 20],
    [['অফিসসহায়ক', 'officesupportstaff', 'officesohayok', 'officeshohayok', 'এমএলএসএস', 'mlss', 'অফিসসহায়ক'], 20, 20],
    [['নিরাপত্তাপ্রহরি', 'নৈশপ্রহরি', 'দারোয়ান', 'securityguard', 'nightguard', 'গার্ড', 'guard'], 20, 20],
    [['পরিচ্ছন্নতা', 'ঝাড়ুদার', 'ঝাড়ুদার', 'সুইপার', 'ক্লিনার', 'cleaner', 'sweeper', 'sanitation'], 20, 20],
    [['মালি', 'gardener'], 20, 20],
    [['আয়া'], 20, 20],
    [['বেয়ারার', 'bearer', 'পোর্টার', 'porter', 'কুলি', 'coolie', 'পিয়ন', 'peon', 'হেল্পার', 'হেলপার', 'helper'], 20, 20],
    [['কামরাপরিচারক', 'roomattendant', 'পরিচারক', 'attendant'], 20, 20],
    [['প্যাকার', 'packer', 'ইনকম্যান', 'inkman'], 19, 20],
    [['লস্কর', 'lascar'], 20, 20],

    // ---------- ৯ম গ্রেড ও তার ওপরের পদ (১০–২০ তালিকার বাইরে) ----------
    [['সহকারিকর্মকর্তা', 'assistantofficer', 'কনিষ্ঠকর্মকর্তা', 'juniorofficer'], 9, 10],
    [['সহকারিপ্রশিক্ষক', 'assistantinstructor', 'সহকারিইন্সট্রাক্টর'], 9, 10],
    [['পরিসংখ্যানবিদ', 'statistician', 'নিরাপত্তাকর্মকর্তা', 'securityofficer', 'গ্রন্থাগারিক', 'librarian'], 9, 10],
    [['মেডিকেলঅফিসার', 'medicalofficer', 'ডেন্টালসার্জন', 'dentalsurgeon', 'চিকিৎসক', 'doctor'], 6, 9],
    [['উপব্যবস্থাপক', 'deputymanager', 'ব্যবস্থাপক', 'manager'], 5, 9],
    [['প্রোগ্রামার', 'programmer', 'সিস্টেমএনালিস্ট', 'systemanalyst'], 6, 9],
    [['সহকারিপ্রকৌশলি', 'assistantengineer', 'নির্বাহিপ্রকৌশলি', 'executiveengineer', 'প্রকৌশলি', 'engineer'], 5, 9],
    [['প্রভাষক', 'lecturer', 'অধ্যাপক', 'professor', 'প্রশিক্ষক', 'instructor'], 4, 9],
    [['পরিচালক', 'director', 'সচিব', 'secretary', 'অধিক্ষক', 'অধীক্ষক', 'superintendent'], 1, 9],
    [['ভেটেরিনারি', 'veterinary', 'বৈজ্ঞানিককর্মকর্তা', 'scientificofficer', 'কিটনিয়ন্ত্রণকর্মকর্তা', 'pestcontrolofficer', 'গবেষণাকর্মকর্তা', 'researchofficer'], 6, 9],
    [['কর্মকর্তা', 'officer'], 9, 10]
  ];

  var COMPILED = RULES.map(function (r) {
    return { keys: r[0].map(norm), min: r[1], max: r[2] };
  });

  var BN_DIGITS = '০১২৩৪৫৬৭৮৯';
  function bn(n) { return String(n).replace(/\d/g, function (d) { return BN_DIGITS[d]; }); }

  /**
   * @returns {{min:number|null,max:number|null,known:boolean,label:string,band:string}}
   *   band: 'g10_12' | 'g13_16' | 'g17_20' | 'high' | 'unknown'
   */
  function guess(titleBn, titleEn) {
    var a = norm(titleBn), b = norm(titleEn).replace(/directorate/g, 'dte');
    for (var i = 0; i < COMPILED.length; i++) {
      var r = COMPILED[i];
      for (var k = 0; k < r.keys.length; k++) {
        var key = r.keys[k];
        if (!key) continue;
        if ((a && a.indexOf(key) !== -1) || (b && b.indexOf(key) !== -1)) {
          return result(r.min, r.max);
        }
      }
    }
    return { min: null, max: null, known: false, label: 'গ্রেড উল্লেখ নেই', band: 'unknown' };
  }

  function result(min, max) {
    var label = min === max ? bn(min) + 'তম গ্রেড' : bn(min) + '–' + bn(max) + ' গ্রেড';
    if (max <= 9) label = '৯ম গ্রেড বা উপরে';
    var mid = (min + max) / 2;
    var band = max < 10 ? 'high' : mid <= 12 ? 'g10_12' : mid <= 16 ? 'g13_16' : 'g17_20';
    return { min: min, max: max, known: true, label: label, band: band };
  }

  /** ১০–২০ গ্রেডের মধ্যে পড়ে কি না (অনির্ধারিত হলে সম্ভাব্য হিসেবে ধরা হয়) */
  function inRange(g) {
    if (!g || !g.known) return true;
    return g.max >= 10 && g.min <= 20;
  }

  return { guess: guess, inRange: inRange, norm: norm, bn: bn };
});
