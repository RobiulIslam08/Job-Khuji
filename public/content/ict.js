/* কম্পিউটার ও তথ্যপ্রযুক্তি */
PREP.push({
  id: 'ict', name: 'কম্পিউটার ও আইসিটি', emoji: '⌘', color: '#7c3aed',
  desc: 'কম্পিউটারের অংশ, মেমোরি, সংখ্যা পদ্ধতি, ইন্টারনেট, MS Office ও শর্টকাট',
  lessons: [
    {
      id: 'ict-basic', title: 'কম্পিউটারের গঠন ও কাজ', summary: 'ইনপুট-প্রসেস-আউটপুট, CPU, মেমোরি, হার্ডওয়্যার-সফটওয়্যার',
      html:
        H.fig('<svg viewBox="0 0 660 230" xmlns="http://www.w3.org/2000/svg" font-family="Hind Siliguri, sans-serif"><defs><marker id="a2" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#7c3aed"/></marker></defs>' +
          '<rect x="10" y="70" width="140" height="90" rx="12" fill="#2563eb" opacity=".12" stroke="#2563eb"/><text x="80" y="100" text-anchor="middle" font-weight="700" font-size="15" fill="#2563eb">ইনপুট</text><text x="80" y="122" text-anchor="middle" font-size="11" fill="currentColor">কীবোর্ড, মাউস,</text><text x="80" y="138" text-anchor="middle" font-size="11" fill="currentColor">স্ক্যানার, মাইক</text>' +
          '<rect x="210" y="20" width="240" height="190" rx="14" fill="#7c3aed" opacity=".1" stroke="#7c3aed" stroke-width="2"/><text x="330" y="45" text-anchor="middle" font-weight="700" font-size="16" fill="#7c3aed">CPU (প্রসেসর)</text>' +
          '<rect x="230" y="60" width="95" height="50" rx="8" style="fill:var(--card)" stroke="#7c3aed"/><text x="277" y="90" text-anchor="middle" font-size="13" fill="currentColor">CU (নিয়ন্ত্রণ)</text>' +
          '<rect x="335" y="60" width="95" height="50" rx="8" style="fill:var(--card)" stroke="#7c3aed"/><text x="382" y="82" text-anchor="middle" font-size="13" fill="currentColor">ALU</text><text x="382" y="99" text-anchor="middle" font-size="10" fill="#888">গাণিতিক ও যৌক্তিক</text>' +
          '<rect x="230" y="125" width="200" height="65" rx="8" style="fill:var(--card)" stroke="#7c3aed"/><text x="330" y="152" text-anchor="middle" font-size="13" fill="currentColor">মেমোরি (RAM, রেজিস্টার)</text><text x="330" y="172" text-anchor="middle" font-size="10" fill="#888">তথ্য অস্থায়ীভাবে রাখে</text>' +
          '<rect x="510" y="70" width="140" height="90" rx="12" fill="#00704a" opacity=".12" stroke="#00704a"/><text x="580" y="100" text-anchor="middle" font-weight="700" font-size="15" fill="#00704a">আউটপুট</text><text x="580" y="122" text-anchor="middle" font-size="11" fill="currentColor">মনিটর, প্রিন্টার,</text><text x="580" y="138" text-anchor="middle" font-size="11" fill="currentColor">স্পিকার</text>' +
          '<line x1="150" y1="115" x2="205" y2="115" stroke="#7c3aed" stroke-width="3" marker-end="url(#a2)"/><line x1="450" y1="115" x2="505" y2="115" stroke="#7c3aed" stroke-width="3" marker-end="url(#a2)"/></svg>', 'কম্পিউটারের কাজের ধাপ: ইনপুট → প্রক্রিয়াকরণ (CPU) → আউটপুট') +
        '<ul><li><b>CPU</b> = Central Processing Unit — কম্পিউটারের “মস্তিষ্ক”। এর তিন অংশ: <b>CU</b> (Control Unit), <b>ALU</b> (Arithmetic Logic Unit) ও <b>রেজিস্টার</b>।</li>' +
        '<li><b>মাদারবোর্ড</b> — সব যন্ত্রাংশ যুক্ত থাকার প্রধান সার্কিট বোর্ড।</li>' +
        '<li>কম্পিউটারের জনক: <b>চার্লস ব্যাবেজ</b> (অ্যানালিটিক্যাল ইঞ্জিন)। প্রথম প্রোগ্রামার: <b>লেডি অ্যাডা লাভলেস</b>। আধুনিক কম্পিউটারের জনক: অ্যালান টুরিং।</li>' +
        '<li>প্রথম ইলেকট্রনিক কম্পিউটার: <b>ENIAC</b> (১৯৪৬)।</li></ul>' +
        '<h2>ইনপুট না আউটপুট?</h2>' + H.tbl(['ইনপুট ডিভাইস', 'আউটপুট ডিভাইস', 'উভয়'], [['কীবোর্ড, মাউস, স্ক্যানার', 'মনিটর, প্রিন্টার', 'টাচস্ক্রিন'], ['মাইক্রোফোন, ওয়েবক্যাম', 'স্পিকার, হেডফোন', 'মডেম'], ['জয়স্টিক, OMR, OCR, বারকোড রিডার', 'প্রজেক্টর, প্লটার', 'পেনড্রাইভ (সংরক্ষণ)']]) +
        H.tip('OMR (Optical Mark Reader) দিয়েই আপনার MCQ পরীক্ষার উত্তরপত্র মূল্যায়ন হয়। OCR (Optical Character Reader) ছাপানো লেখা পড়ে।') +
        '<h2>মেমোরি</h2>' +
        H.tbl(['মেমোরি', 'বৈশিষ্ট্য'], [
          ['RAM (Random Access Memory)', 'প্রধান মেমোরি; <b>অস্থায়ী</b> (Volatile) — বিদ্যুৎ গেলে তথ্য মুছে যায়'],
          ['ROM (Read Only Memory)', '<b>স্থায়ী</b> (Non-volatile); কম্পিউটার চালু করার নির্দেশনা (BIOS) থাকে'],
          ['ক্যাশ মেমোরি', 'CPU ও RAM-এর মাঝে অতি দ্রুত মেমোরি'],
          ['সহায়ক মেমোরি', 'হার্ডডিস্ক, SSD, পেনড্রাইভ, CD/DVD — স্থায়ী সংরক্ষণ']
        ]) +
        H.mn('<b>RAM</b> যেন শ্রেণিকক্ষের হোয়াইটবোর্ড — কাজ চলাকালে লেখা থাকে, বিদ্যুৎ বন্ধ হলে মুছে যায়। <b>ROM</b> যেন ছাপানো বইয়ের পাতা — স্থায়ী, কেবল পড়া যায়।') +
        '<h2>মেমোরির একক</h2>' +
        H.tbl(['একক', 'মান'], [['১ বিট (Bit)', '০ বা ১ — ক্ষুদ্রতম একক'], ['১ নিবল', '৪ বিট'], ['১ বাইট (Byte)', '৮ বিট'], ['১ কিলোবাইট (KB)', '১০২৪ বাইট'], ['১ মেগাবাইট (MB)', '১০২৪ KB'], ['১ গিগাবাইট (GB)', '১০২৪ MB'], ['১ টেরাবাইট (TB)', '১০২৪ GB']]) +
        H.mn('ক্রম: “<b>বিট → বাইট → কিলো → মেগা → গিগা → টেরা</b>”। প্রতি ধাপে ×১০২৪ (২¹⁰)।') +
        '<h2>হার্ডওয়্যার ও সফটওয়্যার</h2><ul><li><b>হার্ডওয়্যার:</b> যা ছোঁয়া যায় — মনিটর, কীবোর্ড, CPU।</li><li><b>সিস্টেম সফটওয়্যার:</b> অপারেটিং সিস্টেম — Windows, Linux (লিনাস টরভাল্ডস), macOS, Android।</li><li><b>অ্যাপ্লিকেশন সফটওয়্যার:</b> MS Word, Excel, ব্রাউজার।</li><li><b>ফার্মওয়্যার:</b> ROM-এ স্থায়ীভাবে লেখা সফটওয়্যার (BIOS)।</li></ul>',
      quiz: [
        { q: 'কম্পিউটারের মস্তিষ্ক বলা হয় কোনটিকে?', o: ['মনিটর', 'CPU', 'RAM', 'হার্ডডিস্ক'], a: 1, e: 'Central Processing Unit।' },
        { q: 'ALU-এর পূর্ণরূপ—', o: ['Arithmetic Logic Unit', 'Array Logic Unit', 'Arithmetic Long Unit', 'Application Logic Unit'], a: 0, e: 'গাণিতিক ও যৌক্তিক কাজ করে।' },
        { q: 'কোনটি অস্থায়ী মেমোরি?', o: ['ROM', 'RAM', 'হার্ডডিস্ক', 'DVD'], a: 1, e: 'RAM — বিদ্যুৎ গেলে মুছে যায়।' },
        { q: '১ বাইট = কত বিট?', o: ['৪', '৮', '১৬', '১০২৪'], a: 1, e: '৮ বিট।' },
        { q: '১ কিলোবাইট = কত বাইট?', o: ['১০০০', '১০২৪', '১০০', '৫১২'], a: 1, e: '২¹⁰ = ১০২৪।' },
        { q: 'কোনটি ইনপুট ডিভাইস?', o: ['প্রিন্টার', 'মনিটর', 'স্ক্যানার', 'স্পিকার'], a: 2, e: 'স্ক্যানার তথ্য ভেতরে পাঠায়।' },
        { q: 'MCQ উত্তরপত্র মূল্যায়নে কোন যন্ত্র ব্যবহৃত হয়?', o: ['OCR', 'OMR', 'MICR', 'বারকোড রিডার'], a: 1, e: 'Optical Mark Reader।' },
        { q: 'কম্পিউটারের জনক কে?', o: ['অ্যালান টুরিং', 'চার্লস ব্যাবেজ', 'বিল গেটস', 'হাওয়ার্ড আইকেন'], a: 1, e: 'চার্লস ব্যাবেজ।' },
        { q: 'বিশ্বের প্রথম প্রোগ্রামার—', o: ['অ্যাডা লাভলেস', 'চার্লস ব্যাবেজ', 'গ্রেস হপার', 'অ্যালান টুরিং'], a: 0, e: 'লেডি অ্যাডা লাভলেস।' },
        { q: 'কোনটি অপারেটিং সিস্টেম?', o: ['MS Word', 'Linux', 'Google Chrome', 'Photoshop'], a: 1, e: 'Linux — সিস্টেম সফটওয়্যার।' },
        { q: 'কম্পিউটার চালু করার নির্দেশনা (BIOS) কোথায় থাকে?', o: ['RAM', 'ROM', 'ক্যাশ', 'রেজিস্টার'], a: 1, e: 'ROM-এ।' },
        { q: 'মেমোরির ক্ষুদ্রতম একক—', o: ['বাইট', 'বিট', 'নিবল', 'KB'], a: 1, e: 'বিট (০ বা ১)।' }
      ],
      flash: [
        ['CPU এর তিন অংশ', 'CU, ALU, রেজিস্টার'], ['RAM বনাম ROM', 'RAM অস্থায়ী (Volatile); ROM স্থায়ী'], ['১ বাইট / ১ KB', '৮ বিট / ১০২৪ বাইট'],
        ['কম্পিউটারের জনক / প্রথম প্রোগ্রামার', 'চার্লস ব্যাবেজ / অ্যাডা লাভলেস'], ['OMR / OCR', 'চিহ্ন পড়ে (MCQ) / ছাপা অক্ষর পড়ে'], ['মেমোরির এককের ক্রম', 'Bit → Byte → KB → MB → GB → TB']
      ]
    },
    {
      id: 'ict-number', title: 'সংখ্যা পদ্ধতি ও ইন্টারনেট', summary: 'বাইনারি রূপান্তর, ইন্টারনেট, ইমেইল, সাইবার নিরাপত্তা',
      html:
        '<h2>সংখ্যা পদ্ধতি</h2>' +
        H.tbl(['পদ্ধতি', 'ভিত্তি (Base)', 'অঙ্ক'], [['বাইনারি', '২', '০, ১'], ['অক্টাল', '৮', '০–৭'], ['ডেসিমেল (দশমিক)', '১০', '০–৯'], ['হেক্সাডেসিমেল', '১৬', '০–৯, A–F (A=১০ … F=১৫)']]) +
        '<h3>দশমিক → বাইনারি (২ দিয়ে বারবার ভাগ)</h3>' +
        H.fig('<svg viewBox="0 0 420 220" xmlns="http://www.w3.org/2000/svg" font-family="Hind Siliguri, sans-serif" font-size="16">' +
          [['২ | ১৩', '১'], ['২ | ৬', '০'], ['২ | ৩', '১'], ['২ | ১', '১'], ['    ০', '']].map(function (r, i) {
            return '<text x="40" y="' + (35 + i * 36) + '" fill="currentColor">' + r[0] + '</text>' + (r[1] ? '<text x="150" y="' + (35 + i * 36) + '" fill="#7c3aed" font-weight="700">ভাগশেষ ' + r[1] + '</text>' : '');
          }).join('') + '<path d="M300 165 V 25" stroke="#e8344a" stroke-width="3" fill="none" marker-end="url(#a3)"/><defs><marker id="a3" markerWidth="10" markerHeight="10" refX="5" refY="8" orient="auto"><path d="M0,9 L5,0 L10,9 z" fill="#e8344a"/></marker></defs><text x="315" y="100" fill="#e8344a" font-weight="700">নিচ থেকে</text><text x="315" y="122" fill="#e8344a" font-weight="700">ওপরে পড়ুন</text><text x="40" y="210" font-weight="700" fill="#00704a">(১৩)₁₀ = (১১০১)₂</text></svg>') +
        '<h3>বাইনারি → দশমিক (স্থানীয় মান)</h3>' + H.f('(১০১১)₂ = ১×২³ + ০×২² + ১×২¹ + ১×২⁰ = ৮ + ০ + ২ + ১ = ১১') +
        H.mn('স্থানীয় মান ডান থেকে: <b>১, ২, ৪, ৮, ১৬, ৩২, ৬৪, ১২৮</b> — প্রতিবার দ্বিগুণ। যেখানে ১ আছে সেই মানগুলো যোগ করলেই উত্তর!') +
        '<h2>ইন্টারনেট ও ওয়েব</h2><ul><li>ইন্টারনেটের শুরু: <b>ARPANET</b> (১৯৬৯, যুক্তরাষ্ট্রের প্রতিরক্ষা বিভাগ)।</li>' +
        '<li><b>WWW</b> (World Wide Web)-এর জনক: <b>টিম বার্নার্স-লি</b> (১৯৮৯, CERN)।</li><li>ইমেইলের জনক: <b>রে টমলিনসন</b> (১৯৭১); তিনিই “@” চিহ্ন ব্যবহার শুরু করেন।</li>' +
        '<li>বাংলাদেশে ইন্টারনেট (অনলাইন) চালু: ১৯৯৬ সালে।</li></ul>' +
        H.tbl(['সংক্ষিপ্ত রূপ', 'পূর্ণরূপ'], [
          ['HTTP / HTTPS', 'HyperText Transfer Protocol (Secure)'], ['HTML', 'HyperText Markup Language'], ['URL', 'Uniform Resource Locator'], ['ISP', 'Internet Service Provider'],
          ['IP', 'Internet Protocol'], ['LAN / WAN', 'Local Area Network / Wide Area Network'], ['Wi-Fi', 'Wireless Fidelity'], ['PDF', 'Portable Document Format'],
          ['USB', 'Universal Serial Bus'], ['GPS', 'Global Positioning System'], ['AI', 'Artificial Intelligence (কৃত্রিম বুদ্ধিমত্তা)'], ['OTP', 'One Time Password']
        ]) +
        '<h2>সাইবার নিরাপত্তা</h2><ul><li><b>ভাইরাস</b> (Vital Information Resources Under Seize) — নিজে নিজে কপি হয়ে ক্ষতি করে। অ্যান্টিভাইরাস: Avast, Norton, Kaspersky।</li>' +
        '<li><b>ফিশিং (Phishing):</b> ভুয়া ইমেইল/ওয়েবসাইট দিয়ে পাসওয়ার্ড বা ব্যাংক তথ্য চুরি।</li><li><b>ফায়ারওয়াল:</b> নেটওয়ার্কে অননুমোদিত প্রবেশ ঠেকায়।</li>' +
        '<li>কাউকে <b>OTP বা পিন</b> বলবেন না — চাকরির আবেদনে টেলিটক কখনো ফোনে পিন চায় না।</li></ul>',
      quiz: [
        { q: '(১৩)₁₀ = বাইনারিতে কত?', o: ['১০১১', '১১০১', '১১১০', '১০০১'], a: 1, e: '৮ + ৪ + ১ = ১৩ → ১১০১।' },
        { q: '(১০১১)₂ = দশমিকে কত?', o: ['৯', '১০', '১১', '১৩'], a: 2, e: '৮ + ২ + ১ = ১১।' },
        { q: 'বাইনারি পদ্ধতির ভিত্তি—', o: ['২', '৮', '১০', '১৬'], a: 0, e: '০ ও ১ অঙ্ক।' },
        { q: 'হেক্সাডেসিমেলে F = কত?', o: ['১৪', '১৫', '১৬', '১৩'], a: 1, e: 'A=১০, … F=১৫।' },
        { q: 'WWW-এর জনক কে?', o: ['বিল গেটস', 'টিম বার্নার্স-লি', 'রে টমলিনসন', 'ভিন্টন সার্ফ'], a: 1, e: '১৯৮৯ সালে CERN-এ।' },
        { q: 'ইমেইলের জনক—', o: ['রে টমলিনসন', 'টিম বার্নার্স-লি', 'চার্লস ব্যাবেজ', 'মার্ক জাকারবার্গ'], a: 0, e: '১৯৭১ সালে।' },
        { q: 'URL-এর পূর্ণরূপ—', o: ['Uniform Resource Locator', 'Universal Resource Link', 'Unique Resource Locator', 'Uniform Record Locator'], a: 0, e: 'ওয়েবসাইটের ঠিকানা।' },
        { q: 'HTML কী?', o: ['প্রোগ্রামিং ভাষা', 'মার্কআপ ভাষা (ওয়েব পেজ তৈরির)', 'অপারেটিং সিস্টেম', 'ব্রাউজার'], a: 1, e: 'HyperText Markup Language।' },
        { q: 'ভুয়া ইমেইল/ওয়েবসাইট দিয়ে তথ্য চুরিকে কী বলে?', o: ['হ্যাকিং', 'ফিশিং', 'স্প্যামিং', 'স্পুফিং'], a: 1, e: 'ফিশিং।' },
        { q: 'ইন্টারনেটের পূর্বসূরি নেটওয়ার্ক—', o: ['ARPANET', 'NSFNET', 'LAN', 'ETHERNET'], a: 0, e: '১৯৬৯ সালে ARPANET।' },
        { q: 'LAN-এর পূর্ণরূপ—', o: ['Large Area Network', 'Local Area Network', 'Long Access Network', 'Line Area Network'], a: 1, e: 'Local Area Network।' }
      ],
      flash: [
        ['বাইনারি স্থানীয় মান (ডান থেকে)', '১, ২, ৪, ৮, ১৬, ৩২, ৬৪, ১২৮'], ['দশমিক → বাইনারি', '২ দিয়ে বারবার ভাগ, ভাগশেষ নিচ থেকে ওপরে'], ['WWW-এর জনক', 'টিম বার্নার্স-লি (১৯৮৯)'],
        ['ইমেইলের জনক', 'রে টমলিনসন (১৯৭১)'], ['URL / HTTP', 'Uniform Resource Locator / HyperText Transfer Protocol'], ['ফিশিং', 'ভুয়া বার্তা/সাইট দিয়ে তথ্য চুরি']
      ]
    },
    {
      id: 'ict-office', title: 'MS Word, Excel ও কীবোর্ড শর্টকাট', summary: 'অফিস সহকারী পদের ব্যবহারিক ও লিখিত পরীক্ষার জন্য',
      html:
        '<p>অফিস সহকারী কাম কম্পিউটার মুদ্রাক্ষরিক, কম্পিউটার অপারেটর, ডাটা এন্ট্রি পদে MS Word ও Excel থেকে প্রশ্ন ও ব্যবহারিক পরীক্ষা দুটোই হয়।</p>' +
        '<h2>সবচেয়ে জরুরি শর্টকাট</h2>' +
        H.tbl(['শর্টকাট', 'কাজ', 'শর্টকাট', 'কাজ'], [
          ['<span class="kbd">Ctrl</span>+<span class="kbd">C</span>', 'কপি', '<span class="kbd">Ctrl</span>+<span class="kbd">V</span>', 'পেস্ট'],
          ['<span class="kbd">Ctrl</span>+<span class="kbd">X</span>', 'কাট', '<span class="kbd">Ctrl</span>+<span class="kbd">Z</span>', 'আনডু (আগের অবস্থায়)'],
          ['<span class="kbd">Ctrl</span>+<span class="kbd">Y</span>', 'রিডু', '<span class="kbd">Ctrl</span>+<span class="kbd">A</span>', 'সব সিলেক্ট'],
          ['<span class="kbd">Ctrl</span>+<span class="kbd">S</span>', 'সেভ', '<span class="kbd">F12</span>', 'Save As'],
          ['<span class="kbd">Ctrl</span>+<span class="kbd">N</span>', 'নতুন ফাইল', '<span class="kbd">Ctrl</span>+<span class="kbd">O</span>', 'ফাইল খোলা'],
          ['<span class="kbd">Ctrl</span>+<span class="kbd">P</span>', 'প্রিন্ট', '<span class="kbd">Ctrl</span>+<span class="kbd">F</span>', 'খোঁজা (Find)'],
          ['<span class="kbd">Ctrl</span>+<span class="kbd">H</span>', 'খুঁজে বদলানো (Replace)', '<span class="kbd">Ctrl</span>+<span class="kbd">B</span>', 'বোল্ড'],
          ['<span class="kbd">Ctrl</span>+<span class="kbd">I</span>', 'ইটালিক', '<span class="kbd">Ctrl</span>+<span class="kbd">U</span>', 'আন্ডারলাইন'],
          ['<span class="kbd">Ctrl</span>+<span class="kbd">E</span>', 'মাঝখানে (Center)', '<span class="kbd">Ctrl</span>+<span class="kbd">L</span> / <span class="kbd">R</span>', 'বামে / ডানে'],
          ['<span class="kbd">Ctrl</span>+<span class="kbd">J</span>', 'Justify (দুই পাশ সমান)', '<span class="kbd">Ctrl</span>+<span class="kbd">K</span>', 'হাইপারলিংক'],
          ['<span class="kbd">F7</span>', 'বানান যাচাই (Word)', '<span class="kbd">Ctrl</span>+<span class="kbd">Home</span>', 'ডকুমেন্টের শুরুতে'],
          ['<span class="kbd">Alt</span>+<span class="kbd">F4</span>', 'প্রোগ্রাম বন্ধ', '<span class="kbd">Win</span>+<span class="kbd">D</span>', 'ডেস্কটপ দেখানো'],
          ['<span class="kbd">Win</span>+<span class="kbd">L</span>', 'কম্পিউটার লক', '<span class="kbd">Ctrl</span>+<span class="kbd">Shift</span>+<span class="kbd">Esc</span>', 'টাস্ক ম্যানেজার'],
          ['<span class="kbd">F5</span>', 'রিফ্রেশ / স্লাইড শো (PowerPoint)', '<span class="kbd">F2</span>', 'নাম পরিবর্তন (Rename)']
        ]) +
        H.mn('<b>X = কাঁচি</b> (✂️ দেখতে X-এর মতো) → কাট; <b>C = Copy</b>; <b>V = তীর চিহ্ন নিচে নামানো</b> → পেস্ট; <b>Z = জিগজ্যাগ পেছনে যাওয়া</b> → আনডু।<br><b>E = cEnter</b>, <b>J = Justify</b>, <b>K = linK</b>, <b>H = cHange (Replace)</b>।') +
        '<h2>MS Excel</h2><ul><li>Excel-এর ফাইলকে <b>ওয়ার্কবুক</b>, প্রতিটি পাতাকে <b>ওয়ার্কশিট</b> বলে।</li><li>কলাম = ইংরেজি বর্ণ (A, B, C…), রো = সংখ্যা (1, 2, 3…)। কলাম ও রো-এর ছেদবিন্দু = <b>সেল</b> (যেমন B3)।</li>' +
        '<li>Excel 2007 ও পরের সংস্করণে রো <b>১০,৪৮,৫৭৬টি</b> এবং কলাম <b>১৬,৩৮৪টি</b> (শেষ কলাম XFD)।</li><li>সূত্র সবসময় <b>“=”</b> চিহ্ন দিয়ে শুরু হয়।</li></ul>' +
        H.tbl(['ফাংশন', 'কাজ', 'উদাহরণ'], [['=SUM()', 'যোগফল', '=SUM(A1:A10)'], ['=AVERAGE()', 'গড়', '=AVERAGE(B2:B20)'], ['=MAX() / =MIN()', 'সর্বোচ্চ / সর্বনিম্ন', '=MAX(C1:C50)'], ['=COUNT()', 'সংখ্যাযুক্ত সেল গণনা', '=COUNT(A:A)'], ['=IF()', 'শর্ত যাচাই', '=IF(A1>=40,"পাস","ফেল")'], ['=TODAY()', 'আজকের তারিখ', '=TODAY()']]) +
        '<h2>বাংলা টাইপিং</h2><ul><li><b>বিজয়</b> কীবোর্ড — উদ্ভাবক মোস্তফা জব্বার (১৯৮৮)। <b>অভ্র</b> — মেহদী হাসান খান (ফোনেটিক, বিনামূল্যে)।</li><li>সব ভাষার অক্ষর একসাথে কম্পিউটারে ব্যবহারের মান: <b>ইউনিকোড (Unicode)</b>। ইউনিকোড বাংলা ফন্ট: নিকস, সোলায়মানলিপি, কালপুরুষ, সিয়াম রূপালি।</li></ul>' +
        H.tip('ব্যবহারিক পরীক্ষার আগে <a href="#/typing">টাইপিং টেস্ট</a> দিয়ে নিজের গতি মেপে নিন। সাধারণত বাংলায় ২০ ও ইংরেজিতে ২০ শব্দ/মিনিট চাওয়া হয়।'),
      quiz: [
        { q: 'আনডু (Undo) করার শর্টকাট—', o: ['Ctrl+Y', 'Ctrl+Z', 'Ctrl+U', 'Ctrl+X'], a: 1, e: 'Ctrl+Z।' },
        { q: 'MS Word-এ লেখা মাঝখানে আনতে—', o: ['Ctrl+C', 'Ctrl+M', 'Ctrl+E', 'Ctrl+J'], a: 2, e: 'Ctrl+E (cEnter)।' },
        { q: 'Save As-এর শর্টকাট কী?', o: ['F2', 'F7', 'F12', 'Ctrl+S'], a: 2, e: 'F12।' },
        { q: 'MS Word-এ বানান যাচাই করার কী—', o: ['F5', 'F7', 'F9', 'F11'], a: 1, e: 'F7।' },
        { q: 'Find and Replace এর শর্টকাট—', o: ['Ctrl+F', 'Ctrl+H', 'Ctrl+R', 'Ctrl+G'], a: 1, e: 'Ctrl+H।' },
        { q: 'Excel-এ সূত্র কোন চিহ্ন দিয়ে শুরু হয়?', o: ['+', '=', '#', '@'], a: 1, e: '“=” দিয়ে।' },
        { q: 'Excel-এ গড় বের করার ফাংশন—', o: ['=SUM()', '=AVG()', '=AVERAGE()', '=MEAN()'], a: 2, e: '=AVERAGE()।' },
        { q: 'Excel-এ কলাম ও রো-এর ছেদবিন্দুকে বলে—', o: ['বক্স', 'সেল', 'শিট', 'রেঞ্জ'], a: 1, e: 'সেল, যেমন B3।' },
        { q: 'বিজয় কীবোর্ডের উদ্ভাবক—', o: ['মেহদী হাসান খান', 'মোস্তফা জব্বার', 'জামিলুর রেজা চৌধুরী', 'আবুল কাসেম'], a: 1, e: 'মোস্তফা জব্বার।' },
        { q: 'কম্পিউটার লক করার শর্টকাট—', o: ['Win+D', 'Win+L', 'Alt+F4', 'Ctrl+L'], a: 1, e: 'Win+L।' },
        { q: 'টাস্ক ম্যানেজার খোলার শর্টকাট—', o: ['Ctrl+Alt+T', 'Ctrl+Shift+Esc', 'Alt+Tab', 'Win+T'], a: 1, e: 'Ctrl+Shift+Esc।' },
        { q: 'অভ্র কীবোর্ডের উদ্ভাবক—', o: ['মোস্তফা জব্বার', 'মেহদী হাসান খান', 'রাগিব হাসান', 'সাদ জামান'], a: 1, e: 'মেহদী হাসান খান।' }
      ],
      flash: [
        ['Ctrl+Z / Ctrl+Y', 'Undo / Redo'], ['Ctrl+E / Ctrl+J', 'Center / Justify'], ['F7 / F12', 'বানান যাচাই / Save As'], ['Ctrl+H', 'Find & Replace'],
        ['Win+D / Win+L', 'ডেস্কটপ / লক'], ['Excel সূত্রের শুরু', '“=” চিহ্ন'], ['Excel 2007+ এর রো ও কলাম', '১০,৪৮,৫৭৬ রো; ১৬,৩৮৪ কলাম (XFD)'], ['বিজয় / অভ্র', 'মোস্তফা জব্বার / মেহদী হাসান খান']
      ]
    }
  ]
});
