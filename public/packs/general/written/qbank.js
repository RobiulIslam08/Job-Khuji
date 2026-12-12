/* প্রশ্নব্যাংক: লিখিত ও দাপ্তরিক জ্ঞান (পরিভাষা, অনুবাদ, পত্র, বিধিবিধান, মৌখিক) */
QB.add('written', function (T) {
  var b = T.bn;

  /* ---------- প্রশাসনিক পরিভাষা ---------- */
  var PB = T.table(`
Acknowledgement|প্রাপ্তিস্বীকার
Acting|ভারপ্রাপ্ত
Additional|অতিরিক্ত
Addendum|সংযোজনী
Adjournment|মুলতবি
Adjustment|সমন্বয়
Administration|প্রশাসন
Advance|অগ্রিম
Advertisement|বিজ্ঞাপন
Advocate|অধিবক্তা
Affidavit|হলফনামা
Agenda|আলোচ্যসূচি
Allotment|বরাদ্দ
Allowance|ভাতা
Amendment|সংশোধনী
Annexure|সংলগ্নী
Appendix|পরিশিষ্ট
Applicant|আবেদনকারী
Appointment|নিয়োগ
Approval|অনুমোদন
Arbitration|সালিশ
Arrear|বকেয়া
Asset|সম্পদ
Assistant|সহকারী
Attested|সত্যায়িত
Audit|নিরীক্ষা
Auditor|নিরীক্ষক
Authority|কর্তৃপক্ষ
Autonomous|স্বায়ত্তশাসিত
Bail|জামিন
Blacklist|কালো তালিকা
By-election|উপনির্বাচন
By-law|উপবিধি
Cabinet|মন্ত্রিসভা
Calendar|দিনপঞ্জি
Candidate|প্রার্থী
Caretaker government|তত্ত্বাবধায়ক সরকার
Casual leave|নৈমিত্তিক ছুটি
Census|আদমশুমারি
Certificate|সনদপত্র
Charge sheet|অভিযোগপত্র
Chief Justice|প্রধান বিচারপতি
Circular|পরিপত্র
Citizen|নাগরিক
Clause|দফা
Code of conduct|আচরণবিধি
Compensation|ক্ষতিপূরণ
Conference|সম্মেলন
Confidential|গোপনীয়
Consent|সম্মতি
Constituency|নির্বাচনী এলাকা
Constitution|সংবিধান
Contract|চুক্তি
Contractor|ঠিকাদার
Convocation|সমাবর্তন
Co-operative|সমবায়
Copyright|গ্রন্থস্বত্ব
Corrigendum|শুদ্ধিপত্র
Council|পরিষদ
Counter-signature|প্রতিস্বাক্ষর
Coup|অভ্যুত্থান
Court martial|সামরিক আদালত
Curriculum vitae|জীবনবৃত্তান্ত
Custody|হেফাজত
Daily allowance|দৈনিক ভাতা
Deed|দলিল
Defendant|বিবাদী
Delegation|প্রতিনিধিদল
Department|বিভাগ
Deputation|প্রেষণ
Designation|পদবি
Diplomat|কূটনীতিক
Directorate|অধিদপ্তর
Disciplinary action|শৃঙ্খলামূলক ব্যবস্থা
Dismissal|বরখাস্ত
Draft|খসড়া
Earned leave|অর্জিত ছুটি
Efficiency bar|দক্ষতাসীমা
Election|নির্বাচন
Embassy|দূতাবাস
Emergency|জরুরি অবস্থা
Employee|কর্মচারী
Employer|নিয়োগকর্তা
Enclosure|সংযুক্তি
Endorsement|পৃষ্ঠাঙ্কন
Entertainment allowance|আপ্যায়ন ভাতা
Estimate|প্রাক্কলন
Evidence|সাক্ষ্য
Excise|আবগারি
Executive|নির্বাহী
Ex-officio|পদাধিকারবলে
Expenditure|ব্যয়
Export|রপ্তানি
File|নথি
Fine|জরিমানা
Fiscal year|অর্থবছর
Fund|তহবিল
Grant|অনুদান
Gratuity|আনুতোষিক
Guardian|অভিভাবক
Headquarters|সদর দপ্তর
Hearing|শুনানি
Honorarium|সম্মানী
Identity card|পরিচয়পত্র
Immigration|অভিবাসন
Impeachment|অভিশংসন
Import|আমদানি
Income tax|আয়কর
Increment|বেতনবৃদ্ধি
Inflation|মুদ্রাস্ফীতি
Injunction|নিষেধাজ্ঞা
Inquiry|তদন্ত
Inspection|পরিদর্শন
Installment|কিস্তি
Insurance|বিমা
Interest|সুদ
Interim|অন্তর্বর্তী
Interview|সাক্ষাৎকার
Inventory|মজুত তালিকা
Invoice|চালান
Joining|যোগদান
Judiciary|বিচার বিভাগ
Jurisdiction|এখতিয়ার
Lease|ইজারা
Leave|ছুটি
Leave not due|অপ্রাপ্য ছুটি
Legislature|আইনসভা
Liability|দায়
Lien|পূর্বস্বত্ব
Manifesto|ইশতেহার
Maternity leave|মাতৃত্বকালীন ছুটি
Memorandum|স্মারক
Merit|মেধা
Ministry|মন্ত্রণালয়
Minutes|কার্যবিবরণী
Mobile court|ভ্রাম্যমাণ আদালত
Monopoly|একচেটিয়া
Mortgage|বন্ধক
Nomination|মনোনয়ন
No objection certificate|অনাপত্তিপত্র
Notice|বিজ্ঞপ্তি
Notification|প্রজ্ঞাপন
Oath|শপথ
Official|দাপ্তরিক
Ombudsman|ন্যায়পাল
On duty|কর্তব্যরত
Ordinance|অধ্যাদেশ
Orientation|অবহিতকরণ
Overtime|অধিকাল
Parliament|সংসদ
Penalty|শাস্তি
Pension|অবসরভাতা
Permanent|স্থায়ী
Personal file|ব্যক্তিগত নথি
Personnel|কর্মিবৃন্দ
Plaintiff|বাদী
Policy|নীতি
Postponed|স্থগিত
Preamble|প্রস্তাবনা
Precedent|নজির
Prerequisite|পূর্বশর্ত
Principal|অধ্যক্ষ
Probation|শিক্ষানবিশকাল
Probationer|শিক্ষানবিশ
Proceedings|কার্যধারা
Procurement|ক্রয়
Progress|অগ্রগতি
Promotion|পদোন্নতি
Proposal|প্রস্তাব
Provident fund|ভবিষ্য তহবিল
Provisional|সাময়িক
Public servant|সরকারি কর্মচারী
Ratification|অনুসমর্থন
Receipt|রসিদ
Recommendation|সুপারিশ
Reference|সূত্র
Referendum|গণভোট
Register|নিবন্ধনবহি
Registered|নিবন্ধিত
Rehabilitation|পুনর্বাসন
Remarks|মন্তব্য
Repeal|রহিতকরণ
Report|প্রতিবেদন
Representative|প্রতিনিধি
Requisition|অধিযাচন
Reserved|সংরক্ষিত
Resignation|পদত্যাগ
Retired|অবসরপ্রাপ্ত
Retirement|অবসর
Revenue|রাজস্ব
Sanction|মঞ্জুরি
Schedule|তফসিল
Scholarship|বৃত্তি
Seal|সিলমোহর
Secretariat|সচিবালয়
Selection|বাছাই
Seniority|জ্যেষ্ঠতা
Session|অধিবেশন
Signature|স্বাক্ষর
Sine die|অনির্দিষ্টকালের জন্য
Sovereignty|সার্বভৌমত্ব
Statement|বিবৃতি
Statute|সংবিধি
Statutory|বিধিবদ্ধ
Stipend|উপবৃত্তি
Stock|মজুত
Subordinate|অধস্তন
Subsidy|ভর্তুকি
Summon|তলব
Superintendent|তত্ত্বাবধায়ক
Supervision|তত্ত্বাবধান
Supplementary|সম্পূরক
Survey|জরিপ
Suspension|সাময়িক বরখাস্ত
Tax|কর
Temporary|অস্থায়ী
Tender|দরপত্র
Tenure|মেয়াদ
Testimonial|প্রত্যয়নপত্র
Training|প্রশিক্ষণ
Transfer|বদলি
Travelling allowance|ভ্রমণ ভাতা
Treasury|কোষাগার
Undertaking|অঙ্গীকারনামা
Vacancy|শূন্যপদ
Valid|বৈধ
Verdict|রায়
Verification|যাচাই
Vice-chancellor|উপাচার্য
Vote of no confidence|অনাস্থা প্রস্তাব
Warrant|পরোয়ানা
Welfare|কল্যাণ
Witness|সাক্ষী
`);
  T.fwd(PB, 0, 1, function (r) { return '“' + r[0] + '”-এর পারিভাষিক বাংলা কোনটি?'; }, 'প্রশাসনিক পরিভাষা');
  T.rev(PB, 0, 1, function (r) { return '“' + r[1] + '”-এর ইংরেজি প্রতিশব্দ কোনটি?'; }, 'প্রশাসনিক পরিভাষা');

  /* ---------- পদবি ও পদসোপান ---------- */
  var DS = T.table(`
Cabinet Secretary|মন্ত্রিপরিষদ সচিব
Principal Secretary|মুখ্য সচিব
Senior Secretary|সিনিয়র সচিব
Additional Secretary|অতিরিক্ত সচিব
Joint Secretary|যুগ্মসচিব
Deputy Secretary|উপসচিব
Senior Assistant Secretary|সিনিয়র সহকারী সচিব
Assistant Secretary|সহকারী সচিব
Divisional Commissioner|বিভাগীয় কমিশনার
Deputy Commissioner|জেলা প্রশাসক
Additional Deputy Commissioner|অতিরিক্ত জেলা প্রশাসক
Upazila Nirbahi Officer|উপজেলা নির্বাহী কর্মকর্তা
Assistant Commissioner (Land)|সহকারী কমিশনার (ভূমি)
Superintendent of Police|পুলিশ সুপার
Civil Surgeon|সিভিল সার্জন
Accountant General|হিসাব মহানিয়ন্ত্রক
Comptroller and Auditor General|মহাহিসাব নিরীক্ষক ও নিয়ন্ত্রক
Attorney General|অ্যাটর্নি জেনারেল
`);
  T.fwd(DS, 0, 1, function (r) { return 'বাংলায় “' + r[0] + '” পদবিটি কী?'; }, 'পদবি ও পদসোপান');
  T.rev(DS, 0, 1, function (r) { return '“' + r[1] + '” পদের ইংরেজি কোনটি?'; }, 'পদবি ও পদসোপান');
  var RANK = ['সচিব', 'অতিরিক্ত সচিব', 'যুগ্মসচিব', 'উপসচিব', 'সিনিয়র সহকারী সচিব', 'সহকারী সচিব'];
  RANK.forEach(function (x, i) {
    if (i < RANK.length - 1) T.q('সচিবালয়ের পদসোপানে “' + x + '”-এর ঠিক নিচের পদ কোনটি?', RANK[i + 1], T.shuffle(RANK.filter(function (y, j) { return j !== i + 1 && j !== i; })), 'পদবি ও পদসোপান', 'ক্রম: ' + RANK.join(' > '));
    if (i > 0) T.q('সচিবালয়ের পদসোপানে “' + x + '”-এর ঠিক ওপরের পদ কোনটি?', RANK[i - 1], T.shuffle(RANK.filter(function (y, j) { return j !== i - 1 && j !== i; })), 'পদবি ও পদসোপান', 'ক্রম: ' + RANK.join(' > '));
  });

  /* ---------- দাপ্তরিক সংক্ষিপ্ত রূপ ---------- */
  var AB = T.table(`
ACR|Annual Confidential Report (বার্ষিক গোপনীয় অনুবেদন)
APA|Annual Performance Agreement (বার্ষিক কর্মসম্পাদন চুক্তি)
NOC|No Objection Certificate (অনাপত্তিপত্র)
TA|Travelling Allowance (ভ্রমণ ভাতা)
DA|Daily Allowance (দৈনিক ভাতা)
PRL|Post-Retirement Leave (অবসর-উত্তর ছুটি)
LPR|Leave Preparatory to Retirement (অবসর-প্রস্তুতিমূলক ছুটি)
GPF|General Provident Fund (সাধারণ ভবিষ্য তহবিল)
CPF|Contributory Provident Fund (প্রদেয় ভবিষ্য তহবিল)
DC|Deputy Commissioner (জেলা প্রশাসক)
ADC|Additional Deputy Commissioner (অতিরিক্ত জেলা প্রশাসক)
UNO|Upazila Nirbahi Officer (উপজেলা নির্বাহী কর্মকর্তা)
DO Letter|Demi-Official Letter (আধা-সরকারি পত্র)
GO|Government Order (সরকারি আদেশ)
SRO|Statutory Regulatory Order (বিধিবদ্ধ নিয়ন্ত্রক আদেশ)
BPSC|Bangladesh Public Service Commission (বাংলাদেশ সরকারি কর্ম কমিশন)
BCS|Bangladesh Civil Service (বাংলাদেশ সিভিল সার্ভিস)
ECNEC|Executive Committee of the National Economic Council (জাতীয় অর্থনৈতিক পরিষদের নির্বাহী কমিটি)
NEC|National Economic Council (জাতীয় অর্থনৈতিক পরিষদ)
ADP|Annual Development Programme (বার্ষিক উন্নয়ন কর্মসূচি)
DPP|Development Project Proposal (উন্নয়ন প্রকল্প প্রস্তাব)
TAPP|Technical Assistance Project Proposal (কারিগরি সহায়তা প্রকল্প প্রস্তাব)
IMED|Implementation Monitoring and Evaluation Division (বাস্তবায়ন পরিবীক্ষণ ও মূল্যায়ন বিভাগ)
PPR|Public Procurement Rules (সরকারি ক্রয় বিধিমালা)
e-GP|Electronic Government Procurement (ইলেকট্রনিক সরকারি ক্রয়)
CAG|Comptroller and Auditor General (মহাহিসাব নিরীক্ষক ও নিয়ন্ত্রক)
NBR|National Board of Revenue (জাতীয় রাজস্ব বোর্ড)
TIN|Taxpayer's Identification Number (করদাতা শনাক্তকরণ নম্বর)
VAT|Value Added Tax (মূল্য সংযোজন কর)
NID|National Identity (জাতীয় পরিচয়পত্র)
ACC|Anti-Corruption Commission (দুর্নীতি দমন কমিশন)
NSI|National Security Intelligence (জাতীয় নিরাপত্তা গোয়েন্দা সংস্থা)
BGB|Border Guard Bangladesh (বর্ডার গার্ড বাংলাদেশ)
BRTA|Bangladesh Road Transport Authority (বাংলাদেশ সড়ক পরিবহন কর্তৃপক্ষ)
BPATC|Bangladesh Public Administration Training Centre (বাংলাদেশ লোকপ্রশাসন প্রশিক্ষণ কেন্দ্র)
BIDA|Bangladesh Investment Development Authority (বাংলাদেশ বিনিয়োগ উন্নয়ন কর্তৃপক্ষ)
EPZ|Export Processing Zone (রপ্তানি প্রক্রিয়াকরণ অঞ্চল)
SME|Small and Medium Enterprise (ক্ষুদ্র ও মাঝারি উদ্যোগ)
GDP|Gross Domestic Product (মোট দেশজ উৎপাদন)
GNI|Gross National Income (মোট জাতীয় আয়)
SDG|Sustainable Development Goals (টেকসই উন্নয়ন অভীষ্ট)
NGO|Non-Governmental Organization (বেসরকারি সংস্থা)
PDS|Personal Data Sheet (ব্যক্তিগত তথ্য বিবরণী)
CV|Curriculum Vitae (জীবনবৃত্তান্ত)
FBCCI|Federation of Bangladesh Chambers of Commerce and Industry (বাংলাদেশ শিল্প ও বণিক সমিতি ফেডারেশন)
Sd/-|Signed (স্বাক্ষরিত)
P.T.O.|Please Turn Over (পাতা উল্টান)
N.B.|Nota Bene (বিশেষ দ্রষ্টব্য)
i.e.|id est (অর্থাৎ)
e.g.|exempli gratia (যেমন / উদাহরণস্বরূপ)
etc.|et cetera (ইত্যাদি)
Encl.|Enclosure (সংযুক্তি)
Ref.|Reference (সূত্র)
`);
  T.fwd(AB, 0, 1, function (r) { return r[0] + '-এর পূর্ণরূপ কোনটি?'; }, 'দাপ্তরিক সংক্ষিপ্ত রূপ');
  T.rev(AB, 0, 1, function (r) { return r[1] + '-এর সংক্ষিপ্ত রূপ কোনটি?'; }, 'দাপ্তরিক সংক্ষিপ্ত রূপ');

  /* ---------- দাপ্তরিক বাক্যাংশ ---------- */
  var PH = T.table(`
For information|অবগতির জন্য
For necessary action|প্রয়োজনীয় ব্যবস্থা গ্রহণের জন্য
For kind perusal|সদয় অবলোকনের জন্য
For approval|অনুমোদনের জন্য
For signature|স্বাক্ষরের জন্য
For compliance|পরিপালনের জন্য
As per rule|বিধি মোতাবেক
Put up|উপস্থাপন করুন
Please discuss|আলোচনা করুন
Seen, thanks|দেখা হলো, ধন্যবাদ
Approved as proposed|প্রস্তাব মোতাবেক অনুমোদিত
Await reply|উত্তরের অপেক্ষা করুন
Issue reminder|তাগিদপত্র দিন
Draft for approval|অনুমোদনের জন্য খসড়া
Fair copy for signature|স্বাক্ষরের জন্য পরিচ্ছন্ন কপি
Most immediate|অতীব জরুরি
Immediate|জরুরি
Top priority|সর্বোচ্চ অগ্রাধিকার
Under consideration|বিবেচনাধীন
Under process|প্রক্রিয়াধীন
With immediate effect|অবিলম্বে কার্যকর
In the public interest|জনস্বার্থে
Not applicable|প্রযোজ্য নয়
On leave|ছুটিতে
Through proper channel|যথাযথ মাধ্যমে
Copy forwarded|অনুলিপি প্রেরণ করা হলো
Your obedient servant|আপনার অনুগত
`);
  T.fwd(PH, 0, 1, function (r) { return 'নথিতে লেখা “' + r[0] + '” — এর অর্থ কী?'; }, 'দাপ্তরিক বাক্যাংশ');
  T.rev(PH, 0, 1, function (r) { return '“' + r[1] + '” — ইংরেজিতে নথিতে কীভাবে লেখা হয়?'; }, 'দাপ্তরিক বাক্যাংশ');

  /* ---------- প্রবাদ-প্রবচনের অনুবাদ ---------- */
  var PV = T.table(`
অল্প বিদ্যা ভয়ংকরী|A little learning is a dangerous thing.
অতি লোভে তাঁতি নষ্ট|Grasp all, lose all.
অসময়ের বন্ধুই প্রকৃত বন্ধু|A friend in need is a friend indeed.
আপনি বাঁচলে বাপের নাম|Self-preservation is the first law of nature.
ইচ্ছা থাকলে উপায় হয়|Where there is a will, there is a way.
উঠন্তি মুলো পত্তনেই চেনা যায়|Morning shows the day.
এক মাঘে শীত যায় না|One swallow does not make a summer.
কয়লা ধুলেও ময়লা যায় না|Black will take no other hue.
খালি কলসি বাজে বেশি|Empty vessels sound much.
গাইতে গাইতে গায়েন|Practice makes a man perfect.
ঘর পোড়া গরু সিঁদুরে মেঘ দেখলে ডরায়|A burnt child dreads the fire.
চকচক করলেই সোনা হয় না|All that glitters is not gold.
চোর পালালে বুদ্ধি বাড়ে|After death comes the doctor.
জোর যার মুলুক তার|Might is right.
দশে মিলি করি কাজ, হারি জিতি নাহি লাজ|Union is strength.
নাই মামার চেয়ে কানা মামা ভালো|Something is better than nothing.
নিজের ঢোল নিজে পেটানো|To blow one's own trumpet.
নাচতে না জানলে উঠান বাঁকা|A bad workman quarrels with his tools.
পরের মন্দ করতে গেলে নিজের মন্দ আগে হয়|Harm watch, harm catch.
বিপদ কখনো একা আসে না|Misfortunes never come alone.
ভাগের মা গঙ্গা পায় না|Everybody's business is nobody's business.
মানুষ মাত্রই ভুল করে|To err is human.
যত গর্জে তত বর্ষে না|Barking dogs seldom bite.
যেমন কর্ম তেমন ফল|As you sow, so you reap.
সময়ের এক ফোঁড়, অসময়ের দশ ফোঁড়|A stitch in time saves nine.
সস্তার তিন অবস্থা|Cheapest is the dearest.
সাবধানের মার নেই|Prevention is better than cure.
স্বাস্থ্যই সকল সুখের মূল|Health is wealth.
সময় ও স্রোত কারও জন্য অপেক্ষা করে না|Time and tide wait for none.
হাতি ঘোড়া গেল তল, মশা বলে কত জল|Fools rush in where angels fear to tread.
ধীরে চলো, জয় নিশ্চিত|Slow and steady wins the race.
দুষ্ট গরুর চেয়ে শূন্য গোয়াল ভালো|An empty house is better than a bad tenant.
চোরে চোরে মাসতুতো ভাই|Birds of a feather flock together.
অভাবে স্বভাব নষ্ট|Necessity knows no law.
প্রয়োজনই উদ্ভাবনের জনক|Necessity is the mother of invention.
উপদেশের চেয়ে দৃষ্টান্ত ভালো|Example is better than precept.
জ্ঞানই শক্তি|Knowledge is power.
সততাই সর্বোৎকৃষ্ট পন্থা|Honesty is the best policy.
শেষ ভালো যার সব ভালো তার|All's well that ends well.
লোহা গরম থাকতেই পেটাতে হয়|Strike the iron while it is hot.
দূরের ঢোল শুনতে মধুর|Distance lends enchantment to the view.
অতি চালাকের গলায় দড়ি|Too much cunning overreaches itself.
মিষ্টি কথায় চিঁড়ে ভেজে না|Fine words butter no parsnips.
বসতে পেলে শুতে চায়|Give him an inch and he will take an ell.
বামন হয়ে চাঁদে হাত|To cry for the moon.
কাটা ঘায়ে নুনের ছিটা|To add insult to injury.
তেলা মাথায় তেল দেওয়া|To carry coals to Newcastle.
অর্থই অনর্থের মূল|Money is the root of all evil.
একাই একশ|A host in himself.
যেমন কুকুর তেমন মুগুর|Tit for tat.
`);
  T.fwd(PV, 0, 1, function (r) { return '“' + r[0] + '” — এর যথার্থ ইংরেজি কোনটি?'; }, 'প্রবাদ-প্রবচনের অনুবাদ');
  T.rev(PV, 0, 1, function (r) { return '“' + r[1] + '” — এর যথার্থ বাংলা প্রবাদ কোনটি?'; }, 'প্রবাদ-প্রবচনের অনুবাদ');

  /* ---------- কাল (Tense) অনুযায়ী অনুবাদ — নিয়ম থেকে তৈরি ---------- */
  var SUBJ = [
    { b: 'আমি', e: 'I', p: 0, be: 'am', hv: 'have', was: 'was', s3: false },
    { b: 'তুমি', e: 'You', p: 1, be: 'are', hv: 'have', was: 'were', s3: false },
    { b: 'সে', e: 'He', p: 2, be: 'is', hv: 'has', was: 'was', s3: true },
    { b: 'তারা', e: 'They', p: 2, be: 'are', hv: 'have', was: 'were', s3: false }
  ];
  var VERB = [
    { o: 'ভাত', p: ['খাই', 'খাও', 'খায়'], c: 'খাচ্ছ', pf: 'খেয়েছ', ps: 'খে', f: 'খাব', en: ['eat', 'eats', 'ate', 'eaten', 'eating'], eo: 'rice' },
    { o: 'চিঠি', p: ['লিখি', 'লেখো', 'লেখে'], c: 'লিখছ', pf: 'লিখেছ', ps: 'লিখ', f: 'লিখব', en: ['write', 'writes', 'wrote', 'written', 'writing'], eo: 'a letter' },
    { o: 'ফুটবল', p: ['খেলি', 'খেলো', 'খেলে'], c: 'খেলছ', pf: 'খেলেছ', ps: 'খেল', f: 'খেলব', en: ['play', 'plays', 'played', 'played', 'playing'], eo: 'football' },
    { o: 'কাজটি', p: ['করি', 'করো', 'করে'], c: 'করছ', pf: 'করেছ', ps: 'কর', f: 'করব', en: ['do', 'does', 'did', 'done', 'doing'], eo: 'the work' },
    { o: 'গান', p: ['গাই', 'গাও', 'গায়'], c: 'গাইছ', pf: 'গেয়েছ', ps: 'গাই', f: 'গাইব', en: ['sing', 'sings', 'sang', 'sung', 'singing'], eo: 'a song' },
    { o: 'স্কুলে', p: ['যাই', 'যাও', 'যায়'], c: 'যাচ্ছ', pf: 'গিয়েছ', ps: 'গে', f: 'যাব', en: ['go', 'goes', 'went', 'gone', 'going'], eo: 'to school' },
    { o: 'ইংরেজি', p: ['শিখি', 'শেখো', 'শেখে'], c: 'শিখছ', pf: 'শিখেছ', ps: 'শিখ', f: 'শিখব', en: ['learn', 'learns', 'learned', 'learned', 'learning'], eo: 'English' },
    { o: 'টেলিভিশন', p: ['দেখি', 'দেখো', 'দেখে'], c: 'দেখছ', pf: 'দেখেছ', ps: 'দেখ', f: 'দেখব', en: ['watch', 'watches', 'watched', 'watched', 'watching'], eo: 'television' },
    { o: 'একটি গাছ', p: ['লাগাই', 'লাগাও', 'লাগায়'], c: 'লাগাচ্ছ', pf: 'লাগিয়েছ', ps: 'লাগা', f: 'লাগাব', en: ['plant', 'plants', 'planted', 'planted', 'planting'], eo: 'a tree' }
  ];
  var TN = [
    ['Present Indefinite', 'Subject + Verb (তৃতীয় পুরুষ একবচনে s/es)'],
    ['Present Continuous', 'Subject + am/is/are + Verb-ing'],
    ['Present Perfect', 'Subject + have/has + Past Participle'],
    ['Past Indefinite', 'Subject + Past form of Verb'],
    ['Past Continuous', 'Subject + was/were + Verb-ing'],
    ['Future Indefinite', 'Subject + will + Verb']
  ];
  function bnForms(s, v) {
    var k = s.p;
    return [
      v.p[k],
      v.c + ['ি', '', 'ে'][k],
      v.pf + ['ি', '', 'ে'][k],
      v.ps + ['লাম', 'লে', 'ল'][k],
      v.c + ['িলাম', 'িলে', 'িল'][k],
      v.f + ['', 'ে', 'ে'][k]
    ].map(function (vb) { return s.b + ' ' + v.o + ' ' + vb + '।'; });
  }
  function enForms(s, v) {
    var e = v.en;
    return [
      s.e + ' ' + (s.s3 ? e[1] : e[0]),
      s.e + ' ' + s.be + ' ' + e[4],
      s.e + ' ' + s.hv + ' ' + e[3],
      s.e + ' ' + e[2],
      s.e + ' ' + s.was + ' ' + e[4],
      s.e + ' will ' + e[0]
    ].map(function (x) { return x + ' ' + v.eo + '.'; });
  }
  SUBJ.forEach(function (s) {
    VERB.forEach(function (v) {
      var B = bnForms(s, v), E = enForms(s, v);
      for (var i = 0; i < 6; i++) {
        var ex = TN[i][0] + ' Tense — গঠন: ' + TN[i][1];
        T.q('ইংরেজিতে অনুবাদ করুন: “' + B[i] + '”', E[i], T.shuffle(E.filter(function (x, j) { return j !== i; })), 'বাংলা থেকে ইংরেজি অনুবাদ', ex);
        T.q('বাংলায় অনুবাদ করুন: “' + E[i] + '”', B[i], T.shuffle(B.filter(function (x, j) { return j !== i; })), 'ইংরেজি থেকে বাংলা অনুবাদ', ex);
      }
    });
  });

  /* ---------- চাকরির বিধিবিধান, পত্র ও মৌখিক ---------- */
  T.table(`
জাতীয় বেতনস্কেল ২০১৫ অনুযায়ী মোট গ্রেড কয়টি?|২০টি|১৮টি|২২টি|১৬টি
জাতীয় বেতনস্কেল ২০১৫ অনুযায়ী ২০তম গ্রেডের প্রারম্ভিক মূল বেতন|৮,২৫০ টাকা|৯,৩০০ টাকা|৮,৮০০ টাকা|১১,০০০ টাকা
জাতীয় বেতনস্কেল ২০১৫ অনুযায়ী ১০ম গ্রেডের প্রারম্ভিক মূল বেতন|১৬,০০০ টাকা|১২,৫০০ টাকা|২২,০০০ টাকা|১১,০০০ টাকা
জাতীয় বেতনস্কেল ২০১৫ অনুযায়ী ১৬তম গ্রেডের প্রারম্ভিক মূল বেতন|৯,৩০০ টাকা|৮,২৫০ টাকা|১১,০০০ টাকা|১২,৫০০ টাকা
জাতীয় বেতনস্কেল ২০১৫ অনুযায়ী ১৩তম গ্রেডের প্রারম্ভিক মূল বেতন|১১,০০০ টাকা|৯,৭০০ টাকা|১২,৫০০ টাকা|১৬,০০০ টাকা
জাতীয় বেতনস্কেল ২০১৫ অনুযায়ী বার্ষিক বেতনবৃদ্ধির হার|৫%|৩%|১০%|৭%
সরকারি কর্মচারীর বছরে নৈমিত্তিক ছুটি|২০ দিন|১০ দিন|১৫ দিন|৩০ দিন
সরকারি কর্মচারীর মাতৃত্বকালীন ছুটির মেয়াদ|৬ মাস|৪ মাস|৩ মাস|১ বছর
সাধারণ সরকারি কর্মচারীর অবসরের বয়স|৫৯ বছর|৬০ বছর|৫৭ বছর|৬৫ বছর
অবসর-উত্তর ছুটির (PRL) মেয়াদ|১ বছর|৬ মাস|২ বছর|৩ মাস
সরকারি কর্মচারীর আচরণ নিয়ন্ত্রণকারী বিধিমালা|সরকারি কর্মচারী (আচরণ) বিধিমালা, ১৯৭৯|বাংলাদেশ শ্রম আইন, ২০০৬|তথ্য অধিকার আইন, ২০০৯|ডিজিটাল নিরাপত্তা আইন, ২০১৮
“সরকারি চাকরি আইন” প্রণীত হয় কোন সালে?|২০১৮|২০১৫|২০০৯|২০২০
তথ্য অধিকার আইন প্রণীত হয় কোন সালে?|২০০৯|২০০৬|২০১১|২০১৮
জাতীয় শুদ্ধাচার কৌশল প্রণীত হয় কোন সালে?|২০১২|২০১৫|২০০৯|২০১৮
২০২৪ সালের সিদ্ধান্ত অনুযায়ী সরকারি চাকরিতে প্রবেশের সাধারণ সর্বোচ্চ বয়সসীমা|৩২ বছর|৩০ বছর|৩৫ বছর|২৭ বছর
২০২৪ সালের প্রজ্ঞাপন অনুযায়ী ৯ম–২০তম গ্রেডে সরাসরি নিয়োগে মেধা কোটা|৯৩%|৫৬%|৪৪%|৮০%
সরকারি দাপ্তরিক পত্রে স্মারক নম্বর লেখা হয় কোথায়?|পত্রের ওপরে বাম পাশে|পত্রের ওপরে ডান পাশে|স্বাক্ষরের নিচে|পত্রের একেবারে শেষে
সরকারি দাপ্তরিক পত্রে তারিখ লেখা হয় কোথায়?|ওপরে ডান পাশে|ওপরে বাম পাশে|স্বাক্ষরের ওপরে|বিষয়ের নিচে
একই নির্দেশনা একসঙ্গে বহু দপ্তরকে জানাতে জারি হয়|পরিপত্র|আধা-সরকারি পত্র|দরখাস্ত|ব্যক্তিগত পত্র
সরকারি সিদ্ধান্ত গেজেটে প্রকাশের জন্য জারি করা হয়|প্রজ্ঞাপন|পরিপত্র|অফিস আদেশ|আধা-সরকারি পত্র
নথির যে অংশে মন্তব্য ও সিদ্ধান্ত লেখা হয়|নোটাংশ|পত্রাংশ|সংযুক্তি|সূচিপত্র
নথির যে অংশে প্রাপ্ত ও প্রেরিত চিঠি থাকে|পত্রাংশ|নোটাংশ|সূচিপত্র|কার্যবিবরণী
সভার আলোচনা ও সিদ্ধান্তের লিখিত বিবরণকে বলে|কার্যবিবরণী|আলোচ্যসূচি|পরিপত্র|প্রজ্ঞাপন
সভা শুরুর আগে আলোচনার বিষয়গুলোর তালিকাকে বলে|আলোচ্যসূচি|কার্যবিবরণী|প্রতিবেদন|স্মারক
বাংলা দরখাস্তে প্রাপকের পদবির আগে লেখা হয়|বরাবর|প্রিয়|শ্রদ্ধাস্পদেষু|প্রাণাধিক
বাংলা দরখাস্তের শেষে আবেদনকারীর নামের আগে লেখা হয়|বিনীত নিবেদক|ইতি তোমার|শুভেচ্ছান্তে|তোমার স্নেহের
ইংরেজি আনুষ্ঠানিক দরখাস্তের শেষে সাধারণত লেখা হয়|Yours faithfully|Yours lovingly|Yours affectionately|With love
পরিচিত কর্মকর্তাকে লেখা আধা-সরকারি পত্রের শেষে সাধারণত লেখা হয়|Yours sincerely|Yours faithfully|Your obedient servant|Yours lovingly
সরকারি সেবা ও তথ্যের জাতীয় হেল্পলাইন নম্বর|৩৩৩|৯৯৯|১০৯|১০৬
পুলিশ, ফায়ার সার্ভিস ও অ্যাম্বুলেন্সের জাতীয় জরুরি সেবা নম্বর|৯৯৯|৩৩৩|১০৯|১০৬
দুর্নীতি দমন কমিশনের হটলাইন নম্বর|১০৬|৯৯৯|৩৩৩|১০৯
নারী ও শিশু নির্যাতন প্রতিরোধে জাতীয় হেল্পলাইন|১০৯|১০৬|৯৯৯|৩৩৩
জাতীয় তথ্য বাতায়নের ঠিকানা|bangladesh.gov.bd|bd.gov.com|gov.bangladesh.org|bangladesh.gov.com
সিটিজেন চার্টার বলতে বোঝায়|সেবার মান, সময়সীমা ও পদ্ধতির প্রকাশ্য অঙ্গীকার|কর্মচারীর ব্যক্তিগত তথ্য|দপ্তরের বার্ষিক বাজেট|নিয়োগ বিজ্ঞপ্তি
জাতীয় শুদ্ধাচার কৌশলে শুদ্ধাচার বলতে বোঝানো হয়েছে|নৈতিকতা ও সততা দ্বারা প্রভাবিত আচরণগত উৎকর্ষ|দ্রুততম সময়ে কাজ শেষ করা|কেবল ঊর্ধ্বতনের আদেশ পালন|অফিসে নিয়মিত উপস্থিতি
বাংলাদেশে প্রশাসনিক বিভাগের সংখ্যা|৮টি|৭টি|৬৪টি|৯টি
ইউনিয়ন পরিষদে ওয়ার্ডের সংখ্যা|৯টি|১২টি|৬টি|১৫টি
জেলা প্রশাসনের প্রধান|জেলা প্রশাসক|পুলিশ সুপার|উপজেলা নির্বাহী কর্মকর্তা|সিভিল সার্জন
উপজেলায় ভূমি প্রশাসনের দায়িত্বে থাকেন|সহকারী কমিশনার (ভূমি)|সিভিল সার্জন|পুলিশ সুপার|জেলা প্রশাসক
জেলায় স্বাস্থ্যসেবা প্রশাসনের প্রধান|সিভিল সার্জন|জেলা প্রশাসক|পুলিশ সুপার|সহকারী কমিশনার (ভূমি)
মৌখিক পরীক্ষায় কোনো প্রশ্নের উত্তর জানা না থাকলে সবচেয়ে ভালো আচরণ|বিনয়ের সঙ্গে জানা নেই বলা|অনুমান করে বানিয়ে বলা|চুপ করে থাকা|প্রশ্নটি এড়িয়ে অন্য প্রসঙ্গ তোলা
মৌখিক পরীক্ষার কক্ষে প্রবেশের সঠিক রীতি|অনুমতি নিয়ে প্রবেশ করে সালাম বা শুভেচ্ছা জানানো|সরাসরি গিয়ে চেয়ারে বসা|দরজায় দাঁড়িয়ে নাম বলা|বোর্ডের সদস্যদের সঙ্গে করমর্দন করা
মৌখিক পরীক্ষায় বসার নিয়ম|বোর্ড বসতে বললে তবেই বসা|ঢুকেই বসে পড়া|পুরো সময় দাঁড়িয়ে থাকা|নিজের পছন্দমতো চেয়ার টেনে বসা
`).forEach(function (r) { T.q(r[0], r[1], r.slice(2), 'চাকরির বিধি, পত্র ও মৌখিক'); });
});
