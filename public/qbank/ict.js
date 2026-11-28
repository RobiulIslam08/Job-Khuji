/* প্রশ্নব্যাংক: কম্পিউটার ও তথ্যপ্রযুক্তি */
QB.add('ict', function (T) {
  var b = T.bn;
  function range(a, z, s) { var o = []; for (var i = a; i <= z; i += (s || 1)) o.push(i); return o; }

  /* ---------- সংক্ষিপ্ত রূপ ---------- */
  var AB = T.table(`
CPU|Central Processing Unit
ALU|Arithmetic Logic Unit
CU|Control Unit
RAM|Random Access Memory
ROM|Read Only Memory
PROM|Programmable Read Only Memory
EPROM|Erasable Programmable Read Only Memory
BIOS|Basic Input Output System
USB|Universal Serial Bus
HDD|Hard Disk Drive
SSD|Solid State Drive
CD|Compact Disc
DVD|Digital Versatile Disc
LED|Light Emitting Diode
LCD|Liquid Crystal Display
CRT|Cathode Ray Tube
GUI|Graphical User Interface
OS|Operating System
OMR|Optical Mark Reader
OCR|Optical Character Reader
MICR|Magnetic Ink Character Reader
UPS|Uninterruptible Power Supply
PDF|Portable Document Format
JPEG|Joint Photographic Experts Group
GIF|Graphics Interchange Format
PNG|Portable Network Graphics
MP3|MPEG Audio Layer 3
HTML|HyperText Markup Language
HTTP|HyperText Transfer Protocol
HTTPS|HyperText Transfer Protocol Secure
URL|Uniform Resource Locator
WWW|World Wide Web
FTP|File Transfer Protocol
SMTP|Simple Mail Transfer Protocol
POP|Post Office Protocol
IP|Internet Protocol
TCP|Transmission Control Protocol
DNS|Domain Name System
ISP|Internet Service Provider
LAN|Local Area Network
MAN|Metropolitan Area Network
WAN|Wide Area Network
PAN|Personal Area Network
Wi-Fi|Wireless Fidelity
VPN|Virtual Private Network
GPS|Global Positioning System
GSM|Global System for Mobile Communication
SIM|Subscriber Identity Module
SMS|Short Message Service
MMS|Multimedia Messaging Service
OTP|One Time Password
PIN|Personal Identification Number
ATM|Automated Teller Machine
E-mail|Electronic Mail
CC|Carbon Copy
BCC|Blind Carbon Copy
AI|Artificial Intelligence
IoT|Internet of Things
ICT|Information and Communication Technology
DBMS|Database Management System
SQL|Structured Query Language
ASCII|American Standard Code for Information Interchange
BCD|Binary Coded Decimal
KB|Kilobyte
GB|Gigabyte
MHz|Megahertz
DPI|Dots Per Inch
PPI|Pixels Per Inch
VGA|Video Graphics Array
NIC|Network Interface Card
MODEM|Modulator Demodulator
FAX|Facsimile
CAD|Computer Aided Design
WAP|Wireless Application Protocol
NFC|Near Field Communication
QR Code|Quick Response Code
CAPTCHA|Completely Automated Public Turing test to tell Computers and Humans Apart
`);
  T.fwd(AB, 0, 1, function (r) { return r[0] + '-এর পূর্ণরূপ কী?'; }, 'সংক্ষিপ্ত রূপ');
  T.rev(AB, 0, 1, function (r) { return '“' + r[1] + '”-এর সংক্ষিপ্ত রূপ কোনটি?'; }, 'সংক্ষিপ্ত রূপ');

  /* ---------- কিবোর্ড শর্টকাট ---------- */
  var SC = T.table(`
Ctrl + C|কপি
Ctrl + V|পেস্ট
Ctrl + X|কাট
Ctrl + Z|আনডু
Ctrl + Y|রিডু
Ctrl + A|সব সিলেক্ট
Ctrl + S|সেভ
F12|Save As
Ctrl + N|নতুন ফাইল
Ctrl + O|ফাইল খোলা
Ctrl + P|প্রিন্ট
Ctrl + F|খোঁজা (Find)
Ctrl + H|খুঁজে প্রতিস্থাপন (Replace)
Ctrl + B|বোল্ড
Ctrl + I|ইটালিক
Ctrl + U|আন্ডারলাইন
Ctrl + E|লেখা মাঝখানে আনা
Ctrl + L|লেখা বাঁয়ে সাজানো
Ctrl + R|লেখা ডানে সাজানো
Ctrl + J|দুই পাশ সমান করা (Justify)
Ctrl + K|হাইপারলিংক যোগ
F7|বানান ও ব্যাকরণ যাচাই (Word)
Ctrl + Home|ডকুমেন্টের শুরুতে যাওয়া
Ctrl + End|ডকুমেন্টের শেষে যাওয়া
Alt + F4|প্রোগ্রাম বন্ধ করা
Win + D|ডেস্কটপ দেখানো
Win + L|কম্পিউটার লক করা
Win + E|ফাইল এক্সপ্লোরার খোলা
Ctrl + Shift + Esc|টাস্ক ম্যানেজার খোলা
Alt + Tab|খোলা প্রোগ্রামের মধ্যে পরিবর্তন
F2|নাম পরিবর্তন (Rename)
F5|রিফ্রেশ / স্লাইড শো শুরু
Ctrl + W|বর্তমান ট্যাব/ডকুমেন্ট বন্ধ
Ctrl + T|ব্রাউজারে নতুন ট্যাব
Ctrl + ]|অক্ষর বড় করা
Ctrl + [|অক্ষর ছোট করা
Shift + F3|বড় হাতের/ছোট হাতের অক্ষর বদল
Ctrl + Enter|পেজ ব্রেক
Delete|কার্সরের ডানের অক্ষর মোছা
Backspace|কার্সরের বাঁয়ের অক্ষর মোছা
`);
  T.fwd(SC, 0, 1, function (r) { return r[0] + ' চাপলে কী হয়?'; }, 'কিবোর্ড শর্টকাট');
  T.rev(SC, 0, 1, function (r) { return '“' + r[1] + '”-এর শর্টকাট কোনটি?'; }, 'কিবোর্ড শর্টকাট');

  /* ---------- ফাইল এক্সটেনশন ---------- */
  var EX = T.table(`
.docx|MS Word ডকুমেন্ট
.xlsx|MS Excel ওয়ার্কবুক
.pptx|MS PowerPoint প্রেজেন্টেশন
.accdb|MS Access ডেটাবেজ
.pdf|পোর্টেবল ডকুমেন্ট
.txt|সাধারণ টেক্সট ফাইল
.jpg|ছবি (ফটোগ্রাফ)
.mp3|অডিও ফাইল
.mp4|ভিডিও ফাইল
.exe|প্রোগ্রাম চালানোর ফাইল
.zip|সংকুচিত ফাইল
.html|ওয়েব পেজ
.csv|কমা দিয়ে পৃথক করা টেক্সট ছক
.py|পাইথন প্রোগ্রাম
`);
  T.fwd(EX, 0, 1, function (r) { return r[0] + ' এক্সটেনশন কোন ধরনের ফাইল নির্দেশ করে?'; }, 'ফাইল ও সফটওয়্যার');
  T.rev(EX, 0, 1, function (r) { return r[1] + '-এর এক্সটেনশন কোনটি?'; }, 'ফাইল ও সফটওয়্যার');

  /* ---------- যন্ত্রের শ্রেণি ---------- */
  var DV = T.table(`
কিবোর্ড|ইনপুট যন্ত্র
মাউস|ইনপুট যন্ত্র
স্ক্যানার|ইনপুট যন্ত্র
মাইক্রোফোন|ইনপুট যন্ত্র
ওয়েবক্যাম|ইনপুট যন্ত্র
জয়স্টিক|ইনপুট যন্ত্র
বারকোড রিডার|ইনপুট যন্ত্র
ওএমআর|ইনপুট যন্ত্র
লাইট পেন|ইনপুট যন্ত্র
মনিটর|আউটপুট যন্ত্র
প্রিন্টার|আউটপুট যন্ত্র
স্পিকার|আউটপুট যন্ত্র
প্রজেক্টর|আউটপুট যন্ত্র
প্লটার|আউটপুট যন্ত্র
হেডফোন|আউটপুট যন্ত্র
হার্ডডিস্ক|সংরক্ষণ যন্ত্র
পেনড্রাইভ|সংরক্ষণ যন্ত্র
মেমোরি কার্ড|সংরক্ষণ যন্ত্র
ডিভিডি|সংরক্ষণ যন্ত্র
টাচস্ক্রিন|ইনপুট ও আউটপুট উভয়
মডেম|ইনপুট ও আউটপুট উভয়
`);
  T.fwd(DV, 0, 1, function (r) { return r[0] + ' কোন ধরনের যন্ত্র?'; }, 'হার্ডওয়্যার');
  T.rev(DV, 0, 1, function (r) { return 'কোনটি ' + r[1] + '?'; }, 'হার্ডওয়্যার');

  /* ---------- পথিকৃৎ ও প্রথম ---------- */
  var PI = T.table(`
কম্পিউটারের জনক|চার্লস ব্যাবেজ
প্রথম প্রোগ্রামার|অ্যাডা লাভলেস
আধুনিক কম্পিউটারের জনক|অ্যালান টুরিং
ওয়ার্ল্ড ওয়াইড ওয়েবের উদ্ভাবক|টিম বার্নার্স-লি
ইমেইলের জনক|রে টমলিনসন
লিনাক্সের স্রষ্টা|লিনাস টরভাল্ডস
মাইক্রোসফটের প্রতিষ্ঠাতা|বিল গেটস ও পল অ্যালেন
অ্যাপলের সহ-প্রতিষ্ঠাতা|স্টিভ জবস
ফেসবুকের প্রতিষ্ঠাতা|মার্ক জাকারবার্গ
গুগলের প্রতিষ্ঠাতা|ল্যারি পেজ ও সের্গেই ব্রিন
বিজয় কিবোর্ডের উদ্ভাবক|মোস্তফা জব্বার
অভ্র কিবোর্ডের উদ্ভাবক|মেহদী হাসান খান
মাউসের উদ্ভাবক|ডগলাস এঙ্গেলবার্ট
ইন্টারনেটের জনক (TCP/IP)|ভিন্টন সার্ফ
`);
  T.fwd(PI, 0, 1, function (r) { return r[0] + ' কে?'; }, 'তথ্যপ্রযুক্তির পথিকৃৎ');
  T.rev(PI, 0, 1, function (r) { return r[1] + ' কী হিসেবে পরিচিত?'; }, 'তথ্যপ্রযুক্তির পথিকৃৎ');

  /* ---------- Excel ফাংশন ---------- */
  var XF = T.table(`
=SUM()|যোগফল নির্ণয়
=AVERAGE()|গড় নির্ণয়
=MAX()|সর্বোচ্চ মান
=MIN()|সর্বনিম্ন মান
=COUNT()|সংখ্যাযুক্ত সেল গণনা
=IF()|শর্ত যাচাই
=TODAY()|আজকের তারিখ
=ROUND()|নির্দিষ্ট দশমিক ঘরে আসন্নমান
=SQRT()|বর্গমূল
=CONCATENATE()|একাধিক লেখা জোড়া
=VLOOKUP()|উল্লম্ব তালিকায় মান খোঁজা
=UPPER()|লেখা বড় হাতের অক্ষরে
`);
  T.fwd(XF, 0, 1, function (r) { return 'Excel-এ ' + r[0] + ' ফাংশনের কাজ কী?'; }, 'MS Office');
  T.rev(XF, 0, 1, function (r) { return 'Excel-এ “' + r[1] + '”-এর জন্য কোন ফাংশন?'; }, 'MS Office');

  /* ---------- সংখ্যা পদ্ধতি (হিসাব করে) ---------- */
  function bin(n) { return n.toString(2); }
  range(5, 255).forEach(function (n) {
    if (n % 3 && n % 5 && n % 7 && n > 40) return;
    var w = [bin(n + 1), bin(n - 1), bin(n ^ 2), bin(n << 1), bin(n ^ 1)].filter(function (x) { return x !== bin(n); });
    T.q('দশমিক ' + b(n) + '-কে বাইনারিতে প্রকাশ করলে কত হয়?', '(' + bin(n) + ')₂', w.slice(0, 3).map(function (x) { return '(' + x + ')₂'; }), 'সংখ্যা পদ্ধতি', 'বারবার ২ দিয়ে ভাগ করে ভাগশেষ নিচ থেকে ওপরে');
  });
  range(5, 255).forEach(function (n) {
    if (n % 4 !== 1 && n > 30) return;
    T.num('বাইনারি (' + bin(n) + ')₂-এর দশমিক মান কত?', n, 'সংখ্যা পদ্ধতি', 'প্রতিটি অঙ্ক × ২-এর ঘাত (ডান থেকে ১, ২, ৪, ৮ …)', '', [n ^ 1, n ^ 2, n + 8]);
  });
  range(10, 255).forEach(function (n) {
    if (n % 9 !== 0) return;
    var h = n.toString(16).toUpperCase();
    T.q('দশমিক ' + b(n) + '-এর হেক্সাডেসিমেল রূপ কোনটি?', '(' + h + ')₁₆', [(n + 1).toString(16), (n - 1).toString(16), (n + 16).toString(16)].map(function (x) { return '(' + x.toUpperCase() + ')₁₆'; }), 'সংখ্যা পদ্ধতি', 'বারবার ১৬ দিয়ে ভাগ; A=10 … F=15');
    var o = n.toString(8);
    T.q('দশমিক ' + b(n) + '-এর অক্টাল রূপ কোনটি?', '(' + o + ')₈', [(n + 1).toString(8), (n - 1).toString(8), (n + 8).toString(8)].map(function (x) { return '(' + x + ')₈'; }), 'সংখ্যা পদ্ধতি', 'বারবার ৮ দিয়ে ভাগ');
  });
  ['A', 'B', 'C', 'D', 'E', 'F'].forEach(function (h, i) { T.num('হেক্সাডেসিমেলে ' + h + '-এর দশমিক মান কত?', 10 + i, 'সংখ্যা পদ্ধতি', 'A=10, B=11, C=12, D=13, E=14, F=15', '', [9 + i, 11 + i, 16]); });
  T.table(`
বাইনারি সংখ্যা পদ্ধতির ভিত্তি কত?|২|৮|১০|১৬
অক্টাল সংখ্যা পদ্ধতির ভিত্তি কত?|৮|২|১০|১৬
হেক্সাডেসিমেল সংখ্যা পদ্ধতির ভিত্তি কত?|১৬|৮|১০|২
বাইনারি পদ্ধতিতে কোন অঙ্কগুলো ব্যবহৃত হয়?|০ ও ১|১ ও ২|০ থেকে ৭|০ থেকে ৯
১ বাইট = কত বিট?|৮|৪|১৬|১০
১ নিবল = কত বিট?|৪|৮|২|১৬
১ কিলোবাইট = কত বাইট?|১০২৪|১০০০|১০০|৫১২
মেমোরির ক্ষুদ্রতম একক কোনটি?|বিট|বাইট|নিবল|কিলোবাইট
`).forEach(function (r) { T.q(r[0], r[1], r.slice(2), 'মেমোরি ও একক'); });
  [['KB', 'বাইট', 1024], ['MB', 'KB', 1024], ['GB', 'MB', 1024], ['TB', 'GB', 1024]].forEach(function (u) {
    [1, 2, 4, 8, 16, 32, 64].forEach(function (k) { T.num(b(k) + ' ' + u[0] + ' = কত ' + u[1] + '?', k * u[2], 'মেমোরি ও একক', '১ ' + u[0] + ' = ১০২৪ ' + u[1], '', [k * 1000, k * 512, k * 2048]); });
  });
  [1, 2, 4, 8, 16, 32, 64, 128].forEach(function (k) { T.num(b(k) + ' বাইট = কত বিট?', k * 8, 'মেমোরি ও একক', '১ বাইট = ৮ বিট', '', [k * 4, k * 16, k * 10]); });

  /* ---------- আরও সংক্ষিপ্ত রূপ ---------- */
  var AB2 = T.table(`
DOS|Disk Operating System
MS|Microsoft
IBM|International Business Machines
VIRUS|Vital Information Resources Under Seize
SIM|Subscriber Identity Module
IMEI|International Mobile Equipment Identity
GPRS|General Packet Radio Service
LTE|Long Term Evolution
CDMA|Code Division Multiple Access
VoIP|Voice over Internet Protocol
ERP|Enterprise Resource Planning
CMS|Content Management System
CSS|Cascading Style Sheets
XML|Extensible Markup Language
PHP|Hypertext Preprocessor
IDE|Integrated Development Environment
API|Application Programming Interface
SaaS|Software as a Service
UI|User Interface
UX|User Experience
FAQ|Frequently Asked Questions
ISO|International Organization for Standardization
IEEE|Institute of Electrical and Electronics Engineers
BTRC|Bangladesh Telecommunication Regulatory Commission
BCC (বাংলাদেশ)|Bangladesh Computer Council
NTP|Network Time Protocol
DHCP|Dynamic Host Configuration Protocol
MAC|Media Access Control
HDMI|High-Definition Multimedia Interface
RGB|Red Green Blue
CMYK|Cyan Magenta Yellow Key (Black)
MIDI|Musical Instrument Digital Interface
AVI|Audio Video Interleave
BMP|Bitmap
TIFF|Tagged Image File Format
SMPS|Switched Mode Power Supply
RFID|Radio Frequency Identification
CCTV|Closed Circuit Television
`);
  T.fwd(AB2, 0, 1, function (r) { return r[0] + '-এর পূর্ণরূপ কী?'; }, 'সংক্ষিপ্ত রূপ');
  T.rev(AB2, 0, 1, function (r) { return '“' + r[1] + '”-কে সংক্ষেপে কী বলা হয়?'; }, 'সংক্ষিপ্ত রূপ');

  /* ---------- প্রোগ্রামিং ভাষা ও প্রজন্ম ---------- */
  var PL = T.table(`
সি (C)|ডেনিস রিচি
সি++ (C++)|বিয়ার্ন স্ট্রাউস্ট্রুপ
জাভা (Java)|জেমস গসলিং
পাইথন (Python)|গিডো ভ্যান রসাম
জাভাস্ক্রিপ্ট (JavaScript)|ব্রেন্ডান আইক
পিএইচপি (PHP)|রাসমাস লারডর্ফ
`);
  T.fwd(PL, 0, 1, function (r) { return r[0] + ' প্রোগ্রামিং ভাষার উদ্ভাবক কে?'; }, 'প্রোগ্রামিং ও প্রজন্ম');
  T.rev(PL, 0, 1, function (r) { return r[1] + ' কোন প্রোগ্রামিং ভাষার উদ্ভাবক?'; }, 'প্রোগ্রামিং ও প্রজন্ম');
  var GEN = T.table(`
প্রথম প্রজন্ম|ভ্যাকুয়াম টিউব
দ্বিতীয় প্রজন্ম|ট্রানজিস্টর
তৃতীয় প্রজন্ম|ইন্টিগ্রেটেড সার্কিট (আইসি)
চতুর্থ প্রজন্ম|মাইক্রোপ্রসেসর
পঞ্চম প্রজন্ম|কৃত্রিম বুদ্ধিমত্তা
`);
  T.fwd(GEN, 0, 1, function (r) { return r[0] + 'র কম্পিউটারের প্রধান প্রযুক্তি কী?'; }, 'প্রোগ্রামিং ও প্রজন্ম');
  T.rev(GEN, 0, 1, function (r) { return r[1] + ' কোন প্রজন্মের কম্পিউটারের বৈশিষ্ট্য?'; }, 'প্রোগ্রামিং ও প্রজন্ম');
  var CO = T.table(`
মাইক্রোসফট|১৯৭৫
অ্যাপল|১৯৭৬
গুগল|১৯৯৮
উইকিপিডিয়া|২০০১
ফেসবুক|২০০৪
ইউটিউব|২০০৫
হোয়াটসঅ্যাপ|২০০৯
`);
  T.fwd(CO, 0, 1, function (r) { return r[0] + ' প্রতিষ্ঠিত/চালু হয় কোন সালে?'; }, 'প্রোগ্রামিং ও প্রজন্ম');
  T.table(`
প্রথম উচ্চস্তরের প্রোগ্রামিং ভাষা|ফোরট্রান|কোবল|বেসিক|সি
ব্যবসায়িক কাজের জন্য তৈরি প্রোগ্রামিং ভাষা|কোবল|ফোরট্রান|পাইথন|জাভা
মেশিন সরাসরি বোঝে কোন ভাষা?|যান্ত্রিক ভাষা (০ ও ১)|উচ্চস্তরের ভাষা|অ্যাসেম্বলি ভাষা|মানুষের ভাষা
উচ্চস্তরের ভাষাকে একবারে যান্ত্রিক ভাষায় রূপান্তর করে|কম্পাইলার|ইন্টারপ্রেটার|অ্যাসেম্বলার|লোডার
লাইন ধরে ধরে প্রোগ্রাম অনুবাদ করে|ইন্টারপ্রেটার|কম্পাইলার|অ্যাসেম্বলার|লিংকার
সবচেয়ে শক্তিশালী ও দ্রুতগতির কম্পিউটার|সুপার কম্পিউটার|মেইনফ্রেম|মিনি কম্পিউটার|মাইক্রো কম্পিউটার
ব্যক্তিগত কম্পিউটার (পিসি) কোন শ্রেণির?|মাইক্রো কম্পিউটার|মিনি কম্পিউটার|মেইনফ্রেম|সুপার কম্পিউটার
অ্যানালগ ও ডিজিটাল উভয়ের সমন্বয়ে তৈরি কম্পিউটার|হাইব্রিড কম্পিউটার|সুপার কম্পিউটার|মাইক্রো কম্পিউটার|মেইনফ্রেম
একটি সিডির সাধারণ ধারণক্ষমতা প্রায় কত?|৭০০ মেগাবাইট|৪.৭ গিগাবাইট|১.৪৪ মেগাবাইট|২৫ গিগাবাইট
এক স্তরের ডিভিডির সাধারণ ধারণক্ষমতা|৪.৭ গিগাবাইট|৭০০ মেগাবাইট|১ টেরাবাইট|২৫ গিগাবাইট
আসকি (ASCII) কোড কত বিটের?|৭ বিট|৮ বিট|১৬ বিট|৩২ বিট
`).forEach(function (r) { T.q(r[0], r[1], r.slice(2), 'প্রোগ্রামিং ও প্রজন্ম'); });

  /* ---------- লজিক গেট ও বুলিয়ান অ্যালজেব্রা (হিসাব করে) ---------- */
  var G = { AND: function (a, c) { return a & c; }, OR: function (a, c) { return a | c; }, XOR: function (a, c) { return a ^ c; }, NAND: function (a, c) { return 1 - (a & c); }, NOR: function (a, c) { return 1 - (a | c); } };
  Object.keys(G).forEach(function (g) { [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(function (p) { var v = G[g](p[0], p[1]); T.q(b(p[0]) + ' ' + g + ' ' + b(p[1]) + ' = ? (' + g + ' গেটের আউটপুট)', b(v), [b(1 - v), b(p[0] + p[1]), '১০'].filter(function (x, i, a) { return x !== b(v) && a.indexOf(x) === i; }).concat(['অসংজ্ঞায়িত']), 'লজিক গেট'); }); });
  T.table(`
সর্বজনীন গেট (Universal gate) কোনগুলো?|NAND ও NOR|AND ও OR|XOR ও XNOR|NOT ও AND
NOT গেটের ইনপুট কয়টি?|১টি|২টি|৩টি|০টি
A + 0 = ?|A|০|১|A'
A · 1 = ?|A|১|০|A'
A + 1 = ?|১|A|০|A'
A · 0 = ?|০|A|১|A'
A + A' = ?|১|০|A|A'
A · A' = ?|০|১|A|A'
(A')' = ?|A|A'|০|১
A + A = ?|A|২A|১|০
`).forEach(function (r) { T.q(r[0], r[1], r.slice(2), 'লজিক গেট'); });
  range(3, 31).forEach(function (a) {
    var c = (a * 7) % 29 + 1, s = a + c;
    T.q('বাইনারি যোগ: (' + a.toString(2) + ')₂ + (' + c.toString(2) + ')₂ = ?', '(' + s.toString(2) + ')₂', [s + 1, s - 1, s ^ 4].map(function (x) { return '(' + x.toString(2) + ')₂'; }), 'সংখ্যা পদ্ধতি', 'দশমিকে: ' + b(a) + ' + ' + b(c) + ' = ' + b(s));
  });
  range(17, 255, 7).forEach(function (n) {
    var h = n.toString(16).toUpperCase();
    T.num('হেক্সাডেসিমেল (' + h + ')₁₆-এর দশমিক মান কত?', n, 'সংখ্যা পদ্ধতি', 'প্রথম অঙ্ক × ১৬ + দ্বিতীয় অঙ্ক', '', [n + 16, n - 6, n + 10]);
  });
  range(9, 120, 6).forEach(function (n) { T.num('অক্টাল (' + n.toString(8) + ')₈-এর দশমিক মান কত?', n, 'সংখ্যা পদ্ধতি', 'প্রতিটি অঙ্ক × ৮-এর ঘাত', '', [n + 8, n - 2, parseInt(n.toString(8), 10)]); });

  /* ---------- ইন্টারনেট, ইমেইল ও MS Word ---------- */
  T.table(`
ইমেইল ঠিকানায় অবশ্যই কোন চিহ্ন থাকে?|@|#|&|%
ইমেইলে অন্য প্রাপকদের অজান্তে কাউকে অনুলিপি পাঠাতে ব্যবহৃত হয়—|BCC|CC|To|Subject
অনাকাঙ্ক্ষিত বাণিজ্যিক ইমেইলকে কী বলে?|স্প্যাম|ফিশিং|কুকি|ড্রাফট
ওয়েবসাইট দেখার সফটওয়্যারকে কী বলে?|ব্রাউজার|সার্চ ইঞ্জিন|সার্ভার|কম্পাইলার
ওয়েবসাইটের প্রথম পাতাকে কী বলে?|হোম পেজ|ওয়েব পোর্টাল|ব্লগ|লিংক
ইন্টারনেট থেকে ফাইল নিজের কম্পিউটারে আনাকে কী বলে?|ডাউনলোড|আপলোড|ব্রাউজিং|সার্ফিং
নিজের কম্পিউটার থেকে ইন্টারনেটে ফাইল পাঠানোকে কী বলে?|আপলোড|ডাউনলোড|ব্রাউজিং|স্ট্রিমিং
ওয়েব পেজ তৈরির মূল মার্কআপ ভাষা|এইচটিএমএল|পাইথন|সি|এসকিউএল
নিরাপদ ওয়েবসাইটের ঠিকানা সাধারণত কী দিয়ে শুরু হয়?|https://|http://|ftp://|www://
দুই ধাপে পরিচয় যাচাইয়ের পদ্ধতিকে কী বলে?|টু-ফ্যাক্টর অথেন্টিকেশন|ফায়ারওয়াল|এনক্রিপশন|ব্যাকআপ
তথ্যকে সংকেতে রূপান্তর করে সুরক্ষিত রাখার প্রক্রিয়া|এনক্রিপশন|ডিক্রিপশন|কম্প্রেশন|ফরম্যাটিং
ক্লাউড কম্পিউটিং বলতে বোঝায়—|ইন্টারনেটের সার্ভারে তথ্য সংরক্ষণ ও প্রক্রিয়াকরণ|মেঘের ছবি তোলা|বৃষ্টির পূর্বাভাস|কম্পিউটার ঠান্ডা রাখা
এমএস ওয়ার্ডে নথির সব পৃষ্ঠার ওপরে একই লেখা রাখতে ব্যবহৃত হয়—|হেডার|ফুটার|মার্জিন|ওয়াটারমার্ক
এমএস ওয়ার্ডে পৃষ্ঠার নিচে পৃষ্ঠা নম্বর বসানো হয় কোথায়?|ফুটার|হেডার|টেবিল|শেপ
এমএস ওয়ার্ডে একই চিঠি অনেকের নামে তৈরির সুবিধা|মেইল মার্জ|ওয়ার্ড আর্ট|স্মার্ট আর্ট|ট্র্যাক চেঞ্জেস
এমএস ওয়ার্ডে পৃষ্ঠার পটভূমিতে হালকা লেখা বা ছবি|ওয়াটারমার্ক|হেডার|বর্ডার|ফুটনোট
কাগজের দিক লম্বালম্বি রাখাকে কী বলে?|পোর্ট্রেট|ল্যান্ডস্কেপ|মার্জিন|কলাম
কাগজের দিক আড়াআড়ি রাখাকে কী বলে?|ল্যান্ডস্কেপ|পোর্ট্রেট|গাটার|ইনডেন্ট
এমএস এক্সেলের কলামগুলো কী দিয়ে চিহ্নিত?|ইংরেজি বর্ণ (A, B, C …)|সংখ্যা (১, ২, ৩ …)|রোমান সংখ্যা|বাংলা বর্ণ
এমএস এক্সেলের রো কী দিয়ে চিহ্নিত?|সংখ্যা (১, ২, ৩ …)|ইংরেজি বর্ণ|রোমান সংখ্যা|চিহ্ন
এক্সেল ২০০৭ ও পরবর্তী সংস্করণের শেষ কলাম|XFD|IV|ZZZ|XFZ
উপস্থাপনার জন্য ব্যবহৃত সফটওয়্যার|এমএস পাওয়ারপয়েন্ট|এমএস এক্সেল|এমএস অ্যাকসেস|নোটপ্যাড
ডেটাবেজ তৈরির জন্য ব্যবহৃত সফটওয়্যার|এমএস অ্যাকসেস|এমএস পাওয়ারপয়েন্ট|পেইন্ট|ওয়ার্ডপ্যাড
`).forEach(function (r) { T.q(r[0], r[1], r.slice(2), 'ইন্টারনেট ও অফিস সফটওয়্যার'); });

  /* ---------- বিবিধ ---------- */
  T.table(`
কম্পিউটারের মস্তিষ্ক বলা হয় কোনটিকে?|সিপিইউ|র‍্যাম|মনিটর|হার্ডডিস্ক
কোনটি অস্থায়ী (Volatile) মেমোরি?|র‍্যাম|রম|হার্ডডিস্ক|ডিভিডি
কম্পিউটার চালু করার প্রাথমিক নির্দেশনা (BIOS) কোথায় থাকে?|রম|র‍্যাম|ক্যাশ|রেজিস্টার
সিপিইউ ও র‍্যামের মাঝে অতিদ্রুত মেমোরি কোনটি?|ক্যাশ মেমোরি|ভার্চুয়াল মেমোরি|রম|হার্ডডিস্ক
সবচেয়ে দ্রুতগতির মেমোরি কোনটি?|রেজিস্টার|ক্যাশ|র‍্যাম|হার্ডডিস্ক
কোনটি অপারেটিং সিস্টেম?|লিনাক্স|এমএস ওয়ার্ড|গুগল ক্রোম|ফটোশপ
কোনটি অ্যাপ্লিকেশন সফটওয়্যার?|এমএস এক্সেল|উইন্ডোজ|লিনাক্স|অ্যান্ড্রয়েড
কোনটি ওয়েব ব্রাউজার?|মজিলা ফায়ারফক্স|এমএস ওয়ার্ড|উইন্ডোজ|ফটোশপ
কোনটি সার্চ ইঞ্জিন?|গুগল|উইন্ডোজ|এক্সেল|লিনাক্স
প্রথম ইলেকট্রনিক কম্পিউটারের নাম|এনিয়াক (ENIAC)|মার্ক-১|ইউনিভ্যাক|আইবিএম পিসি
ইন্টারনেটের পূর্বসূরি নেটওয়ার্ক|আরপানেট (ARPANET)|ইথারনেট|ল্যান|এনএসএফনেট
বাংলাদেশে অনলাইন ইন্টারনেট চালু হয়—|১৯৯৬|১৯৯৩|২০০০|১৯৯০
সর্বজনীন অক্ষর সংকেতায়নের মান কোনটি, যাতে বাংলা লেখা সব যন্ত্রে ঠিক দেখায়?|ইউনিকোড|আসকি|বিসিডি|ইবিসিডিক
কোনটি ইউনিকোড বাংলা ফন্ট?|সোলায়মানলিপি|সুতন্বিএমজে|এরিয়াল|টাইমস নিউ রোমান
এক্সেল ফাইলকে কী বলা হয়?|ওয়ার্কবুক|ডকুমেন্ট|প্রেজেন্টেশন|ডেটাবেজ
এক্সেলে কলাম ও রো-এর ছেদবিন্দুকে কী বলে?|সেল|রেঞ্জ|শিট|বক্স
এক্সেলে সূত্র শুরু হয় কোন চিহ্ন দিয়ে?|=|+|#|@
এমএস ওয়ার্ডে লেখা মাঝখানে আনার শর্টকাট|Ctrl + E|Ctrl + C|Ctrl + M|Ctrl + J
পাওয়ারপয়েন্টে স্লাইড শো শুরু করার কী|F5|F7|F12|F2
ভুয়া ইমেইল বা ওয়েবসাইট দিয়ে তথ্য চুরিকে কী বলে?|ফিশিং|স্প্যামিং|হ্যাকিং|ফায়ারওয়াল
অননুমোদিত নেটওয়ার্ক প্রবেশ ঠেকানোর ব্যবস্থা|ফায়ারওয়াল|ফিশিং|ভাইরাস|কুকি
কম্পিউটার ভাইরাস আসলে কী?|ক্ষতিকর প্রোগ্রাম|জীবাণু|হার্ডওয়্যার ত্রুটি|বিদ্যুৎ সমস্যা
কোনটি অ্যান্টিভাইরাস সফটওয়্যার?|ক্যাসপারস্কি|ফটোশপ|এক্সেল|ক্রোম
অফিসের এক ভবনের কম্পিউটার নেটওয়ার্ক কোন ধরনের?|ল্যান|ওয়ান|ম্যান|প্যান
ব্লুটুথ কোন ধরনের নেটওয়ার্ক?|প্যান|ল্যান|ম্যান|ওয়ান
ইন্টারনেট কোন ধরনের নেটওয়ার্কের উদাহরণ?|ওয়ান|ল্যান|ম্যান|প্যান
কেন্দ্রীয় হাবে সব কম্পিউটার যুক্ত থাকে কোন টপোলজিতে?|স্টার|বাস|রিং|মেশ
জাতীয় জরুরি সেবার নম্বর|৯৯৯|৩৩৩|১০৯|১৬২২২
সরকারি তথ্য ও সেবার জাতীয় হেল্পলাইন|৩৩৩|৯৯৯|১০৯৮|১৬১২৩
বাংলাদেশের সরকারি ওয়েবসাইটের ডোমেইন|.gov.bd|.gov|.org.bd|.com.bd
টেলিটকের মাধ্যমে চাকরির আবেদন ফি জমার SMS যায় কোন নম্বরে?|১৬২২২|১৬২১৬|৯৯৯|৩৩৩
অনলাইনে নথি ব্যবস্থাপনার সরকারি পদ্ধতির নাম|ই-নথি|ই-পাসপোর্ট|ই-টিআইএন|ই-জিপি
অনলাইনে সরকারি ক্রয়ের পদ্ধতির নাম|ই-জিপি|ই-নথি|ই-পর্চা|ই-মিউটেশন
কম্পিউটারের দুই অবস্থা প্রকাশে কোন সংখ্যা পদ্ধতি ব্যবহৃত হয়?|বাইনারি|দশমিক|অক্টাল|হেক্সাডেসিমেল
মাদারবোর্ড কী?|সব যন্ত্রাংশ যুক্ত থাকার প্রধান সার্কিট বোর্ড|ইনপুট যন্ত্র|সফটওয়্যার|সংরক্ষণ যন্ত্র
প্রসেসরের গতি মাপা হয় কোন এককে?|গিগাহার্জ|গিগাবাইট|ডিপিআই|বিট
প্রিন্টারের ছাপার মান প্রকাশের একক|ডিপিআই|এমবিপিএস|গিগাহার্জ|ওয়াট
ইন্টারনেটের গতি প্রকাশের একক|এমবিপিএস|গিগাহার্জ|ডিপিআই|কিলোওয়াট
`).forEach(function (r) { T.q(r[0], r[1], r.slice(2), 'বিবিধ তথ্য'); });
});
