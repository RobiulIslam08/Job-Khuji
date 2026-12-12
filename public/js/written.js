/* ===================== লিখিত পরীক্ষা ও ভাইভা অনুশীলন =====================
 * লিখিত: নিজে লিখুন (খসড়া ফোনে জমা থাকে) → মডেল উত্তর ও মূল্যায়ন-চেকলিস্ট মিলিয়ে নিজেই নম্বর দিন।
 * ভাইভা: সম্ভাব্য প্রশ্ন, ভাবার টাইমার, নিজের উত্তর রেকর্ড করে শোনা (রেকর্ড শুধু ফোনের মেমোরিতে থাকে,
 * কোথাও পাঠানো বা সংরক্ষণ করা হয় না), মডেল উত্তর ও আচরণ-বিধি।
 * সব লেখা মৌলিক। পদাধিকারীর নামের মতো বদলে যাওয়া তথ্য ইচ্ছা করে দেওয়া হয়নি। */
(function () {
  var esc = U.esc, bn = U.bn, icon = U.icon, store = U.store;

  /* ---------- লিখিত: প্রশ্ন, মডেল উত্তর ও মূল্যায়ন ---------- */
  var CATS = [['letter', 'আবেদন ও পত্র'], ['trans', 'অনুবাদ'], ['para', 'অনুচ্ছেদ ও রচনা'], ['tech', 'ডিপ্লোমা: টেকনিক্যাল']];
  var W = [
    { id: 'w-leave', cat: 'letter', t: 'ছুটির আবেদন (বাংলা)', min: 15, words: 120,
      task: 'আপনি একটি সরকারি অফিসের অফিস সহায়ক। মায়ের অসুস্থতার কারণে তিন দিনের নৈমিত্তিক ছুটি চেয়ে অফিস-প্রধানের কাছে একটি আবেদনপত্র লিখুন।',
      model: '<p>তারিখ: ১০ মার্চ, ২০২৭</p><p>বরাবর<br>উপজেলা নির্বাহী অফিসার<br>উপজেলা পরিষদ, …</p><p><b>বিষয়: তিন দিনের নৈমিত্তিক ছুটির জন্য আবেদন।</b></p><p>জনাব,<br>সবিনয় নিবেদন এই যে, আমি আপনার কার্যালয়ের একজন অফিস সহায়ক। আমার মা হঠাৎ গুরুতর অসুস্থ হয়ে পড়েছেন এবং চিকিৎসার জন্য তাঁকে জেলা সদর হাসপাতালে নিয়ে যাওয়া প্রয়োজন। এ অবস্থায় আমার পক্ষে অফিসে উপস্থিত থাকা সম্ভব নয়।</p><p>অতএব, বিনীত প্রার্থনা এই যে, আমাকে আগামী ১১ মার্চ থেকে ১৩ মার্চ, ২০২৭ পর্যন্ত মোট তিন দিনের নৈমিত্তিক ছুটি মঞ্জুর করে বাধিত করবেন।</p><p>বিনীত নিবেদক<br>(স্বাক্ষর)<br>নাম: …<br>পদবি: অফিস সহায়ক<br>উপজেলা নির্বাহী অফিসারের কার্যালয়, …</p>',
      tips: ['“বিষয়” এক লাইনে, স্পষ্ট ও সুনির্দিষ্ট হবে।', 'কারণ, কত দিন ও কোন তারিখ থেকে — তিনটিই লিখুন।', 'আবেদনের শেষে নাম-পদবি-কার্যালয় দিন; পরীক্ষায় নিজের আসল নাম লেখা নিষেধ থাকলে “ক খ গ” লিখুন।'],
      rubric: [['কাঠামো: তারিখ, বরাবর, বিষয়, সম্বোধন', 2], ['কারণ ও ছুটির সময়কাল স্পষ্ট', 3], ['ভাষা মার্জিত ও বানান নির্ভুল', 3], ['বিনয়সূচক সমাপ্তি, নাম ও পদবি', 2]] },
    { id: 'w-official', cat: 'letter', t: 'দাপ্তরিক পত্র (সরকারি পত্রের কাঠামো)', min: 20, words: 150,
      task: 'আপনি জেলা শিক্ষা অফিসের একজন অফিস সহকারী। কার্যালয়ের দুটি কম্পিউটার নষ্ট হওয়ায় সেগুলো মেরামতের জন্য বরাদ্দ চেয়ে জেলা শিক্ষা অফিসারের পক্ষে বিভাগীয় উপপরিচালকের কাছে একটি দাপ্তরিক পত্রের খসড়া তৈরি করুন।',
      model: '<p class="center">গণপ্রজাতন্ত্রী বাংলাদেশ সরকার<br>জেলা শিক্ষা অফিসারের কার্যালয়<br>…, বাংলাদেশ</p><p>স্মারক নম্বর: …    তারিখ: ২৫ ফাল্গুন ১৪৩৩ / ১০ মার্চ ২০২৭</p><p><b>বিষয়: অকেজো দুটি কম্পিউটার মেরামতের জন্য অর্থ বরাদ্দ প্রসঙ্গে।</b></p><p>উপর্যুক্ত বিষয়ে জানানো যাচ্ছে যে, এ কার্যালয়ের দাপ্তরিক কাজে ব্যবহৃত দুটি কম্পিউটার গত এক মাস ধরে অকেজো রয়েছে। ফলে চিঠিপত্র প্রস্তুত, তথ্য হালনাগাদ ও প্রতিবেদন পাঠানোর কাজ বিলম্বিত হচ্ছে। স্থানীয় সার্ভিস সেন্টারের প্রাক্কলন অনুযায়ী মেরামতে আনুমানিক … টাকা প্রয়োজন (প্রাক্কলনের কপি সংযুক্ত)।</p><p>এমতাবস্থায়, কম্পিউটার দুটি মেরামতের জন্য প্রয়োজনীয় অর্থ বরাদ্দের বিষয়ে প্রয়োজনীয় ব্যবস্থা গ্রহণের জন্য অনুরোধ করা হলো।</p><p>সংযুক্তি: প্রাক্কলন — ১ পাতা।</p><p class="right-al">(স্বাক্ষর)<br>নাম …<br>জেলা শিক্ষা অফিসার, …<br>ফোন …, ই-মেইল …</p><p>উপপরিচালক<br>মাধ্যমিক ও উচ্চশিক্ষা অধিদপ্তর, … অঞ্চল</p>',
      tips: ['সরকারি পত্রে “জনাব” বা “বিনীত নিবেদক” লেখা হয় না; শুরু হয় “উপর্যুক্ত বিষয়ে…” দিয়ে।', 'ওপরে স্মারক নম্বর ও তারিখ (বঙ্গাব্দ ও খ্রিষ্টাব্দ), নিচে স্বাক্ষরকারীর নাম-পদবি এবং প্রাপকের পদবি।', 'সংযুক্তি থাকলে তা আলাদা লাইনে উল্লেখ করুন।'],
      rubric: [['শিরোনাম অংশ: সরকার, কার্যালয়, স্মারক, তারিখ', 3], ['বিষয় ও উপর্যুক্ত-বিষয়ে ধাঁচের ভাষা', 2], ['সমস্যা, প্রয়োজন ও অনুরোধ যুক্তিসহ', 3], ['স্বাক্ষর ব্লক ও প্রাপকের ঠিকানা', 2]] },
    { id: 'w-app-en', cat: 'letter', t: 'Application for a job (English)', min: 20, words: 150,
      task: 'Write an application to the Deputy Commissioner of your district for the post of Office Assistant cum Computer Typist, in response to a recent advertisement.',
      model: '<p>10 March 2027</p><p>To<br>The Deputy Commissioner<br>…, Bangladesh</p><p><b>Subject: Application for the post of Office Assistant cum Computer Typist.</b></p><p>Sir,<br>With due respect, I would like to apply for the post of Office Assistant cum Computer Typist advertised in your office notice dated … . My particulars are given below for your kind consideration.</p><p>1. Name: …<br>2. Father\'s name: …<br>3. Mother\'s name: …<br>4. Date of birth: …<br>5. Permanent address: …<br>6. Educational qualifications: HSC (…), GPA …<br>7. Computer skills: MS Word, MS Excel; typing speed 25 words per minute in Bangla and 30 in English</p><p>I, therefore, pray that you would be kind enough to consider my application and allow me to sit for the examination.</p><p>Yours obediently,<br>(Signature)<br>Name: …</p>',
      tips: ['Use “Sir” or “Madam”, not “Dear Sir” in a formal application to a government office.', 'Give the particulars as a numbered list — it is easy to read and check.', 'End with “Yours obediently” (application) — “Yours sincerely” is for letters.'],
      rubric: [['Format: date, receiver, subject, salutation', 2], ['Reference to the advertisement and the post', 2], ['Particulars complete and in order', 3], ['Grammar, spelling and polite closing', 3]] },
    { id: 'w-bn-en', cat: 'trans', t: 'বাংলা থেকে ইংরেজি (৫টি বাক্য)', min: 10, words: 50,
      task: 'ইংরেজিতে অনুবাদ করুন:<ol><li>আমি গত পাঁচ বছর ধরে এই অফিসে কাজ করছি।</li><li>ট্রেন ছাড়ার আগেই আমরা স্টেশনে পৌঁছেছিলাম।</li><li>নিয়মিত ব্যায়াম স্বাস্থ্যের জন্য উপকারী।</li><li>যদি তুমি পরিশ্রম করো, তবে সফল হবে।</li><li>আবেদনপত্র অবশ্যই নির্ধারিত তারিখের মধ্যে জমা দিতে হবে।</li></ol>',
      model: '<ol><li>I have been working in this office for the last five years. <span class="muted">(present perfect continuous — অতীতে শুরু হয়ে এখনো চলছে)</span></li><li>We had reached the station before the train left. <span class="muted">(দুটি অতীত কাজের আগেরটি past perfect)</span></li><li>Regular exercise is good for health.</li><li>If you work hard, you will succeed. <span class="muted">(first conditional: if + present, will + verb)</span></li><li>The application must be submitted by the due date. <span class="muted">(passive: must be + past participle)</span></li></ol>',
      tips: ['আগে বাক্যের কাল (tense) ঠিক করুন, তারপর শব্দ বসান।', '“ধরে” শব্দটি দেখলে সাধারণত perfect continuous লাগে।', '“অবশ্যই … করতে হবে” → must; কর্তা অস্পষ্ট হলে passive সহজ হয়।'],
      rubric: [['বাক্য ১', 2], ['বাক্য ২', 2], ['বাক্য ৩', 2], ['বাক্য ৪', 2], ['বাক্য ৫', 2]] },
    { id: 'w-en-bn', cat: 'trans', t: 'English to Bangla (৫টি বাক্য)', min: 10, words: 50,
      task: 'বাংলায় অনুবাদ করুন:<ol><li>Honesty is the best policy.</li><li>The office will remain closed tomorrow on account of a public holiday.</li><li>He has been ill since Monday.</li><li>Knowledge is power.</li><li>Applicants are requested to bring the original certificates at the time of the viva.</li></ol>',
      model: '<ol><li>সততাই সর্বোৎকৃষ্ট পন্থা।</li><li>সাধারণ ছুটির কারণে আগামীকাল অফিস বন্ধ থাকবে।</li><li>সে সোমবার থেকে অসুস্থ।</li><li>জ্ঞানই শক্তি।</li><li>মৌখিক পরীক্ষার সময় প্রার্থীদের মূল সনদপত্র সঙ্গে আনার জন্য অনুরোধ করা হলো।</li></ol>',
      tips: ['আক্ষরিক নয়, ভাবানুবাদ করুন — বাক্যটি বাংলায় স্বাভাবিক শোনাতে হবে।', 'প্রবাদের প্রচলিত বাংলা রূপ জানা থাকলে সেটিই লিখুন।', 'দাপ্তরিক বাক্যে “অনুরোধ করা হলো” ধাঁচের প্রমিত ভাষা ব্যবহার করুন।'],
      rubric: [['বাক্য ১', 2], ['বাক্য ২', 2], ['বাক্য ৩', 2], ['বাক্য ৪', 2], ['বাক্য ৫', 2]] },
    { id: 'w-para-bn', cat: 'para', t: 'অনুচ্ছেদ: গ্রামে ডিজিটাল সেবা', min: 15, words: 150,
      task: '“গ্রামে ডিজিটাল সেবা” বিষয়ে ১৫০ শব্দের মধ্যে একটি অনুচ্ছেদ লিখুন।',
      model: '<p>একসময় জন্মনিবন্ধন, জমির খতিয়ানের অনুলিপি বা পরীক্ষার ফলাফলের জন্য গ্রামের মানুষকে দূরের শহরে যেতে হতো; এতে সময়, অর্থ ও শ্রম — তিনটিরই অপচয় হতো। এখন ইউনিয়ন পর্যায়ের ডিজিটাল সেবাকেন্দ্র এবং মোবাইল ফোনের মাধ্যমে অনেক সরকারি সেবা ঘরের কাছেই পাওয়া যায়। অনলাইনে চাকরির আবেদন, বিভিন্ন বিল পরিশোধ, মোবাইল ব্যাংকিংয়ে টাকা পাঠানো কিংবা কৃষিবিষয়ক পরামর্শ — সবই এখন সহজ হয়েছে। এতে দুর্নীতি ও দালালের দৌরাত্ম্য কমেছে, নারীরাও ঘরে বসে আয়ের পথ খুঁজে পাচ্ছেন। তবে দুর্বল ইন্টারনেট সংযোগ, ডিজিটাল দক্ষতার অভাব এবং অনলাইন প্রতারণা এখনো বড় চ্যালেঞ্জ। প্রশিক্ষণ, সাশ্রয়ী ইন্টারনেট ও সচেতনতা বাড়ানো গেলে ডিজিটাল সেবা গ্রাম ও শহরের ব্যবধান আরও কমিয়ে আনবে।</p>',
      tips: ['শুরু: আগের অবস্থা বা সমস্যা → মাঝে: বর্তমান সুবিধা ও উদাহরণ → শেষে: চ্যালেঞ্জ ও করণীয়।', 'অনুচ্ছেদ এক প্যারায় লিখুন, ভাগ করবেন না।', 'সংখ্যা বা তথ্য দিলে তা নির্ভুল হতে হবে; নিশ্চিত না হলে সাধারণভাবে লিখুন।'],
      rubric: [['ভূমিকা: বিষয়টির প্রেক্ষাপট', 2], ['বিষয়বস্তু: সুবিধা ও উদাহরণ', 3], ['চ্যালেঞ্জ ও করণীয়', 2], ['ভাষা, বানান ও শব্দসীমা', 3]] },
    { id: 'w-para-en', cat: 'para', t: 'Paragraph: Traffic Jam', min: 15, words: 150,
      task: 'Write a paragraph on “Traffic Jam in Our Cities” in about 150 words.',
      model: '<p>Traffic jam has become one of the most painful problems of city life in Bangladesh. Every day thousands of people remain stuck on the road for hours, and office workers, students and patients suffer the most. The main causes are the huge number of vehicles compared to the narrow roads, illegal parking, unplanned construction, reckless driving and the poor enforcement of traffic rules. Rickshaws, buses and private cars often move on the same lane, which slows everything down. Traffic jam wastes valuable working hours, burns extra fuel and pollutes the air. It also causes stress and delays emergency services. To solve this problem, roads should be widened where possible, public transport should be improved, and traffic laws must be strictly enforced. Citizens should also follow the rules and use footpaths and foot-over bridges. With planning and discipline, our cities can be freed from this curse.</p>',
      tips: ['Topic sentence first: say what the problem is.', 'Causes → effects → solutions is the safest order.', 'Use linking words: moreover, as a result, therefore.'],
      rubric: [['Topic sentence', 2], ['Causes and effects', 3], ['Solutions', 2], ['Grammar, spelling and length', 3]] },
    { id: 'w-essay', cat: 'para', t: 'রচনার রূপরেখা: বন্যা ও দুর্যোগ ব্যবস্থাপনা', min: 25, words: 250,
      task: '“বাংলাদেশের বন্যা ও দুর্যোগ ব্যবস্থাপনা” বিষয়ে একটি রচনা লিখুন (অন্তত ভূমিকা ও তিনটি অনুচ্ছেদ)।',
      model: '<p><b>রূপরেখা:</b> ভূমিকা → বন্যার কারণ (ভৌগোলিক অবস্থান, অতিবৃষ্টি, উজানের পানি, নদীর নাব্যতা হ্রাস) → ক্ষয়ক্ষতি (ফসল, ঘরবাড়ি, যোগাযোগ, স্বাস্থ্য) → দুর্যোগ ব্যবস্থাপনা: আগে (পূর্বাভাস, বাঁধ, আশ্রয়কেন্দ্র), চলাকালীন (উদ্ধার, ত্রাণ, বিশুদ্ধ পানি), পরে (পুনর্বাসন, কৃষি পুনর্বাসন) → নাগরিকের ভূমিকা → উপসংহার।</p><p><b>নমুনা ভূমিকা:</b> নদীমাতৃক বাংলাদেশে বন্যা প্রায় প্রতিবছরের সঙ্গী। বর্ষার পানি যেমন জমিকে উর্বর করে, তেমনি অতিরিক্ত পানি মানুষের ঘরবাড়ি, ফসল ও জীবিকা ভাসিয়ে নেয়। তাই বন্যাকে পুরোপুরি ঠেকানো না গেলেও সঠিক প্রস্তুতি ও ব্যবস্থাপনার মাধ্যমে এর ক্ষয়ক্ষতি অনেকখানি কমানো সম্ভব।</p>',
      tips: ['প্রতিটি অনুচ্ছেদের শুরুতে শিরোনাম দিন — পরীক্ষক দ্রুত নম্বর দিতে পারেন।', 'দুর্যোগ ব্যবস্থাপনাকে “আগে–চলাকালীন–পরে” তিন ভাগে ভাগ করলে লেখা গোছানো হয়।', 'নির্দিষ্ট সংখ্যা বা সাল লিখলে তা যাচাই করা হতে হবে।'],
      rubric: [['ভূমিকা ও উপসংহার', 2], ['কারণ ও ক্ষয়ক্ষতি', 3], ['ব্যবস্থাপনা: আগে, চলাকালীন, পরে', 3], ['গোছানো শিরোনাম ও ভাষা', 2]] },
    { id: 'w-vab', cat: 'para', t: 'ভাবসম্প্রসারণ: পরিশ্রম সৌভাগ্যের প্রসূতি', min: 10, words: 100,
      task: '“পরিশ্রম সৌভাগ্যের প্রসূতি” — ভাবসম্প্রসারণ করুন।',
      model: '<p><b>মূলভাব:</b> সৌভাগ্য আকাশ থেকে নেমে আসে না; নিরলস পরিশ্রমই মানুষের জীবনে সাফল্য ও সমৃদ্ধি এনে দেয়।</p><p><b>সম্প্রসারিত ভাব:</b> অনেকে ভাগ্যের ওপর ভরসা করে হাত গুটিয়ে বসে থাকে, আর ব্যর্থ হলে দোষ দেয় কপালের। কিন্তু পৃথিবীর ইতিহাস বলে, যাঁরা বড় হয়েছেন, তাঁরা পরিশ্রমের মাধ্যমেই নিজেদের ভাগ্য গড়েছেন। কৃষক মাঠে ঘাম ঝরান বলেই সোনালি ফসল ঘরে ওঠে; শিক্ষার্থী নিয়মিত পড়েন বলেই পরীক্ষায় ভালো ফল করেন। জাতির ক্ষেত্রেও একই কথা — পরিশ্রমী জাতিই উন্নতির শিখরে পৌঁছায়। তাই ভাগ্যের অপেক্ষা না করে পরিশ্রমকে জীবনের সঙ্গী করাই সৌভাগ্যের পথ।</p>',
      tips: ['প্রথমে মূলভাব ১–২ বাক্যে, তারপর উদাহরণসহ বিস্তার।', 'উদাহরণ দিন দৈনন্দিন জীবন থেকে — কৃষক, শিক্ষার্থী, শ্রমিক।', 'শেষ বাক্যে শিক্ষাটি আবার মনে করিয়ে দিন।'],
      rubric: [['মূলভাব সঠিক', 3], ['উদাহরণসহ বিস্তার', 3], ['উপসংহার', 2], ['ভাষা ও বানান', 2]] },
    { id: 'w-tech-el', cat: 'tech', t: 'ইলেকট্রিক্যাল: বিদ্যুৎ খরচের হিসাব', min: 10, words: 40,
      task: 'একটি বাসায় ১০০ ওয়াটের ৪টি বাতি দৈনিক ৫ ঘণ্টা এবং ৮০ ওয়াটের ২টি পাখা দৈনিক ১০ ঘণ্টা চলে। ৩০ দিনে মোট কত ইউনিট বিদ্যুৎ খরচ হবে? প্রতি ইউনিট ৮ টাকা হলে বিল কত? (ধাপে ধাপে দেখান)',
      model: '<p>বাতি: ৪ × ১০০ W × ৫ h = ২০০০ Wh = ২ kWh (দৈনিক)<br>পাখা: ২ × ৮০ W × ১০ h = ১৬০০ Wh = ১.৬ kWh (দৈনিক)<br>দৈনিক মোট = ৩.৬ kWh<br>৩০ দিনে = ৩.৬ × ৩০ = <b>১০৮ kWh = ১০৮ ইউনিট</b> (১ ইউনিট = ১ kWh)<br>বিল = ১০৮ × ৮ = <b>৮৬৪ টাকা</b></p>',
      tips: ['ইউনিট মানেই কিলোওয়াট-ঘণ্টা (kWh): ওয়াট × ঘণ্টা ÷ ১০০০।', 'প্রতিটি যন্ত্রের হিসাব আলাদা লিখে শেষে যোগ করুন — আংশিক নম্বর পাওয়া সহজ হয়।'],
      rubric: [['সূত্র: kWh = W × h ÷ ১০০০', 3], ['বাতি ও পাখার আলাদা হিসাব', 3], ['৩০ দিনের মোট ইউনিট', 2], ['বিল ও একক', 2]] },
    { id: 'w-tech-cmp', cat: 'tech', t: 'কম্পিউটার: সংখ্যা পদ্ধতির রূপান্তর', min: 10, words: 40,
      task: '(ক) দশমিক ৪৫-কে বাইনারিতে রূপান্তর করুন। (খ) বাইনারি ১০১১০১-কে দশমিকে রূপান্তর করুন। (গ) হেক্সাডেসিমেল 2F-কে দশমিকে রূপান্তর করুন।',
      model: '<p>(ক) ৪৫ ÷ ২: ভাগশেষ পর্যায়ক্রমে ১, ০, ১, ১, ০, ১ → নিচ থেকে ওপরে পড়ে <b>১০১১০১</b><br>(খ) ১×৩২ + ০×১৬ + ১×৮ + ১×৪ + ০×২ + ১×১ = <b>৪৫</b><br>(গ) 2F = ২×১৬ + ১৫ = <b>৪৭</b></p>',
      tips: ['দশমিক → বাইনারি: বারবার ২ দিয়ে ভাগ, ভাগশেষ নিচ থেকে ওপরে।', 'বাইনারি → দশমিক: ডান দিক থেকে ১, ২, ৪, ৮, ১৬… স্থানীয় মান।', 'হেক্সায় A=১০, B=১১ … F=১৫।'],
      rubric: [['(ক) সঠিক পদ্ধতি ও উত্তর', 4], ['(খ) স্থানীয় মানসহ উত্তর', 3], ['(গ) সঠিক উত্তর', 3]] }
  ];

  function words(t) { return (t.trim().match(/\S+/g) || []).length; }
  function log() { return store.get('written_log', {}); }
  function renderWritten(app, id) {
    if (id) return task(app, id);
    var L = log(), cat = (location.hash.split('?c=')[1] || '');
    app.innerHTML = '<div class="hub-head"><div><h1>লিখিত অনুশীলন</h1><p>প্রথমে নিজে লিখুন, তারপর মডেল উত্তর আর মূল্যায়নের চেকলিস্ট দেখে নিজেই নম্বর দিন। খসড়া ফোনে জমা থাকে।</p></div></div>' +
      '<div class="track-tabs">' + [['', 'সব']].concat(CATS).map(function (c) { return '<button class="' + (cat === c[0] ? 'on' : '') + '" data-c="' + c[0] + '">' + c[1] + '</button>'; }).join('') + '</div>' +
      '<div class="card lesson-list" style="padding:0;overflow:hidden">' + W.filter(function (w) { return !cat || w.cat === cat; }).map(function (w) {
        var h = L[w.id] || [], b = h.length ? Math.max.apply(null, h.map(function (x) { return x.p; })) : null;
        return '<a href="#/written/' + w.id + '"><span class="num' + (b != null && b >= 60 ? ' m2' : '') + '">' + icon(w.cat === 'trans' ? 'repeat' : w.cat === 'tech' ? 'zap' : 'pen') + '</span><span style="flex:1;min-width:0"><b>' + esc(w.t) + '</b><small class="muted" style="display:block">' + bn(w.min) + ' মিনিট · প্রায় ' + bn(w.words) + ' শব্দ' + (b != null ? ' · সেরা ' + bn(b) + '%' : '') + '</small></span>' + icon('right') + '</a>';
      }).join('') + '</div>' +
      '<div class="card small muted">' + icon('info') + ' ডিপ্লোমার টেকনিক্যাল লিখিত প্রশ্ন (তাত্ত্বিক ও ব্যবহারিক) প্রতিটি টেকনোলজির পাঠের সঙ্গে ধাপে ধাপে যুক্ত হবে।</div>';
    app.onclick = function (e) { var b = e.target.closest('[data-c]'); if (b) location.hash = '#/written' + (b.getAttribute('data-c') ? '?c=' + b.getAttribute('data-c') : ''); };
  }
  function task(app, id) {
    var w = W.find(function (x) { return x.id === id; }); if (!w) { location.hash = '#/written'; return; }
    var D = store.get('written_draft', {}), draft = D[id] || '', started = null, tm = null;
    app.innerHTML = '<div class="breadcrumb"><a href="#/written">লিখিত অনুশীলন</a> › ' + esc(w.t) + '</div><h1>' + esc(w.t) + '</h1>' +
      '<div class="card"><div class="lesson-body">' + w.task + '</div><div class="row small muted" style="margin-top:8px"><span>' + icon('clock') + ' সময় ' + bn(w.min) + ' মিনিট</span><span>· প্রায় ' + bn(w.words) + ' শব্দ</span></div></div>' +
      '<div class="card"><div class="row" style="margin-bottom:8px"><b style="flex:1">আপনার উত্তর</b><span class="timer" id="tm">' + bn(w.min) + ':০০</span><button class="btn sm ghost" id="st">' + icon('clock') + 'টাইমার চালু</button></div>' +
      '<textarea id="ans" class="written-area" placeholder="এখানে লিখুন… (খাতায় লিখলে শুধু টাইমার চালু করে পরে মডেল উত্তরের সঙ্গে মেলান)">' + esc(draft) + '</textarea>' +
      '<div class="row small muted" style="margin-top:6px"><span id="wc">' + bn(words(draft)) + ' শব্দ</span><span class="spacer"></span><span id="sv"></span></div>' +
      '<button class="btn block" id="show" style="margin-top:10px">' + icon('check') + 'মডেল উত্তর ও মূল্যায়ন দেখুন</button></div><div id="mdl"></div>';
    var ta = app.querySelector('#ans'), svT = null;
    ta.oninput = function () {
      app.querySelector('#wc').textContent = bn(words(ta.value)) + ' শব্দ' + (words(ta.value) > w.words * 1.3 ? ' — শব্দসীমা ছাড়িয়েছে' : '');
      clearTimeout(svT); svT = setTimeout(function () { var X = store.get('written_draft', {}); X[id] = ta.value; store.set('written_draft', X); app.querySelector('#sv').textContent = 'খসড়া সংরক্ষিত'; }, 600);
    };
    app.querySelector('#st').onclick = function () {
      if (tm) return; started = Date.now(); this.disabled = true;
      tm = setInterval(function () {
        var el = app.querySelector('#tm'); if (!el) return clearInterval(tm);
        var s = Math.max(0, w.min * 60 - Math.round((Date.now() - started) / 1000));
        el.textContent = bn(Math.floor(s / 60)) + ':' + bn(String(s % 60).padStart(2, '0')); el.classList.toggle('low', s < 60);
        if (!s) { clearInterval(tm); U.toast('সময় শেষ! এবার মডেল উত্তরের সঙ্গে মিলিয়ে দেখুন'); }
      }, 500);
      ta.focus();
    };
    app.querySelector('#show').onclick = function () {
      clearInterval(tm); this.remove();
      var tot = w.rubric.reduce(function (a, r) { return a + r[1]; }, 0);
      var box = app.querySelector('#mdl');
      box.innerHTML = '<div class="card"><h2 style="margin-top:0">মডেল উত্তর</h2><div class="lesson-body model-ans">' + w.model + '</div></div>' +
        '<div class="card">' + H.tip('<ul>' + w.tips.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>', 'পরীক্ষকের চোখে যা দেখা হয়') + '</div>' +
        '<div class="card"><h3 style="margin-top:0">নিজেকে নম্বর দিন</h3><p class="small muted">মডেল উত্তরের সঙ্গে মিলিয়ে যে অংশগুলো আপনার লেখায় ঠিকঠাক আছে, শুধু সেগুলোতে টিক দিন।</p>' +
        w.rubric.map(function (r, i) { return '<label class="rub"><input type="checkbox" data-p="' + r[1] + '"><span>' + esc(r[0]) + '</span><b>' + bn(r[1]) + '</b></label>'; }).join('') +
        '<div class="row" style="margin-top:10px"><b id="tot">০/' + bn(tot) + '</b><span class="spacer"></span><button class="btn" id="save">' + icon('check') + 'ফলাফল রাখুন</button></div></div>';
      box.querySelectorAll('.rub input').forEach(function (c) { c.onchange = function () { var s = 0; box.querySelectorAll('.rub input:checked').forEach(function (x) { s += +x.getAttribute('data-p'); }); box.querySelector('#tot').textContent = bn(s) + '/' + bn(tot); }; });
      box.querySelector('#save').onclick = function () {
        var s = 0; box.querySelectorAll('.rub input:checked').forEach(function (x) { s += +x.getAttribute('data-p'); });
        var L = log(); (L[id] = L[id] || []).push({ t: Date.now(), s: s, of: tot, p: Math.round(s / tot * 100), w: words(ta.value) }); L[id] = L[id].slice(-10); store.set('written_log', L);
        Prep.activity(); U.toast('ফলাফল রাখা হলো: ' + bn(s) + '/' + bn(tot)); if (s / tot >= 0.8) UI.confetti();
        this.disabled = true;
      };
      box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  }

  /* ---------- ভাইভা ---------- */
  var VS = [
    { id: 'common', t: 'সব পদের সাধারণ প্রশ্ন', q: [
      ['নিজের সম্পর্কে বলুন।', 'এক মিনিটে: নাম, জেলা, শিক্ষাগত যোগ্যতা, বিশেষ দক্ষতা (যেমন কম্পিউটার), আর কেন এই পদে আগ্রহী। মুখস্থ শোনাবেন না; সত্য ও সংক্ষিপ্ত বলুন।'],
      ['Introduce yourself in English.', '“My name is … . I am from … district. I have passed HSC from … in … . I can use MS Word and Excel, and I would like to serve the people through this post.” — ছোট বাক্যে, ধীরে বলুন।'],
      ['এই চাকরিটি কেন চান?', 'জনগণের সেবা করার সুযোগ, স্থায়িত্ব ও নিজের দক্ষতা কাজে লাগানোর কথা বলুন। শুধু “বেতন ভালো” বলবেন না।'],
      ['আপনার জেলা সম্পর্কে কী জানেন?', 'নিজের জেলার নামকরণের প্রচলিত ইতিহাস, বিখ্যাত ব্যক্তি, দর্শনীয় স্থান, প্রধান নদী ও বিখ্যাত পণ্য — অন্তত ৪–৫টি তথ্য জেলা তথ্য বাতায়ন থেকে জেনে যান।'],
      ['আপনার জেলার জেলা প্রশাসক বা উপজেলা নির্বাহী অফিসারের নাম কী?', 'এই ধরনের পদাধিকারী বদলান, তাই নাম এখানে দেওয়া হয়নি। ভাইভার আগের দিন জেলা/উপজেলার সরকারি ওয়েবসাইট থেকে নাম জেনে নিন।'],
      ['মুক্তিযুদ্ধ কত সালে হয়েছিল এবং যুদ্ধক্ষেত্র কয়টি সেক্টরে ভাগ করা হয়েছিল?', '১৯৭১ সালে; সমগ্র দেশকে ১১টি সেক্টরে ভাগ করা হয়েছিল।'],
      ['জাতীয় পতাকার দৈর্ঘ্য ও প্রস্থের অনুপাত কত?', '১০ : ৬। লাল বৃত্তের ব্যাসার্ধ পতাকার দৈর্ঘ্যের পাঁচ ভাগের এক ভাগ।'],
      ['জাতীয় সংগীতের রচয়িতা কে? গানের কতটুকু জাতীয় সংগীত হিসেবে গাওয়া হয়?', 'রবীন্দ্রনাথ ঠাকুর। “আমার সোনার বাংলা” গানের প্রথম ১০ লাইন জাতীয় সংগীত; যন্ত্রসংগীতে প্রথম ৪ লাইন বাজানো হয়।'],
      ['সরকারি কর্মচারীর শৃঙ্খলা বলতে কী বোঝেন?', 'সময়মতো অফিসে আসা, ঊর্ধ্বতনের বৈধ আদেশ পালন, দাপ্তরিক গোপনীয়তা রক্ষা, সততা ও জনগণের সঙ্গে সৌজন্য। শৃঙ্খলাভঙ্গের বিচার হয় “সরকারি কর্মচারী (শৃঙ্খলা ও আপিল) বিধিমালা, ২০১৮” অনুযায়ী।'],
      ['আপনার দুর্বল দিক কী?', 'সত্যিকারের ছোট একটি দুর্বলতা বলুন এবং সেটি কাটাতে কী করছেন তা যোগ করুন — যেমন “ইংরেজিতে কথা বলায় জড়তা ছিল, এখন প্রতিদিন অনুশীলন করছি।”'],
      ['কোনো প্রশ্নের উত্তর জানা না থাকলে কী বলবেন?', '“দুঃখিত স্যার/ম্যাডাম, এই মুহূর্তে আমার জানা নেই।” আন্দাজে ভুল তথ্য বলার চেয়ে বিনয়ের সঙ্গে স্বীকার করা অনেক ভালো।']
    ] },
    { id: 'office', t: 'অফিস সহায়ক ও সমমান', q: [
      ['অফিসে কোনো দর্শনার্থী এলে কী করবেন?', 'সালাম দিয়ে বসতে দেবেন, কী প্রয়োজন জেনে নেবেন, সংশ্লিষ্ট কর্মকর্তাকে জানাবেন বা সঠিক কক্ষ দেখিয়ে দেবেন। কখনো টাকা বা উপহার নেবেন না।'],
      ['এক টেবিল থেকে আরেক টেবিলে ফাইল নেওয়ার সময় কী সতর্কতা নেবেন?', 'ফাইল খুলে পড়বেন না, কারও হাতে দেবেন না, দ্রুত ও নিরাপদে পৌঁছাবেন; গোপন ফাইল আলাদা যত্নে রাখবেন। প্রয়োজনে প্রাপ্তিস্বীকার নেবেন।'],
      ['অফিস খোলার আগে আপনার কাজ কী?', 'নির্ধারিত সময়ের আগে আসা, কক্ষ পরিষ্কার ও গোছানো, পানি ও প্রয়োজনীয় জিনিস প্রস্তুত রাখা, ডাক গ্রহণ ও যথাস্থানে পৌঁছানো।']
    ] },
    { id: 'computer', t: 'অফিস সহকারী, কম্পিউটার অপারেটর ও মুদ্রাক্ষরিক', q: [
      ['আপনার টাইপিং গতি কত?', 'সত্য বলুন। নিয়োগ বিধিতে সাধারণত প্রতি মিনিটে বাংলায় ২০ ও ইংরেজিতে ২০ শব্দ চাওয়া হয় — নিজের বিজ্ঞপ্তিতে চাওয়া গতি মিলিয়ে নিন এবং এই ওয়েবসাইটের টাইপিং পরীক্ষায় অনুশীলন করুন।'],
      ['Ctrl+Z, Ctrl+Y ও Ctrl+S কী কাজ করে?', 'Ctrl+Z: শেষ কাজ বাতিল (Undo); Ctrl+Y: বাতিল করা কাজ আবার (Redo); Ctrl+S: ফাইল সংরক্ষণ (Save)।'],
      ['MS Word-এ মেইল মার্জ কী?', 'একটি চিঠির ছাঁচের সঙ্গে নাম-ঠিকানার তালিকা যুক্ত করে একসঙ্গে অনেক ব্যক্তিগত চিঠি তৈরির সুবিধা।'],
      ['Excel-এ SUM ও AVERAGE ফাংশনের কাজ কী?', 'SUM নির্বাচিত ঘরগুলোর যোগফল দেয়, যেমন =SUM(A1:A10); AVERAGE গড় দেয়, যেমন =AVERAGE(B2:B20)।'],
      ['বিজয় ও অভ্রের মধ্যে পার্থক্য কী?', 'বিজয় একটি বাণিজ্যিক বাংলা কিবোর্ড লেআউট ও সফটওয়্যার; অভ্র বিনামূল্যের, যেখানে ইংরেজি বর্ণে উচ্চারণ লিখে (ফোনেটিক) বাংলা টাইপ করা যায়, পাশাপাশি বিজয়-সদৃশ লেআউটও আছে।']
    ] },
    { id: 'accounts', t: 'হিসাব সহকারী ও ক্যাশিয়ার', q: [
      ['দুতরফা দাখিলা পদ্ধতি কী?', 'প্রতিটি লেনদেনের দুটি দিক — ডেবিট ও ক্রেডিট — সমান অঙ্কে লিপিবদ্ধ করার পদ্ধতি; তাই মোট ডেবিট সবসময় মোট ক্রেডিটের সমান হয়।'],
      ['রেওয়ামিল কেন তৈরি করা হয়?', 'খতিয়ানের হিসাবগুলোর ডেবিট ও ক্রেডিট উদ্বৃত্ত মিলিয়ে হিসাবের গাণিতিক নির্ভুলতা যাচাই করতে।'],
      ['ভাউচার কী?', 'লেনদেনের লিখিত প্রমাণপত্র, যেমন রসিদ, ক্যাশমেমো বা বিল — এর ভিত্তিতেই হিসাবের বইয়ে লেখা হয়।'],
      ['নগদান বইয়ে কোন লেনদেন লেখা হয়?', 'শুধু নগদ টাকা ও (কলাম থাকলে) ব্যাংকের মাধ্যমে প্রাপ্তি ও প্রদানের লেনদেন।']
    ] },
    { id: 'teacher', t: 'প্রাথমিক সহকারী শিক্ষক', q: [
      ['ক্লাসে কোনো শিশু পড়ায় মন না দিলে কী করবেন?', 'কারণ খুঁজব — শারীরিক সমস্যা, পারিবারিক অবস্থা বা পাঠ কঠিন লাগা। গল্প, ছবি, খেলা ও দলগত কাজে তাকে যুক্ত করব; প্রয়োজনে অভিভাবকের সঙ্গে কথা বলব।'],
      ['শিশুদের শাস্তি দেওয়া নিয়ে আপনার মত কী?', 'শিক্ষাপ্রতিষ্ঠানে শারীরিক ও মানসিক শাস্তি নিষিদ্ধ (শিক্ষা মন্ত্রণালয়ের “শারীরিক ও মানসিক শাস্তি রহিতকরণ নীতিমালা, ২০১১”)। ইতিবাচক উৎসাহ, প্রশংসা ও স্নেহের মাধ্যমে শৃঙ্খলা আনব।'],
      ['পাঠ পরিকল্পনা কেন দরকার?', 'কী শেখাব, কীভাবে শেখাব, কত সময়ে এবং শিখন হলো কি না কীভাবে যাচাই করব — তা আগে থেকে ঠিক রাখতে; এতে সময় বাঁচে ও শেখানো গোছানো হয়।'],
      ['শিখনফল বলতে কী বোঝেন?', 'একটি পাঠ শেষে শিক্ষার্থী কী জানবে বা করতে পারবে, তার সুনির্দিষ্ট ও পরিমাপযোগ্য বর্ণনা।']
    ] },
    { id: 'sae', t: 'উপ-সহকারী প্রকৌশলী (ডিপ্লোমা)', q: [
      ['আপনার ডিপ্লোমার ব্যবহারিক কাজ বা ইন্ডাস্ট্রিয়াল অ্যাটাচমেন্ট সম্পর্কে বলুন।', 'কোথায়, কত দিন, কোন কাজ নিজে হাতে করেছেন এবং কী শিখেছেন — নির্দিষ্ট উদাহরণসহ বলুন।'],
      ['সিভিল: কংক্রিটের কিউরিং কেন করা হয়?', 'সিমেন্টের জলযোজন (হাইড্রেশন) চালু রেখে কংক্রিটের কাঙ্ক্ষিত শক্তি অর্জন ও ফাটল রোধ করতে। সাধারণ পোর্টল্যান্ড সিমেন্টে কমপক্ষে ৭ দিন আর্দ্র রাখা হয়।'],
      ['ইলেকট্রিক্যাল: ফিউজ ও সার্কিট ব্রেকারের পার্থক্য কী?', 'অতিরিক্ত কারেন্টে ফিউজের তার গলে সার্কিট বিচ্ছিন্ন করে, পরে ফিউজ বদলাতে হয়; সার্কিট ব্রেকার ট্রিপ করে বিচ্ছিন্ন করে এবং ত্রুটি সারিয়ে আবার চালু করা যায়।'],
      ['মেকানিক্যাল: চার-স্ট্রোক ইঞ্জিনের চারটি স্ট্রোক কী কী?', 'সাকশন (ইনটেক), কম্প্রেশন, পাওয়ার (এক্সপ্যানশন) ও এগজস্ট; এক চক্রে ক্র্যাংকশ্যাফট দুবার ঘোরে।'],
      ['কম্পিউটার: RAM ও ROM-এর পার্থক্য কী?', 'RAM অস্থায়ী (বিদ্যুৎ গেলে তথ্য মুছে যায়), পড়া-লেখা দুটোই চলে; ROM স্থায়ী, মূলত পড়ার জন্য — চালু হওয়ার প্রাথমিক নির্দেশনা (যেমন BIOS/ফার্মওয়্যার) রাখে।']
    ] }
  ];
  var MANNERS = ['দরজায় অনুমতি নিয়ে ঢুকুন, সালাম দিন; বসতে বললে ধন্যবাদ দিয়ে বসুন।', 'মার্জিত, পরিচ্ছন্ন পোশাক; মোবাইল বন্ধ রাখুন।', 'মূল সনদ, প্রবেশপত্র ও প্রয়োজনীয় কাগজের ফটোকপি গুছিয়ে একটি ফাইলে রাখুন।', 'চোখে চোখ রেখে, স্পষ্ট ও শান্ত স্বরে উত্তর দিন; প্রশ্ন শেষ হওয়া পর্যন্ত অপেক্ষা করুন।', 'না জানলে বিনয়ের সঙ্গে স্বীকার করুন; রাজনৈতিক বিতর্ক এড়িয়ে চলুন।', 'বের হওয়ার সময় ধন্যবাদ জানিয়ে সালাম দিন।'];

  var rec = null, chunks = [], stream = null, audioUrl = null;
  function stopRec() { try { if (rec && rec.state !== 'inactive') rec.stop(); } catch (e) { } if (stream) stream.getTracks().forEach(function (t) { t.stop(); }); stream = null; }
  window.addEventListener('hashchange', function () { stopRec(); if (audioUrl) { URL.revokeObjectURL(audioUrl); audioUrl = null; } });

  function renderViva(app, sid) {
    var p = window.Track ? Track.profile() : {}, def = { teacher: 'teacher', accounts: 'accounts', typist: 'computer', operator: 'computer', sae: 'sae', g20: 'office' }[p.exam] || 'common';
    var set = VS.find(function (s) { return s.id === (sid || def); }) || VS[0], i = 0, done = store.get('viva_done', {});
    var canRec = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    app.innerHTML = '<div class="hub-head"><div><h1>ভাইভা প্রস্তুতি</h1><p>প্রশ্ন দেখে ভাবুন, জোরে উত্তর বলুন' + (canRec ? ', চাইলে নিজের উত্তর রেকর্ড করে শুনুন' : '') + ' — তারপর মডেল উত্তরের সঙ্গে মেলান।</p></div></div>' +
      '<div class="track-tabs">' + VS.map(function (s) { return '<button class="' + (s === set ? 'on' : '') + '" data-set="' + s.id + '">' + esc(s.t) + '</button>'; }).join('') + '</div>' +
      '<div class="card viva-card" id="vc"></div>' +
      '<div class="card"><h3 style="margin-top:0">' + icon('award') + ' ভাইভা বোর্ডে আচরণ</h3><ul class="small">' + MANNERS.map(function (m) { return '<li>' + m + '</li>'; }).join('') + '</ul></div>';
    var vc = app.querySelector('#vc'), tm = null;
    function draw() {
      clearInterval(tm); stopRec();
      var q = set.q[i], key = set.id + ':' + i;
      vc.innerHTML = '<div class="row small muted"><span>প্রশ্ন ' + bn(i + 1) + '/' + bn(set.q.length) + '</span><span class="spacer"></span>' + (done[key] ? '<span class="chip">অনুশীলন হয়েছে ✓</span>' : '') + '</div>' +
        '<h2 style="margin:10px 0 14px">' + esc(q[0]) + '</h2>' +
        '<div class="row"><button class="btn soft" id="think">' + icon('clock') + 'ভাবার জন্য ৩০ সেকেন্ড</button>' + (canRec ? '<button class="btn ghost" id="rec">' + icon('mic') + 'উত্তর রেকর্ড</button>' : '') + '<span class="timer" id="vt" style="display:none"></span></div>' +
        '<div id="play"></div>' +
        '<details class="model" style="margin-top:12px"><summary class="btn ghost sm" style="display:inline-flex">' + icon('bulb') + 'মডেল উত্তর ও পরামর্শ</summary><div class="explain" style="margin-top:8px">' + esc(q[1]) + '</div></details>' +
        '<div class="row" style="margin-top:14px"><button class="btn ghost sm" id="pv"' + (i ? '' : ' disabled') + '>' + icon('left') + 'আগের</button><span class="spacer"></span><button class="btn sm" id="nx">' + (i < set.q.length - 1 ? 'অনুশীলন হলো, পরের' + icon('right') : icon('check') + 'শেষ') + '</button></div>';
    }
    function countdown(sec, done2) {
      var vt = vc.querySelector('#vt'), end = Date.now() + sec * 1000; vt.style.display = '';
      clearInterval(tm);
      tm = setInterval(function () {
        if (!vt.isConnected) return clearInterval(tm);
        var s = Math.max(0, Math.ceil((end - Date.now()) / 1000)); vt.textContent = bn(Math.floor(s / 60)) + ':' + bn(String(s % 60).padStart(2, '0'));
        if (!s) { clearInterval(tm); done2 && done2(); }
      }, 250);
    }
    vc.onclick = function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.id === 'think') { countdown(30, function () { U.toast('এবার জোরে উত্তর বলুন!'); }); return; }
      if (b.id === 'rec') {
        if (rec && rec.state === 'recording') { stopRec(); return; }
        navigator.mediaDevices.getUserMedia({ audio: true }).then(function (s) {
          stream = s; chunks = []; rec = new MediaRecorder(s);
          rec.ondataavailable = function (ev) { if (ev.data.size) chunks.push(ev.data); };
          rec.onstop = function () {
            clearInterval(tm);
            var rb = vc.querySelector('#rec'); if (rb) { rb.innerHTML = icon('mic') + 'আবার রেকর্ড'; rb.classList.remove('red'); }
            if (!chunks.length || !vc.querySelector('#play')) return;
            if (audioUrl) URL.revokeObjectURL(audioUrl);
            audioUrl = URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || 'audio/webm' }));
            vc.querySelector('#play').innerHTML = '<audio controls src="' + audioUrl + '" style="width:100%;margin-top:10px"></audio><div class="small muted">রেকর্ডটি শুধু এই পাতায় আছে; পাতা বদলালে মুছে যাবে, কোথাও পাঠানো হয় না।</div>';
          };
          rec.start(); b.innerHTML = icon('stop') + 'থামান'; b.classList.add('red');
          countdown(90, stopRec);
        }).catch(function () { U.toast('মাইক্রোফোন ব্যবহারের অনুমতি পাওয়া যায়নি'); });
        return;
      }
      if (b.id === 'pv') { i--; draw(); return; }
      if (b.id === 'nx') {
        done[set.id + ':' + i] = Date.now(); store.set('viva_done', done); Prep.activity();
        if (i < set.q.length - 1) { i++; draw(); } else { UI.confetti(); U.toast('এই সেটের সব প্রশ্ন অনুশীলন হলো!'); draw(); }
      }
    };
    app.onclick = function (e) { var b = e.target.closest('[data-set]'); if (b) location.hash = '#/viva/' + b.getAttribute('data-set'); };
    draw();
  }

  window.Written = { render: renderWritten, list: W };
  window.Viva = { render: renderViva, sets: VS };
})();
