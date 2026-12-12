/* English grammar: Noun-Pronoun, Adjective-Degree, Adverb, Conjunction, Clause-Phrase, Conditionals-Causative, Right Form of Verbs, Question Tag-Wish */
addLessons('english', [
  /* ------------------------------------------------------------ */
  {
    id: 'en-noun-pronoun', title: 'Noun ও Pronoun', summary: 'Noun-এর প্রকার, Countable-Uncountable, Number-এর বিশেষ নিয়ম, Pronoun-এর প্রকার ও Case',
    intro: 'Noun ও Pronoun থেকে প্রশ্ন আসে মূলত চার জায়গা থেকে: কোন noun কোন প্রকারের, কোন noun-এর plural হয় না, কোন verb বসবে (singular না plural), আর preposition-এর পরে I না me। নিয়মগুলো ছোট ছোট তালিকায় মুখস্থ করলে এই অংশে প্রায় কোনো নম্বর হারাতে হয় না।',
    html:
      '<h2>Noun-এর পাঁচ প্রকার</h2>' +
      H.tbl(['প্রকার', 'কী বোঝায়', 'উদাহরণ'], [
        ['Proper Noun', 'নির্দিষ্ট ব্যক্তি, স্থান বা বস্তুর নাম', 'Rahim, Dhaka, the Padma, Bangladesh'],
        ['Common Noun', 'একই জাতের সবাইকে বোঝায়', 'boy, city, river, book'],
        ['Collective Noun', 'একদল ব্যক্তি বা বস্তুকে একটি একক হিসেবে', 'team, army, family, jury, committee, crowd, flock'],
        ['Material Noun', 'যে বস্তু গোনা যায় না, মাপা যায়', 'gold, water, rice, cotton, iron'],
        ['Abstract Noun', 'গুণ, অবস্থা বা কাজের নাম — ধরা-ছোঁয়া যায় না', 'honesty, childhood, freedom, beauty, laughter']
      ]) +
      H.mn('Proper = নাম, Common = জাত, Collective = দল, Material = বস্তু, Abstract = গুণ বা অবস্থা।', 'এক লাইনে পাঁচ প্রকার') +
      '<h2>Countable ও Uncountable</h2>' +
      '<p>যা গোনা যায় (book, boy) তার plural হয় এবং a/an বসে। যা গোনা যায় না তার plural হয় না, a/an বসে না; পরিমাণ বোঝাতে <b>a piece of, an item of, some, much, little</b> বসে।</p>' +
      H.tbl(['সবসময় Uncountable (s হয় না)', 'সঠিক ব্যবহার'], [
        ['information, advice, furniture, luggage, baggage', 'a piece of advice, two items of furniture'],
        ['equipment, machinery, scenery, poetry, news', 'The scenery of Cox’s Bazar is beautiful.'],
        ['knowledge, homework, traffic, bread, money', 'He has much knowledge (many knowledges ✗)']
      ]) +
      H.warn('furnitures, informations, advices, sceneries, poetries, luggages — সবগুলোই ভুল।') +
      '<h2>Number-এর বিশেষ নিয়ম</h2>' +
      H.tbl(['ধরন', 'শব্দ', 'Verb'], [
        ['সবসময় plural রূপে', 'scissors, trousers, spectacles, tongs, thanks, goods, riches, premises, alms', 'plural'],
        ['দেখতে singular কিন্তু plural অর্থে', 'cattle, police, people, poultry, gentry', 'plural: The police have come.'],
        ['দেখতে plural কিন্তু singular অর্থে', 'news, mathematics, physics, economics, measles, innings', 'singular: The news is true.'],
        ['singular ও plural একই', 'sheep, deer, fish, swine, series, species, aircraft', 'অর্থ অনুযায়ী']
      ]) +
      H.tbl(['Singular', 'Plural', 'Singular', 'Plural'], [
        ['datum', 'data', 'criterion', 'criteria'], ['phenomenon', 'phenomena', 'crisis', 'crises'], ['analysis', 'analyses', 'basis', 'bases'],
        ['medium', 'media', 'memorandum', 'memoranda'], ['radius', 'radii', 'stimulus', 'stimuli'], ['curriculum', 'curricula', 'alumnus', 'alumni'],
        ['mother-in-law', 'mothers-in-law', 'passer-by', 'passers-by'], ['commander-in-chief', 'commanders-in-chief', 'man-servant', 'men-servants']
      ]) +
      H.tip('যৌগিক noun-এ মূল শব্দটি plural হয়: mothers-in-law, passers-by। তবে man/woman দিয়ে শুরু হলে দুটিই বদলায়: men-servants, women-doctors।') +
      '<h2>Collective Noun-এর সঙ্গে Verb</h2>' +
      '<ul><li>দলটি একটি একক হিসেবে কাজ করলে verb singular: <b>The committee has</b> made its decision.</li><li>সদস্যরা আলাদা আলাদা মত দিলে verb plural: <b>The jury were</b> divided in their opinions.</li></ul>' +
      '<h2>Pronoun-এর প্রকার</h2>' +
      H.tbl(['প্রকার', 'শব্দ', 'উদাহরণ'], [
        ['Personal', 'I, we, you, he, she, it, they', 'They are students.'],
        ['Reflexive', 'myself, himself, themselves (কাজ নিজের ওপর ফেরে)', 'He hurt himself.'],
        ['Emphatic', 'একই শব্দ, জোর দিতে', 'I myself saw it.'],
        ['Demonstrative', 'this, that, these, those', 'This is my pen.'],
        ['Relative', 'who, whom, whose, which, that', 'The boy who came is my brother.'],
        ['Interrogative', 'who, what, which, whom', 'Who are you?'],
        ['Indefinite', 'one, someone, anybody, all, none, few', 'Somebody has taken my pen.'],
        ['Distributive', 'each, either, neither', 'Each of the boys has a book.'],
        ['Reciprocal', 'each other (দুজন), one another (অনেকে)', 'The two brothers love each other.']
      ]) +
      '<h2>Case of Pronoun</h2>' +
      '<ul><li>Preposition-এর পরে objective case: <b>between you and me</b>, for him and me, with us</li><li>Let-এর পরে objective: <b>Let him and me</b> go.</li><li>than/as-এর পরে তুলনা অনুযায়ী: He is taller than <b>I</b> (am).</li><li>be verb-এর পরে (formal): It is <b>I</b>.</li><li>one → one’s: One should do <b>one’s</b> duty.</li></ul>' +
      '<h2>Pronoun-এর ক্রম</h2>' +
      H.key('<b>২-৩-১ নিয়ম</b>: ভালো কাজে আগে second person, তারপর third, শেষে first — <b>You, he and I</b> will go. দোষ স্বীকারে উল্টো, <b>১-২-৩</b>: <b>I, you and he</b> are to blame.', 'ক্রম মনে রাখুন', 'flag'),
    tricks: [
      { t: '২-৩-১ নিয়ম', b: 'ভালো কাজে অন্যকে আগে সম্মান: You, he and I। দোষ স্বীকারে নিজে আগে: I, you and he are to blame।' },
      { t: 'Uncountable-এর “ফার্নিচার পরিবার”', b: 'furniture, luggage, baggage, equipment, machinery — পুরো একটি “গোছা” বোঝায়, তাই s হয় না; গুনতে হলে a piece of বা an item of।' },
      { t: 'Preposition দেখলেই object', b: 'between you and me, with him, for us — preposition-এর পরে I, he, she, we, they বসে না।' }
    ],
    traps: [
      { t: 'Police ও Cattle', b: 'সবসময় plural verb: The police have arrested the thief. Cattle are grazing in the field.' },
      { t: 'News ও Mathematics', b: 'শেষে s থাকলেও singular: The news is true. Mathematics is my favourite subject.' },
      { t: 'its না it’s', b: 'its = এর (possessive), it’s = it is। The dog wagged its tail.' }
    ],
    asked: [
      { q: 'Which one is correct: furnitures / a furniture / pieces of furniture?', note: 'pieces of furniture — furniture uncountable' },
      { q: 'The plural of “passer-by”', note: 'passers-by' },
      { q: 'Between you and ___ (I/me)', note: 'me — preposition-এর পরে objective case' },
      { q: 'The plural of “datum / criterion / phenomenon”', note: 'data, criteria, phenomena' }
    ],
    sheet: '<ul><li>Noun: Proper, Common, Collective, Material, Abstract</li><li>Uncountable (s নয়): information, advice, furniture, luggage, equipment, machinery, scenery, poetry, news</li><li>সবসময় plural verb: police, cattle, people; scissors, trousers, spectacles</li><li>দেখতে plural, আসলে singular: news, mathematics, physics, measles</li><li>datum–data, criterion–criteria, phenomenon–phenomena, crisis–crises, radius–radii</li><li>mother-in-law → mothers-in-law, passer-by → passers-by, man-servant → men-servants</li><li>Preposition ও let-এর পরে objective: between you and me</li><li>ক্রম: ভালো কাজে 2-3-1, দোষে 1-2-3</li><li>each other (দুজন), one another (বহু)</li></ul>',
    quiz: [
      { q: 'Which is a collective noun?', o: ['jury', 'honesty', 'gold', 'Dhaka'], a: 0, e: 'jury একদল বিচারককে একক হিসেবে বোঝায়।' },
      { q: '“Honesty” is a/an —', o: ['Abstract noun', 'Material noun', 'Common noun', 'Collective noun'], a: 0, e: 'গুণের নাম — Abstract noun।' },
      { q: 'Choose the correct sentence.', o: ['He gave me a piece of advice.', 'He gave me many advices.', 'He gave me an advice.', 'He gave me advices.'], a: 0, e: 'advice uncountable; a piece of advice।' },
      { q: 'The plural of “mother-in-law” is —', o: ['mothers-in-law', 'mother-in-laws', 'mothers-in-laws', 'mother-in-law’s'], a: 0, e: 'মূল শব্দ mother plural হয়।' },
      { q: 'The plural of “phenomenon” is —', o: ['phenomena', 'phenomenons', 'phenomenas', 'phenomenon'], a: 0, e: 'গ্রিক শব্দ: -on → -a।' },
      { q: 'The news ___ true.', o: ['is', 'are', 'were', 'have been'], a: 0, e: 'news singular।' },
      { q: 'The police ___ arrested the thief.', o: ['have', 'has', 'is', 'was'], a: 0, e: 'police সবসময় plural verb নেয়।' },
      { q: 'Between you and ___, he is not honest.', o: ['me', 'I', 'myself', 'mine'], a: 0, e: 'between preposition — objective case me।' },
      { q: 'Choose the correct order when admitting a fault:', o: ['I, you and he are to blame.', 'You, he and I are to blame.', 'He, I and you are to blame.', 'You, I and he are to blame.'], a: 0, e: 'দোষ স্বীকারে 1-2-3 ক্রম।' },
      { q: 'One should do ___ duty.', o: ['one’s', 'his', 'their', 'your'], a: 0, e: 'one-এর possessive one’s।' },
      { q: '“Each other” is a —', o: ['Reciprocal pronoun', 'Reflexive pronoun', 'Relative pronoun', 'Distributive pronoun'], a: 0, e: 'পারস্পরিক সম্পর্ক বোঝায়।' },
      { q: '“He hurt himself.” — “himself” is a —', o: ['Reflexive pronoun', 'Emphatic pronoun', 'Personal pronoun', 'Indefinite pronoun'], a: 0, e: 'কাজ subject-এর ওপরই ফিরেছে।' },
      { q: 'Which word is always used in the plural?', o: ['scissors', 'news', 'information', 'furniture'], a: 0, e: 'scissors সবসময় plural।' },
      { q: 'The dog wagged ___ tail.', o: ['its', 'it’s', 'it', 'its’'], a: 0, e: 'its = possessive; it’s = it is।' }
    ],
    flash: [['Noun-এর ৫ প্রকার', 'Proper, Common, Collective, Material, Abstract'], ['advice-এর একটি', 'a piece of advice'], ['plural of criterion', 'criteria'], ['plural of passer-by', 'passers-by'], ['police/cattle-এর verb', 'সবসময় plural'], ['news/mathematics-এর verb', 'singular'], ['দোষ স্বীকারে pronoun-এর ক্রম', 'I, you and he (1-2-3)']]
  },
  /* ------------------------------------------------------------ */
  {
    id: 'en-adj-degree', title: 'Adjective ও Degree of Comparison', summary: 'Adjective-এর প্রকার, few-a few-the few, degree গঠন, Latin comparative, degree-এর নিয়ম',
    intro: 'Adjective অংশে প্রশ্ন আসে তিন রকম: সঠিক degree বসানো (taller না tallest), few/a few/little-এর পার্থক্য আর “senior to” ধরনের Latin comparative। প্রতিটির পেছনে একটি করে সহজ যুক্তি আছে।',
    html:
      '<h2>Adjective-এর প্রকার</h2>' +
      H.tbl(['প্রকার', 'উদাহরণ'], [
        ['Quality (গুণ)', 'good, honest, red, tall'], ['Quantity (পরিমাণ)', 'some, much, little, enough, whole'], ['Number (সংখ্যা)', 'one, first, many, few, several'],
        ['Demonstrative', 'this, that, these, those, such'], ['Interrogative', 'what, which, whose (+ noun)'], ['Possessive', 'my, your, his, their'], ['Distributive', 'each, every, either, neither']
      ]) +
      '<h2>few, a few, the few — little, a little, the little</h2>' +
      H.tbl(['শব্দ', 'অর্থ', 'উদাহরণ'], [
        ['few (countable)', 'প্রায় নেই — negative ভাব', 'Few people trust him.'],
        ['a few', 'কয়েকটি আছে — positive ভাব', 'A few friends came to help.'],
        ['the few', 'যে অল্প কয়টি আছে, তার সবগুলো', 'I gave him the few books I had.'],
        ['little (uncountable)', 'প্রায় নেই', 'There is little hope.'],
        ['a little', 'কিছু আছে', 'There is a little milk in the jug.'],
        ['the little', 'যে অল্পটুকু আছে, সবটুকু', 'He spent the little money he had.']
      ]) +
      '<h2>Degree গঠনের নিয়ম</h2>' +
      H.tbl(['নিয়ম', 'Positive', 'Comparative', 'Superlative'], [
        ['এক syllable: + er, + est', 'tall', 'taller', 'tallest'], ['শেষে e: + r, + st', 'wise', 'wiser', 'wisest'],
        ['স্বর + এক ব্যঞ্জন: ব্যঞ্জন দ্বিত্ব', 'big', 'bigger', 'biggest'], ['শেষে ব্যঞ্জন + y: y → i', 'happy', 'happier', 'happiest'],
        ['দীর্ঘ শব্দ: more, most', 'beautiful', 'more beautiful', 'most beautiful']
      ]) +
      H.tbl(['Positive', 'Comparative', 'Superlative'], [
        ['good / well', 'better', 'best'], ['bad / ill', 'worse', 'worst'], ['little', 'less', 'least'], ['much / many', 'more', 'most'],
        ['far', 'farther / further', 'farthest / furthest'], ['old', 'older / elder', 'oldest / eldest'], ['late', 'later / latter', 'latest / last'], ['near', 'nearer', 'nearest / next']
      ]) +
      '<ul><li><b>elder, eldest</b> শুধু একই পরিবারের সদস্যদের জন্য, এবং elder-এর পরে than বসে না।</li><li><b>later/latest</b> সময়ের ক্ষেত্রে; <b>latter</b> = দুটির মধ্যে দ্বিতীয়টি; <b>last</b> = ক্রমের শেষটি।</li><li><b>farther</b> দূরত্ব; <b>further</b> অতিরিক্ত (further information)।</li></ul>' +
      '<h2>Latin Comparative: than নয়, to</h2>' +
      H.key('superior <b>to</b>, inferior <b>to</b>, senior <b>to</b>, junior <b>to</b>, prior <b>to</b>, anterior <b>to</b>, posterior <b>to</b>, preferable <b>to</b>; prefer A <b>to</b> B।', '-ior মানেই to', 'star') +
      '<h2>Degree-এর গুরুত্বপূর্ণ নিয়ম</h2>' +
      '<ul><li>দুজনের তুলনায় comparative: He is the <b>taller</b> of the two.</li><li>“যত … তত”: <b>The more</b> you read, <b>the more</b> you learn.</li><li>than any other + singular noun: Dhaka is bigger than any other <b>city</b> in Bangladesh.</li><li>one of the + superlative + plural noun: one of the <b>best players</b>.</li><li>একই জিনিসের তুলনা: The climate of Dhaka is hotter than <b>that of</b> Sylhet.</li><li>দুবার degree ✗: more better, most fastest।</li><li>Absolute adjective-এর degree হয় না: perfect, unique, round, square, complete, ideal, chief, supreme।</li></ul>' +
      '<h2>Adjective-এর ক্রম (OSASCOMP)</h2>' +
      H.mn('<b>O</b>pinion – <b>S</b>ize – <b>A</b>ge – <b>S</b>hape – <b>C</b>olour – <b>O</b>rigin – <b>M</b>aterial – <b>P</b>urpose<br>a lovely little old round red Chinese wooden tea table', 'ক্রম'),
    tricks: [
      { t: 'OSASCOMP', b: 'Opinion-Size-Age-Shape-Colour-Origin-Material-Purpose: a beautiful old red house।' },
      { t: '-ior শব্দে to', b: 'superior, inferior, senior, junior, prior — শেষে -ior থাকলে than নয়, to। সঙ্গে preferable ও prefer-ও to নেয়।' },
      { t: 'The + comparative, the + comparative', b: '“যত বেশি..., তত বেশি...” — The harder you work, the better you do।' }
    ],
    traps: [
      { t: 'more better ✗', b: 'দুবার comparative চিহ্ন ভুল: more better ✗ → better ✓; most fastest ✗ → fastest ✓।' },
      { t: 'than any other', b: 'একই দলের সঙ্গে তুলনায় other বাদ দিলে নিজের সঙ্গেও তুলনা হয়ে যায়: taller than any boy in the class ✗ → any other boy ✓।' },
      { t: 'elder than ✗', b: 'My elder brother ✓, He is older than me ✓, He is elder than me ✗।' }
    ],
    asked: [
      { q: 'He is senior ___ me.', note: 'to' },
      { q: 'Comparative of “far” (distance)', note: 'farther' },
      { q: 'He is the ___ of the two brothers. (tall)', note: 'taller — দুজনের মধ্যে comparative' },
      { q: 'Correct: “most unique” or “unique”?', note: 'unique — absolute adjective-এর degree হয় না' }
    ],
    sheet: '<ul><li>few = প্রায় নেই; a few = কিছু আছে; the few = অল্প যা আছে সব (little একইভাবে uncountable-এ)</li><li>good–better–best, bad–worse–worst, little–less–least, far–farther/further</li><li>elder: পরিবার, than ছাড়া; latter: দুটির দ্বিতীয়টি</li><li>senior/junior/superior/inferior/prior/preferable + to</li><li>দুজনে comparative: the taller of the two</li><li>than any other + singular; one of the + superlative + plural</li><li>more better ✗; perfect, unique, round-এর degree নেই</li><li>OSASCOMP ক্রম</li></ul>',
    quiz: [
      { q: 'The comparative form of “good” is —', o: ['better', 'gooder', 'best', 'more good'], a: 0, e: 'অনিয়মিত: good–better–best।' },
      { q: 'He is senior ___ me in service.', o: ['to', 'than', 'from', 'of'], a: 0, e: 'Latin comparative senior-এর পরে to।' },
      { q: 'Rahim is ___ than any other boy in the class.', o: ['taller', 'tall', 'tallest', 'more tall'], a: 0, e: 'than থাকলে comparative।' },
      { q: 'He is the ___ of the two brothers.', o: ['taller', 'tallest', 'tall', 'most tall'], a: 0, e: 'দুজনের মধ্যে comparative।' },
      { q: 'Dhaka is one of the ___ in Asia.', o: ['biggest cities', 'biggest city', 'bigger cities', 'big cities'], a: 0, e: 'one of the + superlative + plural noun।' },
      { q: 'The ___ you work, the more you earn.', o: ['harder', 'hard', 'hardest', 'hardly'], a: 0, e: 'the + comparative, the + comparative।' },
      { q: 'I have ___ money; I cannot buy the book.', o: ['little', 'a little', 'few', 'a few'], a: 0, e: 'little = প্রায় নেই (uncountable)।' },
      { q: 'Choose the correct sentence.', o: ['She is better than her sister.', 'She is more better than her sister.', 'She is best than her sister.', 'She is more good than her sister.'], a: 0, e: 'দুবার comparative নয়।' },
      { q: '“Elder” is used for —', o: ['members of the same family', 'things', 'places', 'any two persons'], a: 0, e: 'elder পরিবারের সদস্যদের ক্ষেত্রে।' },
      { q: 'Of tea and coffee, I like the ___ better. (meaning coffee)', o: ['latter', 'later', 'last', 'latest'], a: 0, e: 'দুটির মধ্যে দ্বিতীয়টি — latter।' },
      { q: 'Which adjective has no degree of comparison?', o: ['perfect', 'tall', 'strong', 'wise'], a: 0, e: 'perfect absolute adjective।' },
      { q: 'Choose the right order: a ___ house.', o: ['beautiful old red', 'red old beautiful', 'old beautiful red', 'red beautiful old'], a: 0, e: 'Opinion – Age – Colour।' },
      { q: 'This book is preferable ___ that one.', o: ['to', 'than', 'over', 'from'], a: 0, e: 'preferable + to।' },
      { q: 'Which is a distributive adjective?', o: ['every', 'some', 'many', 'much'], a: 0, e: 'each, every, either, neither — distributive।' }
    ],
    flash: [['few বনাম a few', 'few = প্রায় নেই, a few = কিছু আছে'], ['far-এর দুই comparative', 'farther (দূরত্ব), further (অতিরিক্ত)'], ['latter অর্থ', 'দুটির মধ্যে দ্বিতীয়টি'], ['senior-এর পরে', 'to'], ['than any other-এর পরে', 'singular noun'], ['one of the + ?', 'superlative + plural noun'], ['OSASCOMP', 'Opinion-Size-Age-Shape-Colour-Origin-Material-Purpose']]
  },
  /* ------------------------------------------------------------ */
  {
    id: 'en-adverb', title: 'Adverb', summary: 'Adverb-এর প্রকার, adjective থেকে adverb, hard-hardly, very-much-too, বাক্যে অবস্থান',
    intro: 'Adverb বলে কাজটি কীভাবে, কোথায়, কখন বা কতটা হলো। পরীক্ষায় প্রশ্ন আসে প্রকার চেনা, hard-hardly ধরনের জোড়া শব্দ আর ইন্দ্রিয়বাচক verb-এর পর adjective না adverb বসবে তা নিয়ে।',
    html:
      '<h2>Adverb-এর প্রকার: প্রশ্ন করেই চিনুন</h2>' +
      H.tbl(['প্রকার', 'প্রশ্ন', 'উদাহরণ'], [
        ['Manner', 'How?', 'slowly, carefully, well, fast'], ['Place', 'Where?', 'here, there, everywhere, outside'], ['Time', 'When?', 'now, yesterday, soon, already'],
        ['Frequency', 'How often?', 'always, often, seldom, never'], ['Degree', 'How much?', 'very, too, quite, almost, enough'], ['Affirmation / Negation', '—', 'yes, certainly, surely, not, never'],
        ['Interrogative', 'প্রশ্নে', 'When will you come? Why are you late?'], ['Relative', 'দুটি clause জোড়ে', 'This is the place where I was born.']
      ]) +
      '<h2>Adjective থেকে Adverb</h2>' +
      H.tbl(['Adjective', 'Adverb', 'নিয়ম'], [
        ['quick, slow', 'quickly, slowly', '+ ly'], ['happy, easy', 'happily, easily', 'y → ily'], ['true, due, whole', 'truly, duly, wholly', 'শেষের e বাদ'],
        ['gentle, simple, terrible', 'gently, simply, terribly', 'le → ly'], ['basic, tragic', 'basically, tragically', 'ic → ically'], ['good', 'well', 'অনিয়মিত']
      ]) +
      H.tip('একই রূপে adjective ও adverb: hard, fast, early, late, high, near, straight, daily — a fast train (adj), He runs fast (adv)।') +
      '<h2>জোড়া শব্দ, ভিন্ন অর্থ</h2>' +
      H.tbl(['শব্দ', 'অর্থ', 'উদাহরণ'], [
        ['hard / hardly', 'কঠোরভাবে / প্রায় না', 'He works hard. He hardly works.'], ['late / lately', 'দেরিতে / সম্প্রতি', 'He came late. I have not seen him lately.'],
        ['near / nearly', 'কাছে / প্রায়', 'He lives near. It is nearly ten.'], ['high / highly', 'উঁচুতে / অত্যন্ত', 'The bird flew high. He is highly educated.'],
        ['short / shortly', 'হঠাৎ থামা / শিগগিরই', 'He stopped short. He will come shortly.']
      ]) +
      '<h2>very, much, too, enough</h2>' +
      '<ul><li><b>very</b> + positive: very good, very interesting</li><li><b>much</b> + comparative: much better, much more</li><li><b>too</b> = মাত্রাতিরিক্ত (নেতিবাচক): The tea is too hot to drink.</li><li><b>enough</b> adjective বা adverb-এর পরে: old enough, fast enough; কিন্তু noun-এর আগে: enough money</li></ul>' +
      '<h2>বাক্যে অবস্থান</h2>' +
      '<ul><li>Frequency adverb main verb-এর আগে: He <b>always comes</b> on time.</li><li>be verb ও auxiliary-র পরে: He <b>is always</b> late. He <b>has never</b> seen it.</li><li>একসঙ্গে থাকলে ক্রম: Manner – Place – Time: He sang sweetly in the hall last night.</li></ul>' +
      '<h2>Negative Adverb ও Inversion</h2>' +
      '<p>hardly, scarcely, barely, seldom, rarely নিজেরাই negative অর্থ দেয়, তাই not বসে না। এরা বাক্যের শুরুতে বসলে subject ও auxiliary স্থান বদলায়: <b>Never have I seen</b> such a sight. <b>Seldom does he</b> come here.</p>' +
      '<h2>ইন্দ্রিয়বাচক ও linking verb-এর পর Adjective</h2>' +
      H.key('look, seem, appear, feel, smell, taste, sound, become, grow — এদের পরে adjective: The rose smells <b>sweet</b>. She looks <b>happy</b>. The music sounds <b>pleasant</b>.', 'sweetly নয়, sweet', 'bulb'),
    tricks: [
      { t: 'প্রশ্ন দিয়েই প্রকার', b: 'How → Manner, Where → Place, When → Time, How often → Frequency, How much → Degree।' },
      { t: 'ইন্দ্রিয়ের verb + adjective', b: 'look, smell, taste, sound, feel-এর পর adjective: The food tastes good, The music sounds sweet।' },
      { t: 'very বনাম much', b: 'very good, very interesting; কিন্তু much better, much more — comparative-এর আগে much।' }
    ],
    traps: [
      { t: 'hardly ≠ hard', b: 'He works hard = কঠোর পরিশ্রম করে; He hardly works = প্রায় কাজই করে না।' },
      { t: 'Double negative', b: 'hardly, scarcely, seldom নিজেরাই negative: I can hardly believe it ✓, I can’t hardly believe it ✗।' }
    ],
    asked: [
      { q: 'The rose smells ___ (sweet/sweetly)', note: 'sweet' },
      { q: 'He is ___ weak to walk. (too/very)', note: 'too' },
      { q: 'I have not seen him ___ (late/lately)', note: 'lately — সম্প্রতি' },
      { q: 'Seldom ___ he come here. (do/does)', note: 'does — negative adverb দিয়ে শুরু হলে inversion' }
    ],
    sheet: '<ul><li>How–Manner, Where–Place, When–Time, How often–Frequency, How much–Degree</li><li>true–truly, due–duly, whole–wholly, good–well</li><li>hard–hardly, late–lately, near–nearly, high–highly</li><li>very + positive, much + comparative, too = মাত্রাতিরিক্ত</li><li>old enough (enough পরে), enough money (আগে)</li><li>frequency adverb: main verb-এর আগে, be-এর পরে</li><li>hardly/seldom + not ✗; শুরুতে বসলে inversion</li><li>look/smell/taste/sound/feel + adjective</li></ul>',
    quiz: [
      { q: '“He runs fast.” — “fast” is an adverb of —', o: ['manner', 'place', 'time', 'frequency'], a: 0, e: 'How? প্রশ্নের উত্তর — manner।' },
      { q: 'The rose smells ___.', o: ['sweet', 'sweetly', 'sweetness', 'sweeten'], a: 0, e: 'smell linking verb — adjective বসে।' },
      { q: 'Choose the correct sentence.', o: ['He has never seen a tiger.', 'He has seen never a tiger.', 'Never he has seen a tiger.', 'He has seen a tiger never.'], a: 0, e: 'auxiliary-র পরে frequency adverb।' },
      { q: 'I can ___ believe it.', o: ['hardly', 'hard', 'not hardly', 'hardest'], a: 0, e: 'hardly নিজেই negative।' },
      { q: 'He is ___ old to work.', o: ['too', 'very', 'much', 'enough'], a: 0, e: 'too + adjective + to-infinitive।' },
      { q: 'This book is ___ better than that.', o: ['much', 'very', 'too', 'more'], a: 0, e: 'comparative-এর আগে much।' },
      { q: 'He is old ___ to vote.', o: ['enough', 'too', 'very', 'much'], a: 0, e: 'enough adjective-এর পরে বসে।' },
      { q: 'Seldom ___ he visit us.', o: ['does', 'do', 'did not', 'doesn’t'], a: 0, e: 'negative adverb শুরুতে — inversion; seldom নিজেই negative।' },
      { q: 'I have not met him ___.', o: ['lately', 'late', 'latest', 'later'], a: 0, e: 'lately = সম্প্রতি।' },
      { q: 'The adverb form of “true” is —', o: ['truly', 'truely', 'trully', 'truelly'], a: 0, e: 'শেষের e বাদ দিয়ে ly।' },
      { q: '“This is the house where I was born.” — “where” is a —', o: ['relative adverb', 'interrogative adverb', 'preposition', 'pronoun'], a: 0, e: 'দুটি clause যুক্ত করেছে — relative adverb।' },
      { q: 'She sings ___.', o: ['well', 'good', 'goodly', 'best than'], a: 0, e: 'good-এর adverb well।' },
      { q: 'He worked ___ but failed.', o: ['hard', 'hardly', 'hardest', 'harder than'], a: 0, e: 'hard = কঠোরভাবে।' },
      { q: '“Yesterday” is an adverb of —', o: ['time', 'place', 'manner', 'degree'], a: 0, e: 'When? প্রশ্নের উত্তর।' }
    ],
    flash: [['How? প্রশ্নের উত্তর', 'Adverb of manner'], ['hardly অর্থ', 'প্রায় না'], ['lately অর্থ', 'সম্প্রতি'], ['comparative-এর আগে', 'much (very নয়)'], ['enough-এর অবস্থান', 'adjective-এর পরে, noun-এর আগে'], ['smell/taste/look-এর পরে', 'adjective'], ['Seldom দিয়ে শুরু হলে', 'inversion: Seldom does he…']]
  },
  /* ------------------------------------------------------------ */
  {
    id: 'en-conjunction', title: 'Conjunction', summary: 'Coordinating, Subordinating, Correlative; lest-should, no sooner-than, unless, though-yet',
    intro: 'Conjunction-এর প্রশ্ন প্রায় সবই “জোড়া মেলাও” ধরনের: no sooner-এর সঙ্গে than, hardly-র সঙ্গে when, lest-এর পর should। জোড়াগুলো মুখস্থ থাকলে এই প্রশ্নগুলো কয়েক সেকেন্ডেই করা যায়।',
    html:
      '<h2>তিন ধরনের Conjunction</h2>' +
      H.tbl(['ধরন', 'কাজ', 'শব্দ'], [
        ['Coordinating', 'সমান মর্যাদার দুটি অংশ জোড়ে', 'for, and, nor, but, or, yet, so (FANBOYS)'],
        ['Subordinating', 'নির্ভরশীল clause জোড়ে', 'because, since, as, though, although, if, unless, until, when, while, after, before, that, lest, so that'],
        ['Correlative', 'জোড়ায় জোড়ায় বসে', 'either…or, neither…nor, both…and, not only…but also, whether…or']
      ]) +
      '<h2>Correlative-এর জোড়া</h2>' +
      H.tbl(['জোড়া', 'উদাহরণ'], [
        ['no sooner … than', 'No sooner had he left than it began to rain.'], ['hardly / scarcely … when (before)', 'Hardly had I reached when the train left.'],
        ['though / although … yet', 'Though he is poor, yet he is honest.'], ['both … and', 'Both Rahim and Karim are present.'],
        ['either … or / neither … nor', 'Either you or he has done it.'], ['not only … but also', 'He is not only intelligent but also hardworking.'],
        ['so … that / such … that', 'He is so weak that he cannot walk.'], ['as … as / so … as', 'He is as tall as his father. He is not so tall as his father.'],
        ['whether … or', 'I do not know whether he will come or not.'], ['between … and', 'between Dhaka and Chattogram'], ['rather … than / prefer … to', 'I would rather die than beg. I prefer tea to coffee.']
      ]) +
      '<h2>পরীক্ষার প্রিয় নিয়ম</h2>' +
      H.tbl(['নিয়ম', 'সঠিক', 'ভুল'], [
        ['lest-এর পরে should (not নয়)', 'Walk fast lest you should miss the train.', 'lest you should not miss'],
        ['unless ও until নিজেই negative', 'Unless you work hard, you will fail.', 'Unless you do not work'],
        ['though-এর সঙ্গে yet বা কিছু না', 'Though he is poor, (yet) he is honest.', 'Though … but'],
        ['the reason … is that', 'The reason why he failed is that he was lazy.', 'is because'],
        ['both-এর সঙ্গে and', 'both Rahim and Karim', 'both Rahim as well as Karim']
      ]) +
      '<h2>Correlative ও Verb</h2>' +
      '<ul><li><b>either/neither … or/nor</b>: verb কাছের subject অনুযায়ী — Neither the teacher nor the <b>students were</b> present.</li><li><b>not only … but also</b>: দ্বিতীয় subject অনুযায়ী — Not only the students but also the <b>teacher was</b> present.</li><li><b>A as well as B / A with B / A along with B</b>: প্রথম subject অনুযায়ী — <b>He</b> as well as his friends <b>is</b> guilty.</li><li><b>both … and</b>: সবসময় plural verb।</li></ul>',
    tricks: [
      { t: 'FANBOYS', b: 'For-And-Nor-But-Or-Yet-So — এই সাতটি সমান দুটি অংশ জোড়ে; দুটি অংশই নিজে নিজে সম্পূর্ণ বাক্য।' },
      { t: 'Lest = যাতে না', b: 'lest-এর মধ্যেই “না” আছে, তাই পরে শুধু should + verb: lest he should fall।' },
      { t: 'জোড়াগুলো এক নিঃশ্বাসে', b: 'No sooner—than, Hardly/Scarcely—when, Though—yet, Both—and, Either—or, Neither—nor, Not only—but also।' }
    ],
    traps: [
      { t: 'Unless … not ✗', b: 'Unless = if not। Unless you do not study ✗ → Unless you study ✓।' },
      { t: 'Hardly … than ✗', b: 'than কেবল no sooner-এর সঙ্গে: Hardly had he arrived when it began to rain।' },
      { t: 'as well as-এ প্রথম subject', b: 'The captain as well as the players was praised — verb প্রথম subject (captain) অনুযায়ী।' }
    ],
    asked: [
      { q: 'No sooner had he left ___ it began to rain.', note: 'than' },
      { q: 'Walk carefully lest you ___ fall.', note: 'should' },
      { q: 'Though he is poor, ___ he is honest.', note: 'yet' },
      { q: 'Neither he nor his friends ___ present. (was/were)', note: 'were — কাছের subject friends' }
    ],
    sheet: '<ul><li>FANBOYS: for, and, nor, but, or, yet, so</li><li>no sooner–than; hardly/scarcely–when</li><li>though–yet (but নয়); both–and; either–or; neither–nor</li><li>lest + should; unless/until-এর পরে not নয়</li><li>the reason … is that (because নয়)</li><li>prefer … to; would rather … than</li><li>either/neither: কাছের subject; not only–but also: দ্বিতীয় subject; as well as: প্রথম subject</li></ul>',
    quiz: [
      { q: 'No sooner had he reached the station ___ the train left.', o: ['than', 'when', 'then', 'before'], a: 0, e: 'no sooner–than।' },
      { q: 'Hardly had I gone out ___ it started raining.', o: ['when', 'than', 'then', 'that'], a: 0, e: 'hardly–when।' },
      { q: 'Run fast lest you ___ miss the bus.', o: ['should', 'would', 'will', 'may not'], a: 0, e: 'lest + should।' },
      { q: 'Unless you work hard, you ___ fail.', o: ['will', 'will not', 'would not', 'do not'], a: 0, e: 'unless নিজেই negative শর্ত।' },
      { q: 'Though he is rich, ___ he is not happy.', o: ['yet', 'but', 'so', 'and'], a: 0, e: 'though–yet।' },
      { q: 'Neither Rahim nor his brothers ___ present.', o: ['were', 'was', 'is', 'has been'], a: 0, e: 'কাছের subject brothers — plural।' },
      { q: 'Not only the students but also the teacher ___ present.', o: ['was', 'were', 'are', 'have been'], a: 0, e: 'দ্বিতীয় subject teacher — singular।' },
      { q: 'He as well as his friends ___ guilty.', o: ['is', 'are', 'were', 'have been'], a: 0, e: 'as well as: প্রথম subject He।' },
      { q: 'Which is a coordinating conjunction?', o: ['but', 'because', 'although', 'unless'], a: 0, e: 'FANBOYS-এর একটি।' },
      { q: 'I prefer tea ___ coffee.', o: ['to', 'than', 'over', 'from'], a: 0, e: 'prefer … to।' },
      { q: 'The reason why he failed is ___ he was lazy.', o: ['that', 'because', 'for', 'since'], a: 0, e: 'the reason … is that।' },
      { q: 'Wait here ___ I come back.', o: ['until', 'unless', 'lest', 'or'], a: 0, e: 'সময়সীমা — until।' },
      { q: 'He is so weak ___ he cannot walk.', o: ['that', 'as', 'than', 'so'], a: 0, e: 'so … that।' },
      { q: 'Both Karim ___ Rahim are present.', o: ['and', 'or', 'nor', 'as well as'], a: 0, e: 'both … and।' }
    ],
    flash: [['no sooner-এর জোড়া', 'than'], ['hardly/scarcely-এর জোড়া', 'when বা before'], ['lest-এর পরে', 'should'], ['though-এর জোড়া', 'yet (but নয়)'], ['FANBOYS', 'for, and, nor, but, or, yet, so'], ['as well as-এ verb', 'প্রথম subject অনুযায়ী'], ['neither…nor-এ verb', 'কাছের subject অনুযায়ী']]
  },
  /* ------------------------------------------------------------ */
  {
    id: 'en-clause-phrase', title: 'Clause ও Phrase', summary: 'Phrase-এর প্রকার, Noun-Adjective-Adverbial clause, who-whom-whose-which-that',
    intro: 'Phrase আর Clause-এর পার্থক্য একটাই: clause-এ subject ও finite verb থাকে, phrase-এ থাকে না। এরপর clause-টি বাক্যে noun, adjective না adverb-এর কাজ করছে — সেটুকু প্রশ্ন করে বের করলেই প্রকার চেনা যায়।',
    html:
      '<h2>Phrase বনাম Clause</h2>' +
      H.tbl(['', 'Phrase', 'Clause'], [
        ['Subject + finite verb', 'নেই', 'আছে'], ['উদাহরণ', 'in the morning, a very tall man, to win the prize', 'when he came, that he is honest, who lives here']
      ]) +
      '<h2>Phrase-এর প্রকার</h2>' +
      H.tbl(['প্রকার', 'কাজ', 'উদাহরণ'], [
        ['Noun Phrase', 'noun-এর কাজ', 'To win the prize was his aim. I like playing cricket.'],
        ['Adjective Phrase', 'noun-কে বিশেষিত করে', 'a man of wisdom (= a wise man)'],
        ['Adverb Phrase', 'verb-কে বিশেষিত করে', 'He spoke in a loud voice (= loudly).'],
        ['Prepositional Phrase', 'preposition দিয়ে শুরু', 'in front of the house, at the end of the day'],
        ['Absolute Phrase', 'নিজস্ব subject আছে, finite verb নেই', 'The sun having set, we returned home.']
      ]) +
      '<h2>Clause-এর প্রকার</h2>' +
      '<p>বাক্যের মূল clause-টি <b>Principal (Independent) clause</b>; বাকিগুলো <b>Subordinate (Dependent) clause</b>। Subordinate clause তিন প্রকার:</p>' +
      H.tbl(['প্রকার', 'চেনার প্রশ্ন', 'শুরুর শব্দ', 'উদাহরণ'], [
        ['Noun Clause', 'কী? (subject/object)', 'that, what, whether, if, how, why', 'I know <b>that he is honest</b>. <b>What he said</b> is true.'],
        ['Adjective Clause', 'কোনটি? কেমন?', 'who, whom, whose, which, that, where, when', 'The man <b>who came yesterday</b> is my uncle.'],
        ['Adverbial Clause', 'কখন? কোথায়? কেন? কীভাবে?', 'when, where, because, if, though, so that', 'He came <b>when I was sleeping</b>.']
      ]) +
      H.tbl(['Adverbial Clause', 'Conjunction', 'উদাহরণ'], [
        ['Time', 'when, while, before, after, since, until', 'Wait until I return.'], ['Place', 'where, wherever', 'Go where you like.'],
        ['Reason', 'because, since, as', 'He was absent because he was ill.'], ['Purpose', 'so that, in order that, lest', 'He works hard so that he may pass.'],
        ['Condition', 'if, unless, provided', 'If it rains, we shall stay in.'], ['Concession', 'though, although, even if', 'Though he is poor, he is honest.'],
        ['Result', 'so … that, such … that', 'He ran so fast that he won.'], ['Comparison', 'than, as … as', 'He is taller than I am.'], ['Manner', 'as, as if', 'Do as I say.']
      ]) +
      '<h2>who, whom, whose, which, that</h2>' +
      H.tbl(['শব্দ', 'কখন', 'উদাহরণ'], [
        ['who', 'ব্যক্তি, clause-এর subject', 'The boy who came is my brother.'], ['whom', 'ব্যক্তি, clause-এর object', 'The boy whom I met is my brother.'],
        ['whose', 'মালিকানা', 'The man whose car was stolen called the police.'], ['which', 'বস্তু বা প্রাণী', 'The book which you gave me is interesting.'],
        ['that', 'superlative, all, nothing, only, the same, any-এর পরে', 'He is the best man that I know. All that glitters is not gold.']
      ]) +
      H.warn('দুই comma-র মাঝের (non-defining) clause that দিয়ে শুরু হয় না: My brother, <b>who</b> lives in Dhaka, is a doctor ✓ — <b>that</b> lives ✗।'),
    tricks: [
      { t: 'প্রশ্ন করে clause চিনুন', b: 'clause-টির ওপর “কী?” প্রশ্নের উত্তর মিললে Noun clause, “কোনটি/কেমন?” হলে Adjective clause, “কখন/কেন/কোথায়/কীভাবে?” হলে Adverbial clause।' },
      { t: '“that” বসার জায়গা', b: 'superlative, all, nothing, only, the same, any-এর পরে relative pronoun হিসেবে that: the best book that I have read।' },
      { t: 'Phrase = finite verb নেই', b: 'subject ও finite verb দুটোই থাকলে clause, না থাকলে phrase।' }
    ],
    traps: [
      { t: 'who বনাম whom', b: 'relative-এর পরে নিজস্ব subject নেই → who (the boy who came); পরে নিজস্ব subject আছে → whom (the boy whom I met)।' },
      { t: 'Noun clause বনাম Adjective clause', b: 'I know the man who lives here — noun man-কে বিশেষিত করছে, তাই Adjective clause; I know who lives here — know-এর object, তাই Noun clause।' }
    ],
    asked: [
      { q: '“I know that he is honest.” — the clause is a —', note: 'Noun clause (object)' },
      { q: 'He is the best man ___ I have ever seen.', note: 'that' },
      { q: '“A man of courage” — the phrase is a/an —', note: 'Adjective phrase' },
      { q: '“When the cat is away, the mice will play.” — clause type', note: 'Adverbial clause of time' }
    ],
    sheet: '<ul><li>Phrase: subject + finite verb নেই; Clause: আছে</li><li>Noun clause: কী? (that, what, whether)</li><li>Adjective clause: noun-কে বিশেষিত করে (who, which, that)</li><li>Adverbial clause: time, place, reason, purpose, condition, concession, result, comparison, manner</li><li>who = subject, whom = object, whose = মালিকানা, which = বস্তু</li><li>superlative/all/nothing/only/same-এর পরে that</li><li>Absolute phrase: The sun having set, …</li></ul>',
    quiz: [
      { q: 'Which of the following is a phrase?', o: ['in the morning', 'when he came', 'that he is honest', 'if it rains'], a: 0, e: 'subject ও finite verb নেই।' },
      { q: '“I know that he is honest.” — “that he is honest” is a/an —', o: ['Noun clause', 'Adjective clause', 'Adverbial clause', 'Phrase'], a: 0, e: 'know-এর object।' },
      { q: '“The man who came here is my uncle.” — “who came here” is a/an —', o: ['Adjective clause', 'Noun clause', 'Adverbial clause', 'Principal clause'], a: 0, e: 'man-কে বিশেষিত করছে।' },
      { q: '“He went where he was sent.” — adverbial clause of —', o: ['place', 'time', 'reason', 'manner'], a: 0, e: 'where — স্থান।' },
      { q: '“Though he is poor, he is honest.” — adverbial clause of —', o: ['concession', 'condition', 'reason', 'result'], a: 0, e: 'though — স্বীকৃতি/বৈপরীত্য।' },
      { q: 'This is the best film ___ I have ever seen.', o: ['that', 'which', 'who', 'what'], a: 0, e: 'superlative-এর পরে that।' },
      { q: 'The boy ___ I met yesterday is my cousin.', o: ['whom', 'who', 'whose', 'which'], a: 0, e: 'met-এর object — whom।' },
      { q: 'The man ___ car was stolen called the police.', o: ['whose', 'who', 'whom', 'which'], a: 0, e: 'মালিকানা — whose।' },
      { q: '“A man of wisdom” — “of wisdom” is an —', o: ['Adjective phrase', 'Adverb phrase', 'Noun phrase', 'Verb phrase'], a: 0, e: '= a wise man।' },
      { q: '“He spoke in a loud voice.” — “in a loud voice” is an —', o: ['Adverb phrase', 'Adjective phrase', 'Noun phrase', 'Clause'], a: 0, e: '= loudly।' },
      { q: '“The sun having set, we went home.” — “The sun having set” is an —', o: ['Absolute phrase', 'Noun clause', 'Adjective phrase', 'Principal clause'], a: 0, e: 'নিজস্ব subject আছে, finite verb নেই।' },
      { q: '“If it rains, we will stay at home.” — the if-clause shows —', o: ['condition', 'purpose', 'result', 'comparison'], a: 0, e: 'if — শর্ত।' },
      { q: '“He works hard so that he may pass.” — clause of —', o: ['purpose', 'result', 'reason', 'time'], a: 0, e: 'so that — উদ্দেশ্য।' },
      { q: '“Whether he will come is uncertain.” — the clause is a —', o: ['Noun clause', 'Adjective clause', 'Adverbial clause of condition', 'Phrase'], a: 0, e: 'বাক্যের subject — Noun clause।' }
    ],
    flash: [['Phrase ও Clause-এর পার্থক্য', 'Clause-এ subject + finite verb থাকে'], ['Noun clause চেনার প্রশ্ন', 'কী?'], ['Adjective clause-এর শুরু', 'who, whom, whose, which, that'], ['so that-এর clause', 'Adverbial clause of purpose'], ['though-এর clause', 'Adverbial clause of concession'], ['superlative-এর পরে relative', 'that'], ['Absolute phrase-এর উদাহরণ', 'The sun having set, we went home.']]
  },
  /* ------------------------------------------------------------ */
  {
    id: 'en-conditional', title: 'Conditionals ও Causative Verbs', summary: 'Zero, First, Second, Third ও Mixed conditional; if ছাড়া inversion; have, get, make, let',
    intro: 'Conditional sentence-এর চারটি রূপ একটি সূত্রে বাঁধা: ঘটনা যত অবাস্তব, verb তত এক ধাপ অতীতে সরে। Causative verb-এর ক্ষেত্রে মনে রাখার বিষয় শুধু কোথায় to বসে আর কোথায় বসে না।',
    html:
      '<h2>Conditional-এর চার রূপ</h2>' +
      H.tbl(['ধরন', 'If-clause', 'Main clause', 'ব্যবহার', 'উদাহরণ'], [
        ['Zero', 'present simple', 'present simple', 'চিরসত্য, বৈজ্ঞানিক নিয়ম', 'If you heat ice, it melts.'],
        ['First', 'present simple', 'will / can / may + V1', 'সম্ভাব্য ভবিষ্যৎ', 'If it rains, we will stay at home.'],
        ['Second', 'past simple (were)', 'would / could / might + V1', 'বর্তমানে অবাস্তব, কল্পনা', 'If I were a bird, I would fly.'],
        ['Third', 'past perfect', 'would / could have + V3', 'অতীতে যা ঘটেনি', 'If he had worked hard, he would have passed.']
      ]) +
      H.mn('ঘটনা যত অবাস্তব, verb তত এক ধাপ অতীতে: সম্ভব → present (1st), অবাস্তব বর্তমান → past (2nd), অবাস্তব অতীত → past perfect (3rd)।', 'এক সূত্রে চার রূপ') +
      '<h2>Mixed Conditional</h2>' +
      '<p>অতীতের শর্ত, বর্তমানের ফল: If I <b>had taken</b> the medicine, I <b>would be</b> well now.</p>' +
      '<h2>If ছাড়া শর্ত (Inversion)</h2>' +
      H.tbl(['If সহ', 'Inversion'], [
        ['If I had known it, …', '<b>Had I known</b> it, I would have helped you.'], ['If I were rich, …', '<b>Were I</b> rich, I would buy a car.'], ['If you should need help, …', '<b>Should you</b> need help, call me.']
      ]) +
      '<h2>অন্যান্য শর্তবাচক শব্দ</h2>' +
      '<ul><li><b>unless</b> = if not: Unless you hurry, you will miss the bus.</li><li><b>provided (that)</b>, <b>as long as</b>: শর্ত সাপেক্ষে</li><li><b>in case</b>: সতর্কতা হিসেবে — Take an umbrella in case it rains.</li><li><b>as if / as though</b> + past (were): He talks as if he were a king.</li></ul>' +
      '<h2>Causative Verbs</h2>' +
      H.tbl(['গঠন', 'অর্থ', 'উদাহরণ'], [
        ['have + person + V1', 'কাউকে দিয়ে করানো', 'I had him clean the room.'], ['have + thing + V3', 'কিছু করিয়ে নেওয়া', 'I had my hair cut.'],
        ['get + person + to V1', 'রাজি করিয়ে করানো', 'I got him to clean the room.'], ['get + thing + V3', 'কিছু করিয়ে নেওয়া', 'I got my car repaired.'],
        ['make + person + V1', 'বাধ্য করা', 'He made me laugh.'], ['let + person + V1', 'অনুমতি দেওয়া', 'Let him go.'], ['help + person + (to) V1', 'সাহায্য করা', 'She helped me (to) carry the bag.']
      ]) +
      H.warn('make, let, have-এর পরে to বসে না: He made me to cry ✗। কিন্তু passive-এ to ফিরে আসে: I was made <b>to cry</b> ✓।'),
    tricks: [
      { t: 'কাল এক ধাপ পিছিয়ে', b: 'যত অবাস্তব, তত পিছিয়ে: বাস্তব ভবিষ্যৎ → present (1st); অবাস্তব বর্তমান → past (2nd); অবাস্তব অতীত → past perfect (3rd)।' },
      { t: 'Had দিয়ে শুরু = Third conditional', b: 'Had I known…, Had he come… — main clause-এ would have + V3।' },
      { t: 'If I were', b: 'Second conditional-এ সব subject-এর সঙ্গে were: If he were here, If I were you।' }
    ],
    traps: [
      { t: 'If-clause-এ will ✗', b: 'If it will rain ✗ → If it rains ✓। শর্তের অংশে সাধারণত will বসে না।' },
      { t: 'make + to ✗', b: 'He made me to cry ✗ → He made me cry ✓। কিন্তু passive-এ: I was made to cry ✓।' }
    ],
    asked: [
      { q: 'If I ___ a king, I would help the poor.', note: 'were' },
      { q: 'Had he worked hard, he ___ passed.', note: 'would have' },
      { q: 'I had my watch ___ (repair)', note: 'repaired' },
      { q: 'He made me ___ (laugh/to laugh)', note: 'laugh' }
    ],
    sheet: '<ul><li>Zero: if + present, present (চিরসত্য)</li><li>First: if + present, will + V1</li><li>Second: if + past/were, would + V1</li><li>Third: if + had + V3, would have + V3</li><li>Inversion: Had I known…, Were I…, Should you…</li><li>unless = if not; as if + past/were</li><li>have/make/let + person + V1; get + person + to V1</li><li>have/get + thing + V3 (I had my hair cut)</li><li>Passive-এ to: was made to do</li></ul>',
    quiz: [
      { q: 'If it rains, we ___ at home.', o: ['will stay', 'would stay', 'would have stayed', 'stayed'], a: 0, e: 'First conditional।' },
      { q: 'If I ___ a bird, I would fly.', o: ['were', 'am', 'had been', 'will be'], a: 0, e: 'Second conditional — were।' },
      { q: 'If he had worked hard, he ___.', o: ['would have passed', 'would pass', 'will pass', 'passed'], a: 0, e: 'Third conditional।' },
      { q: 'Had I known it, I ___ you.', o: ['would have told', 'would tell', 'will tell', 'had told'], a: 0, e: 'Had দিয়ে শুরু — Third conditional।' },
      { q: 'If you heat ice, it ___.', o: ['melts', 'will melted', 'would melt', 'melted'], a: 0, e: 'Zero conditional — চিরসত্য।' },
      { q: '___ I rich, I would buy a car.', o: ['Were', 'Was', 'Had', 'If'], a: 0, e: 'If I were-এর inversion।' },
      { q: 'Unless you hurry, you ___ the train.', o: ['will miss', 'will not miss', 'would miss', 'missed'], a: 0, e: 'unless = if not; First conditional।' },
      { q: 'I had my car ___.', o: ['repaired', 'repair', 'to repair', 'repairing'], a: 0, e: 'have + thing + V3।' },
      { q: 'He made me ___ the work.', o: ['do', 'to do', 'doing', 'done'], a: 0, e: 'make + person + V1।' },
      { q: 'I got him ___ the letter.', o: ['to write', 'write', 'written', 'writing'], a: 0, e: 'get + person + to V1।' },
      { q: 'He was made ___ the room.', o: ['to clean', 'clean', 'cleaning', 'cleaned'], a: 0, e: 'passive-এ to ফিরে আসে।' },
      { q: 'If I had a car, I ___ you a lift.', o: ['would give', 'will give', 'would have given', 'gave'], a: 0, e: 'Second conditional।' },
      { q: 'If you ___ him, give him my regards.', o: ['see', 'will see', 'saw', 'had seen'], a: 0, e: 'if-clause-এ present simple।' },
      { q: 'Let him ___.', o: ['go', 'to go', 'going', 'goes'], a: 0, e: 'let + person + V1।' }
    ],
    flash: [['Zero conditional', 'If + present, present (চিরসত্য)'], ['Second conditional', 'If + past/were, would + V1'], ['Third conditional', 'If + had V3, would have V3'], ['Had I known = ?', 'If I had known'], ['make-এর পরে', 'person + V1 (to নয়)'], ['get-এর পরে', 'person + to V1'], ['I had my hair ___', 'cut (have + thing + V3)']]
  },
  /* ------------------------------------------------------------ */
  {
    id: 'en-right-form', title: 'Right Form of Verbs: সব নিয়ম', summary: 'কালের চিহ্ন-শব্দ, It is time, as if, wish, look forward to, modals, subjunctive — এক ছকে',
    intro: 'Right Form of Verbs-এর প্রায় প্রতিটি প্রশ্নে বাক্যের ভেতরেই একটি “চিহ্ন” থাকে: yesterday, just, since, as if, It is time, look forward to। চিহ্নটি খুঁজে নিয়মটি প্রয়োগ করলেই উত্তর মেলে।',
    html:
      '<h2>কালের চিহ্ন-শব্দ</h2>' +
      H.tbl(['চিহ্ন', 'Tense', 'উদাহরণ'], [
        ['always, often, usually, every day', 'Present simple', 'He always tells the truth.'],
        ['now, at present, Look!, Listen!', 'Present continuous', 'Look! The baby is crying.'],
        ['just, already, yet, ever, never, recently', 'Present perfect', 'I have just finished my work.'],
        ['yesterday, ago, last, in 2020', 'Past simple', 'He came yesterday.'],
        ['since + past simple (মূল অংশে present perfect)', 'Present perfect + past simple', 'I have known him since he came here.'],
        ['while (অতীতের চলমান কাজ)', 'Past continuous', 'While I was reading, the lights went out.'],
        ['দুটি অতীত কাজের আগেরটি', 'Past perfect', 'The train had left before we reached the station.'],
        ['by + ভবিষ্যৎ সময়', 'Future perfect', 'By next year, I shall have finished the course.'],
        ['চিরসত্য, অভ্যাস', 'Present simple', 'The earth moves round the sun.'],
        ['when/if/until/as soon as (ভবিষ্যৎ অর্থে)', 'Present simple', 'I will call you when he comes.']
      ]) +
      '<h2>নির্দিষ্ট গঠন</h2>' +
      H.tbl(['গঠন', 'উদাহরণ'], [
        ['It is time / high time + past simple', 'It is high time we started.'], ['as if / as though + past (were)', 'He talks as if he were mad.'],
        ['wish + past (বর্তমান) / past perfect (অতীত)', 'I wish I were rich. I wish I had studied harder.'], ['would rather + subject + past', 'I would rather you went now.'],
        ['had better / would rather + V1', 'You had better go now.'], ['modal (can, may, must, should…) + V1', 'He can swim.'],
        ['no sooner had + V3 … than + past', 'No sooner had he arrived than it began to rain.'], ['lest + should + V1', 'Walk fast lest you should fall.'],
        ['let, make, bid, see, hear, watch + object + V1', 'I saw him go out.'], ['used to + V1 (অতীত অভ্যাস)', 'He used to smoke.'],
        ['subject + be + to + V1 (পরিকল্পনা)', 'The minister is to visit the area tomorrow.'], ['May + subject + V1 (প্রার্থনা)', 'May you live long!']
      ]) +
      '<h2>to-এর পরে -ing (to এখানে preposition)</h2>' +
      H.key('look forward to, with a view to, be used to, get used to, object to, devote to, be accustomed to, confess to → verb + <b>ing</b>: I look forward to <b>seeing</b> you. He went to Dhaka with a view to <b>getting</b> a job.', 'to + ing', 'star') +
      '<h2>যেসব verb-এর পরে -ing, যেসব verb-এর পরে to + V1</h2>' +
      H.tbl(['-ing নেয়', 'to + V1 নেয়'], [
        ['avoid, enjoy, finish, mind, practise, stop, deny, can’t help, it is no use, be worth', 'want, decide, hope, agree, refuse, promise, plan, expect, wish, learn']
      ]) +
      '<h2>Subjunctive ও Agreement</h2>' +
      '<ul><li>suggest, propose, recommend, demand, insist + that + subject + (should) V1: He suggested that she <b>see</b> a doctor.</li><li>one of + plural noun + singular verb: One of my friends <b>is</b> a doctor.</li><li>each, every, either, neither + singular verb: Each of the boys <b>has</b> a book.</li><li>Passive: be + V3 — The work <b>was done</b> by him.</li></ul>',
    tricks: [
      { t: 'চিহ্ন-শব্দ খুঁজুন আগে', b: 'yesterday/ago থাকলে past, just/already থাকলে present perfect, Look/Listen থাকলে continuous — চিহ্নই উত্তর বলে দেয়।' },
      { t: 'to-র পরে -ing যেখানে', b: 'look forward to, with a view to, be used to, object to, get used to — এখানে to preposition, তাই verb + ing।' },
      { t: 'It is time + past', b: 'It is (high) time we left — দেরি হয়ে যাচ্ছে বোঝাতে past form।' }
    ],
    traps: [
      { t: 'নির্দিষ্ট অতীত সময়ে present perfect ✗', b: 'He has come yesterday ✗ → He came yesterday ✓।' },
      { t: 'when/if/until-এর পরে will ✗', b: 'I will wait until he will come ✗ → until he comes ✓।' },
      { t: 'used to বনাম be used to', b: 'I used to walk = আগে হাঁটতাম; I am used to walking = হাঁটায় অভ্যস্ত।' }
    ],
    asked: [
      { q: 'It is high time we (start) the work.', note: 'started' },
      { q: 'He talks as if he (know) everything.', note: 'knew' },
      { q: 'I look forward to (see) you.', note: 'seeing' },
      { q: 'No sooner had he (reach) the station than the train (leave).', note: 'reached, left' }
    ],
    sheet: '<ul><li>yesterday/ago/last → past simple; just/already/yet → present perfect</li><li>since + past simple; মূল অংশে present perfect</li><li>when/if/until (ভবিষ্যৎ) + present simple</li><li>It is time + past; as if + were/past; wish + past/past perfect</li><li>had better/would rather + V1; modal + V1</li><li>look forward to/with a view to/be used to + ing</li><li>avoid, enjoy, finish, mind + ing; want, decide, hope + to V1</li><li>suggest that + subject + V1; one of + plural + singular verb</li></ul>',
    quiz: [
      { q: 'It is high time we ___ the work.', o: ['started', 'start', 'have started', 'will start'], a: 0, e: 'It is time + past simple।' },
      { q: 'He talks as if he ___ a king.', o: ['were', 'is', 'has been', 'will be'], a: 0, e: 'as if + were।' },
      { q: 'I look forward to ___ you.', o: ['seeing', 'see', 'saw', 'be seen'], a: 0, e: 'look forward to + ing।' },
      { q: 'He ___ here yesterday.', o: ['came', 'has come', 'comes', 'had been coming'], a: 0, e: 'yesterday — past simple।' },
      { q: 'I have known him since he ___ here.', o: ['came', 'has come', 'comes', 'had come'], a: 0, e: 'since + past simple।' },
      { q: 'I will wait until he ___.', o: ['comes', 'will come', 'came', 'would come'], a: 0, e: 'until-এর পরে present simple।' },
      { q: 'The earth ___ round the sun.', o: ['moves', 'moved', 'is moved', 'has moved'], a: 0, e: 'চিরসত্য — present simple।' },
      { q: 'You had better ___ now.', o: ['go', 'to go', 'going', 'went'], a: 0, e: 'had better + V1।' },
      { q: 'He used to ___ early.', o: ['get up', 'getting up', 'got up', 'gets up'], a: 0, e: 'used to + V1।' },
      { q: 'I am used to ___ early.', o: ['getting up', 'get up', 'got up', 'gets up'], a: 0, e: 'be used to + ing।' },
      { q: 'Would you mind ___ the door?', o: ['opening', 'to open', 'open', 'opened'], a: 0, e: 'mind + ing।' },
      { q: 'He suggested that she ___ a doctor.', o: ['see', 'sees', 'seeing', 'had seen'], a: 0, e: 'suggest that + subject + V1 (subjunctive)।' },
      { q: 'One of my friends ___ a doctor.', o: ['is', 'are', 'were', 'have been'], a: 0, e: 'one of + plural noun + singular verb।' },
      { q: 'By next year, I ___ my degree.', o: ['shall have completed', 'completed', 'have completed', 'had completed'], a: 0, e: 'by + ভবিষ্যৎ সময় — future perfect।' }
    ],
    flash: [['It is high time + ?', 'past simple'], ['as if + ?', 'were / past'], ['look forward to + ?', 'verb + ing'], ['since-এর পরে', 'past simple'], ['until/when (ভবিষ্যৎ) + ?', 'present simple'], ['had better + ?', 'V1'], ['suggest that he ___ (go)', 'go (subjunctive)']]
  },
  /* ------------------------------------------------------------ */
  {
    id: 'en-tag-wish', title: 'Question Tag ও Wish', summary: 'Tag-এর মূলসূত্র, I am → aren’t I, Let’s → shall we, negative শব্দ, wish-এর তিন রূপ',
    intro: 'Question Tag-এর মূলসূত্র এক লাইনের: বাক্য positive হলে tag negative, negative হলে positive; tag-এ থাকে একই auxiliary আর subject-এর pronoun। বাকি সব প্রশ্ন আসে কয়েকটি ব্যতিক্রম থেকে, সেগুলোই এখানে ছকে সাজানো।',
    html:
      '<h2>মূলসূত্র</h2>' +
      H.key('Tag = বাক্যের <b>উল্টো ধরন</b> + <b>একই auxiliary</b> + subject-এর <b>pronoun</b>। auxiliary না থাকলে do / does / did। negative tag সবসময় সংক্ষিপ্ত: isn’t, don’t, didn’t।', 'এক লাইনের সূত্র', 'flag') +
      H.tbl(['Statement', 'Tag'], [
        ['He is a doctor,', 'isn’t he?'], ['They are not ready,', 'are they?'], ['She sings well,', 'doesn’t she?'], ['You went there,', 'didn’t you?'],
        ['He has finished the work,', 'hasn’t he?'], ['You can swim,', 'can’t you?'], ['It will rain,', 'won’t it?']
      ]) +
      '<h2>বিশেষ নিয়ম</h2>' +
      H.tbl(['Statement', 'Tag', 'কারণ'], [
        ['I am right,', 'aren’t I?', 'amn’t প্রচলিত নয়'], ['Let’s go out,', 'shall we?', 'প্রস্তাব'], ['Let him go,', 'will you?', 'অনুমতি চাওয়া'],
        ['Open the door,', 'will you? / won’t you?', 'imperative'], ['Don’t make a noise,', 'will you?', 'negative imperative'],
        ['Everybody came,', 'didn’t they?', 'everybody/somebody/nobody → they'], ['Nobody came,', 'did they?', 'nobody negative'],
        ['Everything is ready,', 'isn’t it?', 'everything/nothing → it'], ['Nothing happened,', 'did it?', 'nothing negative'],
        ['This is your pen,', 'isn’t it?', 'this/that → it'], ['These are your books,', 'aren’t they?', 'these/those → they'],
        ['There is a book on the table,', 'isn’t there?', 'there থাকে'], ['He never tells lies,', 'does he?', 'never negative'],
        ['He hardly works,', 'does he?', 'hardly negative'], ['Few people came,', 'did they?', 'few negative'], ['A few people came,', 'didn’t they?', 'a few positive'],
        ['He used to smoke,', 'didn’t he?', 'used to → did'], ['You had better go,', 'hadn’t you?', 'had better → had'], ['I would rather stay,', 'wouldn’t I?', 'would rather → would'],
        ['I think he is right,', 'isn’t he?', 'I think-এর পরের clause থেকে'], ['What a lovely day,', 'isn’t it?', 'exclamatory']
      ]) +
      '<h2>Wish-এর তিন রূপ</h2>' +
      H.tbl(['সময়', 'গঠন', 'উদাহরণ', 'অর্থ'], [
        ['বর্তমান', 'wish + past simple / were', 'I wish I were rich.', 'এখন ধনী নই'],
        ['অতীত', 'wish + past perfect', 'I wish I had studied harder.', 'অতীতে পড়িনি — আফসোস'],
        ['ভবিষ্যৎ / বিরক্তি', 'wish + would / could', 'I wish he would stop smoking.', 'সে বদলাক — চাওয়া']
      ]) +
      H.tip('<b>If only</b> = আরও জোরালো wish: If only I had listened to you!'),
    tricks: [
      { t: 'উল্টো + সাহায্যকারী + সর্বনাম', b: 'Tag = বাক্যের বিপরীত ধরন + একই auxiliary + subject-এর pronoun। auxiliary না থাকলে do, does বা did।' },
      { t: 'Negative শব্দ লুকিয়ে থাকে', b: 'never, hardly, scarcely, seldom, few, little, nobody, nothing থাকলে বাক্য negative — tag positive হয়।' },
      { t: 'Let’s = shall we', b: 'Let’s (প্রস্তাব) → shall we; Let us/him (অনুমতি) ও অন্য imperative → will you।' }
    ],
    traps: [
      { t: 'I am → aren’t I', b: 'amn’t I প্রচলিত নয়, তাই tag-এ aren’t I।' },
      { t: 'Everybody → they', b: 'everybody, somebody, nobody-র tag-এ they; everything, nothing-এর tag-এ it।' },
      { t: 'few বনাম a few', b: 'Few came, did they? (negative) — A few came, didn’t they? (positive)।' }
    ],
    asked: [
      { q: 'I am a student, ___?', note: 'aren’t I' },
      { q: 'Let’s go out, ___?', note: 'shall we' },
      { q: 'Nobody called me, ___?', note: 'did they' },
      { q: 'I wish I ___ a bird. (be)', note: 'were' }
    ],
    sheet: '<ul><li>positive → negative tag; negative → positive tag</li><li>auxiliary না থাকলে do/does/did</li><li>I am → aren’t I; Let’s → shall we; imperative → will you</li><li>everybody/nobody → they; everything/nothing → it; this → it; these → they</li><li>never, hardly, seldom, few, little → positive tag</li><li>used to → didn’t; had better → hadn’t; would rather → wouldn’t</li><li>wish + were/past (বর্তমান), had + V3 (অতীত), would (ভবিষ্যৎ)</li></ul>',
    quiz: [
      { q: 'He is a doctor, ___?', o: ['isn’t he', 'is he', 'doesn’t he', 'wasn’t he'], a: 0, e: 'positive → negative tag; একই auxiliary is।' },
      { q: 'I am right, ___?', o: ['aren’t I', 'am not I', 'amn’t I', 'don’t I'], a: 0, e: 'I am-এর tag aren’t I।' },
      { q: 'Let’s go for a walk, ___?', o: ['shall we', 'will we', 'don’t we', 'won’t you'], a: 0, e: 'Let’s → shall we।' },
      { q: 'Open the window, ___?', o: ['will you', 'do you', 'shall we', 'did you'], a: 0, e: 'imperative → will you।' },
      { q: 'Nobody came, ___?', o: ['did they', 'didn’t they', 'did he', 'didn’t he'], a: 0, e: 'nobody negative; pronoun they।' },
      { q: 'He never tells a lie, ___?', o: ['does he', 'doesn’t he', 'is he', 'did he'], a: 0, e: 'never negative — positive tag।' },
      { q: 'Everything is ready, ___?', o: ['isn’t it', 'aren’t they', 'is it', 'isn’t everything'], a: 0, e: 'everything → it।' },
      { q: 'There is a pen on the table, ___?', o: ['isn’t there', 'isn’t it', 'is there', 'doesn’t it'], a: 0, e: 'there থেকে যায়।' },
      { q: 'You had better go now, ___?', o: ['hadn’t you', 'didn’t you', 'don’t you', 'wouldn’t you'], a: 0, e: 'had better → hadn’t।' },
      { q: 'He used to smoke, ___?', o: ['didn’t he', 'hadn’t he', 'doesn’t he', 'wasn’t he'], a: 0, e: 'used to → didn’t।' },
      { q: 'I wish I ___ rich.', o: ['were', 'am', 'will be', 'have been'], a: 0, e: 'বর্তমানের অবাস্তব ইচ্ছা — were।' },
      { q: 'I wish I ___ harder last year.', o: ['had studied', 'studied', 'have studied', 'would study'], a: 0, e: 'অতীতের আফসোস — past perfect।' },
      { q: 'Few students passed, ___?', o: ['did they', 'didn’t they', 'did it', 'haven’t they'], a: 0, e: 'few negative — positive tag।' },
      { q: 'She can swim, ___?', o: ['can’t she', 'can she', 'doesn’t she', 'couldn’t she'], a: 0, e: 'একই auxiliary can।' }
    ],
    flash: [['I am …, ?', 'aren’t I'], ['Let’s …, ?', 'shall we'], ['Imperative-এর tag', 'will you'], ['Nobody/Everybody-র pronoun', 'they'], ['Nothing/Everything-এর pronoun', 'it'], ['He used to …, ?', 'didn’t he'], ['অতীতের আফসোসে wish', 'wish + had + V3']]
  }
]);
