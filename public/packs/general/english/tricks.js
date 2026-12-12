/* মনে রাখার কৌশল: ইংরেজি (TRICKS.subjects) */
TRICKS.subjects.english = [
  {
    id: 's-rule', t: 'Subject-Verb Agreement: একটিই “s”',
    b: '<p>Present Indefinite-এ সাধারণত s একবারই বসে — হয় subject-এ (বহুবচন), নয়তো verb-এ (একবচন subject হলে)।</p>' +
      H.mn('<b>The boy play<u>s</u>.</b> — s গেল verb-এ।<br><b>The boy<u>s</u> play.</b> — s গেল subject-এ, verb খালি।') +
      H.warn('অনিয়মিত বহুবচনে subject-এ s থাকে না, তবু বহুবচন: The children play. The people are happy.'),
    q: ['“The boys ___ football.” — plays না play?', 'play — subject বহুবচন (s আছে), তাই verb-এ s হবে না']
  },
  {
    id: 'inonat', t: 'In-On-At: উল্টো পিরামিড',
    b: H.fig('<svg viewBox="0 0 520 220" xmlns="http://www.w3.org/2000/svg" font-family="Noto Sans Bengali, sans-serif">' +
      '<polygon points="20,20 500,20 380,90 140,90" fill="#2563eb" opacity=".15"/><polygon points="140,95 380,95 320,155 200,155" fill="#7c3aed" opacity=".15"/><polygon points="200,160 320,160 260,210" fill="#e8344a" opacity=".15"/>' +
      '<text x="260" y="48" text-anchor="middle" font-size="18" font-weight="700" fill="#2563eb">IN</text><text x="260" y="72" text-anchor="middle" font-size="12" fill="currentColor">সাল, মাস, ঋতু, শতক · দেশ, শহর</text>' +
      '<text x="260" y="120" text-anchor="middle" font-size="18" font-weight="700" fill="#7c3aed">ON</text><text x="260" y="142" text-anchor="middle" font-size="12" fill="currentColor">বার, তারিখ · রাস্তা, তল</text>' +
      '<text x="260" y="185" text-anchor="middle" font-size="16" font-weight="700" fill="#e8344a">AT</text><text x="260" y="203" text-anchor="middle" font-size="11" fill="currentColor">নির্দিষ্ট সময় · বিন্দু</text></svg>', 'বড় পরিসরে in, মাঝারিতে on, নির্দিষ্ট বিন্দুতে at') +
      H.ex('in 1971, in March, in winter · on Friday, on 16 December · at 5 pm, at noon<br>in Dhaka · on Mirpur Road, on the table · at the gate'),
    q: ['তারিখের আগে কোন preposition বসে?', 'on — যেমন on 16 December']
  },
  {
    id: 'pairs', t: 'গুলিয়ে যাওয়া শব্দজোড়া',
    b: H.tbl(['জোড়া', 'স্মরণসূত্র'], [
      ['Affect / Effect', '<b>RAVEN</b>: Remember — Affect is a Verb, Effect is a Noun'],
      ['Principal / Principle', 'The princi<b>pal</b> is your <b>pal</b> (ব্যক্তি); principle হলো নীতি'],
      ['Stationary / Stationery', 'station<b>e</b>ry — <b>e</b> for <b>envelope</b> (লেখার সামগ্রী); stationary = স্থির'],
      ['Desert / Dessert', 'de<b>ss</b>ert-এ দুই s — মিষ্টি সবাই দুবার চায়'],
      ['Complement / Compliment', 'compl<b>e</b>ment <b>completes</b> (পরিপূরক); compliment = প্রশংসা'],
      ['Advice / Advise', 'adv<b>ice</b> — ice বস্তু, তাই noun; advi<b>s</b>e — verb'],
      ['Lose / Loose', 'lose একটি o হারিয়ে ফেলেছে (হারানো); loose-এ দুই o — ঢিলেঢালা']
    ]),
    q: ['Affect ও Effect-এর মধ্যে কোনটি verb?', 'Affect (RAVEN: Affect Verb, Effect Noun)']
  },
  {
    id: 'spelling', t: 'কঠিন বানানের ছোট্ট গল্প',
    b: H.tbl(['বানান', 'স্মরণসূত্র'], [
      ['Necessary', 'one <b>C</b>ollar, two <b>S</b>leeves — একটি c, দুটি s'],
      ['Accommodate', 'দুটি খাট, দুটি তোশক — cc, mm'],
      ['Separate', 'there is <b>a rat</b> in sep<b>a rat</b>e'],
      ['Committee', 'm, t, e — তিনটিই দ্বিগুণ'],
      ['Rhythm', '<b>R</b>hythm <b>H</b>elps <b>Y</b>our <b>T</b>wo <b>H</b>ips <b>M</b>ove'],
      ['Definitely', 'ভেতরে আছে <b>finite</b>'],
      ['Believe', 'never be<b>lie</b>ve a <b>lie</b>'],
      ['Government', 'govern + ment — n হারাবেন না'],
      ['Friend', 'fri<b>end</b> — a friend till the <b>end</b>']
    ]),
    q: ['“Necessary” বানানে কয়টি c ও কয়টি s?', 'একটি c, দুটি s (one Collar, two Sleeves)']
  },
  {
    id: 'roots', t: 'শব্দমূল ধরে শব্দভান্ডার',
    src: 'নরম্যান লুইসের বিখ্যাত বই “Word Power Made Easy” (১৯৪৯)-এর মূল পদ্ধতি',
    b: '<p>একটি মূল শিখলে একসঙ্গে পাঁচ-দশটি শব্দের অর্থ বোঝা যায়, অচেনা শব্দের অর্থও আন্দাজ করা যায়।</p>' +
      H.tbl(['মূল', 'অর্থ', 'শব্দ'], [
        ['bene', 'ভালো', 'benefit, benevolent (দয়ালু), benefactor'], ['mal', 'মন্দ', 'malnutrition, malpractice, malevolent (বিদ্বেষপূর্ণ)'],
        ['omni', 'সব', 'omnipotent (সর্বশক্তিমান), omniscient (সর্বজ্ঞ), omnipresent'], ['chron', 'সময়', 'chronology, chronic (দীর্ঘস্থায়ী), synchronise'],
        ['phil', 'ভালোবাসা', 'philanthropy (মানবপ্রেম), philosophy, bibliophile'], ['phobia', 'ভয়', 'hydrophobia (জলাতঙ্ক), xenophobia'],
        ['ante / anti', 'আগে / বিপক্ষে', 'antecedent, anti-corruption'], ['graph', 'লেখা', 'autograph, biography, calligraphy']
      ]),
    q: ['“Omniscient” শব্দের অর্থ কী এবং কেন?', 'সর্বজ্ঞ — omni (সব) + scient (জানা)']
  },
  {
    id: 'irregular', t: 'অনিয়মিত Verb: পরিবারে ভাগ করে',
    b: H.tbl(['পরিবার', 'উদাহরণ'], [
      ['তিন রূপই এক', 'cut-cut-cut, put, hit, let, set, shut, cost, hurt'],
      ['i → a → u', 'sing-sang-sung, drink-drank-drunk, swim-swam-swum, ring-rang-rung, begin-began-begun'],
      ['-ought / -aught', 'buy-bought, think-thought, bring-brought, catch-caught, teach-taught'],
      ['শেষে -n', 'write-wrote-written, take-took-taken, give-gave-given, eat-ate-eaten']
    ]) + H.tip('আলাদা আলাদা ১০০টি verb নয়, চার-পাঁচটি পরিবার মনে রাখুন; নতুন verb এলে কোন পরিবারের, তা মিলিয়ে নিন।'),
    q: ['“begin”-এর past participle কী?', 'begun (i → a → u পরিবার: begin-began-begun)']
  },
  {
    id: 'tense', t: 'বারোটি Tense একটি ছকে',
    b: '<p>বারোটি tense আলাদা নয় — তিন কাল আর চার রূপ মিলে তৈরি। রূপের “চিহ্ন” মনে রাখুন:</p>' +
      H.tbl(['রূপ', 'চিহ্ন', 'Present', 'Past', 'Future'], [
        ['Indefinite', 'মূল verb', 'I write', 'I wrote', 'I will write'],
        ['Continuous', 'be + ing', 'I am writing', 'I was writing', 'I will be writing'],
        ['Perfect', 'have + V3', 'I have written', 'I had written', 'I will have written'],
        ['Perfect Continuous', 'have been + ing', 'I have been writing', 'I had been writing', 'I will have been writing']
      ]) + H.mn('<b>be + ing = চলমান, have + V3 = সম্পন্ন</b> — দুটি জুড়লে Perfect Continuous।'),
    q: ['Present Perfect-এর গঠন কী?', 'Subject + have/has + Verb-এর past participle (V3)']
  },
  {
    id: 'narration', t: 'Narration: কালের সিঁড়ি এক ধাপ পেছনে',
    b: H.tbl(['Direct', 'Indirect'], [['am / is', 'was'], ['are', 'were'], ['has / have', 'had'], ['will / shall', 'would / should'], ['can / may', 'could / might'], ['this / these', 'that / those'], ['here / now', 'there / then'], ['today / tonight', 'that day / that night'], ['tomorrow', 'the next day'], ['yesterday', 'the previous day']]) +
      H.warn('চিরন্তন সত্যে কাল বদলায় না: The teacher said that the earth <b>moves</b> round the sun.'),
    q: ['Indirect speech-এ “tomorrow” কী হয়?', 'the next day']
  },
  {
    id: 'article', t: 'A না An: বানান নয়, উচ্চারণ দেখুন',
    b: H.mn('উচ্চারণ স্বরধ্বনি দিয়ে শুরু হলে <b>an</b>, ব্যঞ্জনধ্বনি দিয়ে শুরু হলে <b>a</b>।') +
      H.tbl(['an', 'a'], [['an hour (h নীরব)', 'a university (ইউ — y-ধ্বনি)'], ['an honest man', 'a European'], ['an MP (এম — এ-ধ্বনি)', 'a one-taka note (ওয়ান — w-ধ্বনি)']]),
    q: ['“___ university” — a না an?', 'a — উচ্চারণ শুরু হয় “ইউ” (y-ধ্বনি) দিয়ে']
  },
  {
    id: 'voice', t: 'Passive Voice: তিন ধাপের সূত্র',
    b: '<ol><li>Object-কে সামনে আনুন।</li><li>Tense অনুযায়ী be-এর রূপ + verb-এর V3।</li><li>শেষে by + subject (প্রয়োজন হলে)।</li></ol>' +
      H.tbl(['Tense', 'Passive গঠন', 'উদাহরণ'], [['Present Indefinite', 'am/is/are + V3', 'A letter is written by him.'], ['Past Indefinite', 'was/were + V3', 'A letter was written by him.'], ['Continuous', 'be + being + V3', 'A letter is being written.'], ['Perfect', 'have/has/had + been + V3', 'A letter has been written.'], ['Modal', 'modal + be + V3', 'A letter will be written.']]),
    q: ['Present Continuous-এর passive গঠন কী?', 'am/is/are + being + V3']
  },
  {
    id: 'idiom', t: 'Idiom: দৃশ্য কল্পনা করে',
    b: H.tbl(['Idiom', 'অর্থ', 'দৃশ্য'], [
      ['A piece of cake', 'খুব সহজ কাজ', 'এক টুকরো কেক খাওয়ার মতোই সহজ'],
      ['Burn the midnight oil', 'রাত জেগে পরিশ্রম করা', 'মাঝরাতে হারিকেনের তেল পুড়ছে'],
      ['Once in a blue moon', 'কালেভদ্রে', 'নীল চাঁদ কদাচিৎ দেখা যায়'],
      ['Break the ice', 'আড়ষ্টতা কাটানো', 'বরফ ভেঙে পথ করে দেওয়া'],
      ['Bite the bullet', 'কষ্টকর কিছু মেনে নেওয়া', 'ব্যথা সইতে দাঁতে বুলেট চেপে ধরা']
    ]),
    q: ['“Once in a blue moon” অর্থ কী?', 'কালেভদ্রে, খুব কম']
  }
];
