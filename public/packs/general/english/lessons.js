/* English Language */
PREP.push({
  id: 'english', name: 'ইংরেজি ভাষা', emoji: 'Ab', color: '#2563eb',
  desc: 'Parts of speech, tense, voice, narration, preposition, vocabulary',
  lessons: [
    /* ------------------------------------------------------------ */
    {
      id: 'en-pos', title: 'Parts of Speech: শব্দের ৮টি পরিবার', summary: 'Noun থেকে Interjection — বাংলা ব্যাখ্যাসহ',
      html:
        '<p>ইংরেজিতে প্রতিটি শব্দ বাক্যে কী কাজ করছে তার ভিত্তিতে ৮ ভাগে ভাগ করা হয়। <b>একই শব্দ ভিন্ন বাক্যে ভিন্ন Part of Speech হতে পারে</b> — এটাই পরীক্ষায় ধরা হয়।</p>' +
        H.fig('<svg viewBox="0 0 660 250" xmlns="http://www.w3.org/2000/svg" font-family="Hind Siliguri, sans-serif"><rect x="250" y="8" width="160" height="44" rx="12" fill="#2563eb"/><text x="330" y="36" text-anchor="middle" fill="#fff" font-weight="700" font-size="16">Parts of Speech (8)</text>' +
          [['Noun', 'নাম', 'Rahim, Dhaka'], ['Pronoun', 'নামের বদলে', 'he, they'], ['Adjective', 'গুণ/অবস্থা', 'good, red'], ['Verb', 'কাজ', 'run, is'], ['Adverb', 'কাজের ধরন', 'quickly'], ['Preposition', 'সম্পর্ক', 'in, on, at'], ['Conjunction', 'সংযোগ', 'and, but'], ['Interjection', 'আবেগ', 'Alas! Hurrah!']].map(function (p, i) {
            var x = (i % 4) * 163 + 6, y = i < 4 ? 80 : 168;
            return '<line x1="330" y1="52" x2="' + (x + 76) + '" y2="' + y + '" stroke="#bbb"/><rect x="' + x + '" y="' + y + '" width="152" height="72" rx="12" fill="#2563eb" opacity=".1"/><rect x="' + x + '" y="' + y + '" width="152" height="72" rx="12" fill="none" stroke="#2563eb"/><text x="' + (x + 76) + '" y="' + (y + 24) + '" text-anchor="middle" font-weight="700" font-size="15" fill="#2563eb">' + p[0] + '</text><text x="' + (x + 76) + '" y="' + (y + 45) + '" text-anchor="middle" font-size="13" fill="currentColor">' + p[1] + '</text><text x="' + (x + 76) + '" y="' + (y + 63) + '" text-anchor="middle" font-size="12" fill="#888">' + p[2] + '</text>';
          }).join('') + '</svg>') +
        H.mn('“<b>N</b>ice <b>P</b>eople <b>A</b>lways <b>V</b>alue <b>A</b> <b>P</b>olite <b>C</b>onversation, <b>I</b>ndeed!” → Noun, Pronoun, Adjective, Verb, Adverb, Preposition, Conjunction, Interjection.') +
        '<h2>Noun (বিশেষ্য) — ৫ প্রকার</h2>' +
        H.tbl(['Type', 'অর্থ', 'Example'], [
          ['Proper', 'নির্দিষ্ট নাম', 'Dhaka, Rahim, the Padma'],
          ['Common', 'জাতিবাচক', 'boy, river, city'],
          ['Collective', 'সমষ্টিবাচক', 'team, class, army, family, jury'],
          ['Material', 'বস্তুবাচক', 'gold, water, rice, milk'],
          ['Abstract', 'গুণ/অবস্থা (ধরা-ছোঁয়া যায় না)', 'honesty, beauty, childhood, kindness']
        ]) +
        H.ex('<b>Same word, different part:</b><br>• I <u>work</u> hard. (Verb)<br>• My <u>work</u> is done. (Noun)<br>• He came <u>after</u> me. (Preposition)<br>• He came <u>after</u> I had left. (Conjunction)<br>• He came <u>after</u>. (Adverb)') +
        '<h2>Adjective বনাম Adverb</h2><p><b>Adjective</b> Noun/Pronoun-কে বিশেষিত করে; <b>Adverb</b> Verb, Adjective বা অন্য Adverb-কে।</p>' +
        H.ex('She is a <b>beautiful</b> girl. (Adj) — She sings <b>beautifully</b>. (Adv)<br>He is <b>very</b> good. (very → Adverb, good-কে বিশেষিত করছে)<br><b>Fast</b>: a fast train (Adj) / He runs fast (Adv)') +
        H.tip('“-ly” দিয়ে শেষ হলেই Adverb নয়: <b>friendly, lovely, lonely, ugly, costly</b> — এগুলো Adjective।') +
        '<h2>Degree of Comparison</h2>' +
        H.tbl(['Positive', 'Comparative', 'Superlative'], [['good', 'better', 'best'], ['bad', 'worse', 'worst'], ['many/much', 'more', 'most'], ['little', 'less', 'least'], ['far', 'farther/further', 'farthest/furthest'], ['old', 'older/elder', 'oldest/eldest'], ['late', 'later/latter', 'latest/last']]) +
        H.warn('<b>elder/eldest</b> শুধু একই পরিবারের সদস্যদের জন্য (my elder brother); তুলনায় “than” এর আগে <b>older</b> (He is older than me)। <b>Superior, inferior, senior, junior, prior</b> — এদের পরে “than” নয়, <b>“to”</b> বসে।'),
      quiz: [
        { q: '"Honesty" is a/an —', o: ['Common noun', 'Abstract noun', 'Material noun', 'Collective noun'], a: 1, e: 'গুণবাচক — ধরা-ছোঁয়া যায় না।' },
        { q: '"Team" is a —', o: ['Proper noun', 'Collective noun', 'Abstract noun', 'Material noun'], a: 1, e: 'একদল মানুষ — সমষ্টিবাচক।' },
        { q: 'Which one is an adjective?', o: ['quickly', 'friendly', 'slowly', 'happily'], a: 1, e: 'friendly = বন্ধুসুলভ (Adjective), -ly থাকলেও।' },
        { q: '"He runs fast." Here "fast" is —', o: ['Adjective', 'Adverb', 'Noun', 'Verb'], a: 1, e: 'Verb (runs)-কে বিশেষিত করছে।' },
        { q: 'He is senior ___ me.', o: ['than', 'to', 'from', 'of'], a: 1, e: 'Senior, junior, superior, inferior, prior — "to"।' },
        { q: 'Superlative of "bad" —', o: ['baddest', 'worse', 'worst', 'most bad'], a: 2, e: 'bad – worse – worst।' },
        { q: '"Alas! He is dead." "Alas" is —', o: ['Adverb', 'Conjunction', 'Interjection', 'Noun'], a: 2, e: 'আবেগ প্রকাশক।' },
        { q: '"Gold" is a —', o: ['Material noun', 'Abstract noun', 'Common noun', 'Proper noun'], a: 0, e: 'বস্তুবাচক।' },
        { q: 'He is my ___ brother.', o: ['older', 'elder', 'oldest', 'eldest'], a: 1, e: 'পরিবারের সদস্যের আগে elder।' },
        { q: '"Childhood" is a —', o: ['Collective noun', 'Abstract noun', 'Common noun', 'Material noun'], a: 1, e: 'অবস্থা বোঝায় — Abstract।' }
      ],
      flash: [
        ['Parts of Speech কয়টি ও কী কী?', '৮টি: Noun, Pronoun, Adjective, Verb, Adverb, Preposition, Conjunction, Interjection'],
        ['Noun-এর ৫ প্রকার', 'Proper, Common, Collective, Material, Abstract'],
        ['-ly যুক্ত কিন্তু Adjective', 'friendly, lovely, lonely, ugly, costly, manly'],
        ['Superior/Senior এর পরে কী বসে?', 'to (than নয়)'],
        ['elder বনাম older', 'elder = একই পরিবারে (than ছাড়া); older = সাধারণ তুলনা (than সহ)']
      ]
    },
    /* ------------------------------------------------------------ */
    {
      id: 'en-tense', title: 'Tense: ১২টি কালের এক নজরে ছক', summary: 'Structure, চেনার উপায় ও Timeline ছবিসহ',
      html:
        '<p>Tense ৩টি (Present, Past, Future), প্রতিটির ৪টি রূপ (Indefinite, Continuous, Perfect, Perfect Continuous) = <b>১২টি</b>।</p>' +
        H.fig('<svg viewBox="0 0 660 140" xmlns="http://www.w3.org/2000/svg" font-family="Hind Siliguri, sans-serif"><defs><marker id="ar" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto"><path d="M0,0 L0,6 L9,3 z" fill="#2563eb"/></marker></defs><line x1="20" y1="70" x2="640" y2="70" stroke="#2563eb" stroke-width="3" marker-end="url(#ar)"/>' +
          '<circle cx="120" cy="70" r="9" fill="#888"/><text x="120" y="45" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">Past</text><text x="120" y="100" text-anchor="middle" font-size="12" fill="#888">I wrote</text>' +
          '<circle cx="330" cy="70" r="12" fill="#e8344a"/><text x="330" y="45" text-anchor="middle" font-size="15" font-weight="700" fill="#e8344a">Now</text><text x="330" y="100" text-anchor="middle" font-size="12" fill="#888">I write / I am writing</text>' +
          '<circle cx="540" cy="70" r="9" fill="#888"/><text x="540" y="45" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor">Future</text><text x="540" y="100" text-anchor="middle" font-size="12" fill="#888">I will write</text>' +
          '<path d="M140 120 Q 235 150 320 120" stroke="#00704a" stroke-width="2" fill="none"/><text x="230" y="134" text-anchor="middle" font-size="11" fill="#00704a">Present Perfect: অতীতে শুরু, ফল এখনও আছে (I have written)</text></svg>') +
        H.tbl(['Tense', 'Structure', 'Example', 'চেনার শব্দ'], [
          ['Present Indefinite', 'S + V1 (s/es)', 'He <b>reads</b> daily.', 'always, daily, often, every day'],
          ['Present Continuous', 'S + am/is/are + V-ing', 'He <b>is reading</b> now.', 'now, at present, look!'],
          ['Present Perfect', 'S + have/has + V3', 'He <b>has read</b> the book.', 'already, just, yet, ever, recently'],
          ['Present Perfect Cont.', 'S + have/has been + V-ing', 'He <b>has been reading</b> for 2 hours.', 'for, since'],
          ['Past Indefinite', 'S + V2', 'He <b>read</b> yesterday.', 'yesterday, ago, last, in 2020'],
          ['Past Continuous', 'S + was/were + V-ing', 'He <b>was reading</b> when I came.', 'when, while'],
          ['Past Perfect', 'S + had + V3', 'The train <b>had left</b> before I reached.', 'before, after (অতীতের দুই কাজ)'],
          ['Past Perfect Cont.', 'S + had been + V-ing', 'He <b>had been reading</b> for an hour.', 'for, since (অতীতে)'],
          ['Future Indefinite', 'S + shall/will + V1', 'He <b>will read</b> tomorrow.', 'tomorrow, next'],
          ['Future Continuous', 'S + shall/will be + V-ing', 'He <b>will be reading</b> at 8 pm.', ''],
          ['Future Perfect', 'S + shall/will have + V3', 'He <b>will have read</b> it by Friday.', 'by'],
          ['Future Perfect Cont.', 'S + shall/will have been + V-ing', 'He <b>will have been reading</b> for 2 hours.', '']
        ]) +
        H.mn('<b>Perfect = have/had + V3</b>, <b>Continuous = be + ing</b>, দুটো মিললে <b>Perfect Continuous = have been + ing</b>। শুধু এই তিনটি সূত্র মাথায় রাখুন — বাকিটা সময় (am/was/will) বদলালেই হয়ে যায়!') +
        '<h2>Right Form of Verb — যে নিয়মগুলো সবচেয়ে বেশি আসে</h2><ul>' +
        '<li>Universal truth/habitual fact → Present Indefinite: The sun <b>rises</b> in the east.</li>' +
        '<li><b>Since/for</b> + সময় → Present Perfect (Continuous): I have known him since 2015.</li>' +
        '<li>Past Indefinite + <b>since</b> → Present Indefinite + since + Past: It <b>is</b> ten years since he <b>died</b>.</li>' +
        '<li>অতীতের দুটি কাজ: আগেরটি <b>Past Perfect</b>, পরেরটি <b>Past Indefinite</b>: The patient <b>had died</b> before the doctor <b>came</b>.</li>' +
        '<li><b>If</b> + Present → will + V1: If you <b>come</b>, I <b>will go</b>.</li>' +
        '<li><b>If</b> + Past → would + V1: If I <b>were</b> a bird, I <b>would fly</b>. (সব Person-এ “were”)</li>' +
        '<li><b>If</b> + had + V3 → would have + V3: If he <b>had come</b>, I <b>would have gone</b>.</li>' +
        '<li><b>It is time / It is high time</b> + Subject + Past: It is high time we <b>started</b> the work.</li>' +
        '<li><b>Would that / I wish</b> + Subject + could/were: I wish I <b>were</b> a king.</li>' +
        '<li><b>Lest</b> + Subject + should + V1: Walk fast lest you <b>should miss</b> the train.</li>' +
        '<li><b>Mind, would you mind, look forward to, with a view to, be used to</b> + V-ing: I look forward to <b>hearing</b> from you.</li></ul>' +
        H.warn('<b>“used to + V1”</b> = অতীতের অভ্যাস (I used to walk). <b>“be used to + V-ing”</b> = অভ্যস্ত (I am used to walking).'),
      quiz: [
        { q: 'The sun ___ in the east.', o: ['rose', 'rises', 'is rising', 'has risen'], a: 1, e: 'চিরন্তন সত্য — Present Indefinite।' },
        { q: 'I ___ him since 2015.', o: ['know', 'knew', 'have known', 'am knowing'], a: 2, e: 'since — Present Perfect।' },
        { q: 'The patient had died before the doctor ___.', o: ['came', 'had come', 'comes', 'has come'], a: 0, e: 'পরের কাজ Past Indefinite।' },
        { q: 'If I ___ a bird, I would fly.', o: ['am', 'was', 'were', 'be'], a: 2, e: 'Unreal condition — সব Person-এ were।' },
        { q: 'It is high time we ___ the work.', o: ['start', 'started', 'have started', 'will start'], a: 1, e: 'It is high time + Past Indefinite।' },
        { q: 'I look forward to ___ from you.', o: ['hear', 'heard', 'hearing', 'be heard'], a: 2, e: 'look forward to + V-ing।' },
        { q: 'Walk fast lest you ___ the train.', o: ['miss', 'should miss', 'will miss', 'missed'], a: 1, e: 'lest + should + V1।' },
        { q: 'He ___ for two hours.', o: ['is reading', 'has been reading', 'reads', 'read'], a: 1, e: 'for + সময় চলমান — Present Perfect Continuous।' },
        { q: 'If he had come, I ___.', o: ['would go', 'will go', 'would have gone', 'had gone'], a: 2, e: 'If + had V3 → would have V3।' },
        { q: 'It is five years since he ___.', o: ['dies', 'died', 'has died', 'had died'], a: 1, e: 'since-এর পরে Past Indefinite।' },
        { q: 'Which is Present Perfect?', o: ['He wrote', 'He has written', 'He had written', 'He is writing'], a: 1, e: 'have/has + V3।' },
        { q: 'I am used to ___ early.', o: ['get up', 'getting up', 'got up', 'gets up'], a: 1, e: 'be used to + V-ing।' }
      ],
      flash: [
        ['Present Perfect structure', 'Subject + have/has + V3'],
        ['Past Perfect কখন?', 'অতীতের দুটি কাজের মধ্যে আগেরটি (had + V3)'],
        ['If + Past → ?', 'would + V1 (If I were…, I would…)'],
        ['It is high time + ?', 'Subject + Past Indefinite'],
        ['lest + ?', 'Subject + should + V1'],
        ['look forward to / with a view to + ?', 'V-ing'],
        ['used to বনাম be used to', 'used to + V1 = অতীত অভ্যাস; be used to + V-ing = অভ্যস্ত']
      ]
    },
    /* ------------------------------------------------------------ */
    {
      id: 'en-agree', title: 'Subject-Verb Agreement', summary: 'কখন singular verb, কখন plural — ১৫টি নিয়ম',
      html:
        '<p>মূল নিয়ম: Subject singular হলে verb singular (is, was, has, V+s), plural হলে verb plural (are, were, have, V1)।</p>' +
        H.tbl(['নিয়ম', 'Example'], [
          ['Each, every, either, neither, everyone, nobody → <b>singular</b>', 'Each of the boys <b>has</b> a pen. Everyone <b>is</b> present.'],
          ['Two subjects joined by <b>and</b> → plural', 'Rahim and Karim <b>are</b> friends.'],
          ['কিন্তু একই ব্যক্তি/বস্তু বোঝালে → singular', 'Bread and butter <b>is</b> my favourite. The poet and philosopher <b>is</b> dead.'],
          ['<b>Either…or / Neither…nor / Not only…but also</b> → নিকটবর্তী subject অনুযায়ী', 'Neither he nor I <b>am</b> guilty. Either the boys or the teacher <b>is</b> responsible.'],
          ['<b>as well as, with, along with, together with</b> → প্রথম subject অনুযায়ী', 'The captain, with his players, <b>was</b> present.'],
          ['<b>The number of</b> → singular; <b>A number of</b> → plural', 'The number of students <b>is</b> 50. A number of students <b>are</b> absent.'],
          ['বিষয়/রোগ/দেশের নাম (-s যুক্ত) → singular', 'Mathematics <b>is</b> easy. News <b>is</b> good. Measles <b>is</b> contagious.'],
          ['সময়, দূরত্ব, অর্থের পরিমাণ (একক হিসেবে) → singular', 'Ten miles <b>is</b> a long way. Five thousand taka <b>is</b> enough.'],
          ['Cattle, police, people, poultry, gentry → সবসময় <b>plural</b>', 'The police <b>have</b> arrested him. Cattle <b>are</b> grazing.'],
          ['Scissors, trousers, spectacles, tongs → plural (a pair of → singular)', 'My trousers <b>are</b> new. A pair of trousers <b>is</b> new.'],
          ['Information, furniture, advice, luggage, scenery → সবসময় singular (s হয় না)', 'The scenery of Cox’s Bazar <b>is</b> beautiful.'],
          ['<b>Many a</b> + singular noun + singular verb', 'Many a man <b>has</b> died.'],
          ['<b>One of the</b> + plural noun + singular verb', 'One of the boys <b>is</b> absent.'],
          ['<b>The + adjective</b> = একটি শ্রেণি → plural', 'The rich <b>are</b> not always happy.'],
          ['Collective noun একক হিসেবে → singular; সদস্য আলাদা বোঝালে → plural', 'The jury <b>has</b> given its verdict. The jury <b>were</b> divided in opinion.']
        ]) +
        H.mn('“<b>The number</b> = একটা সংখ্যা (singular), <b>A number</b> = অনেকগুলো (plural)”। আর <b>Police, People, Poultry, Cattle</b> — “<b>৩P + গরু = সবসময় অনেক</b>”।'),
      quiz: [
        { q: 'Each of the boys ___ a pen.', o: ['have', 'has', 'are', 'were'], a: 1, e: 'Each → singular।' },
        { q: 'Neither he nor I ___ guilty.', o: ['is', 'are', 'am', 'be'], a: 2, e: 'নিকটবর্তী subject "I" → am।' },
        { q: 'The number of students ___ fifty.', o: ['are', 'is', 'were', 'have'], a: 1, e: 'The number of → singular।' },
        { q: 'A number of students ___ absent.', o: ['is', 'was', 'are', 'has'], a: 2, e: 'A number of → plural।' },
        { q: 'Mathematics ___ my favourite subject.', o: ['are', 'is', 'were', 'have'], a: 1, e: 'বিষয়ের নাম → singular।' },
        { q: 'The police ___ arrested the thief.', o: ['has', 'have', 'is', 'was'], a: 1, e: 'Police সবসময় plural।' },
        { q: 'Bread and butter ___ my breakfast.', o: ['are', 'is', 'were', 'have'], a: 1, e: 'একক খাবার বোঝায় → singular।' },
        { q: 'Many a man ___ died in the war.', o: ['have', 'has', 'are', 'were'], a: 1, e: 'Many a + singular।' },
        { q: 'The rich ___ not always happy.', o: ['is', 'are', 'was', 'has'], a: 1, e: 'The + adjective = শ্রেণি → plural।' },
        { q: 'The captain, with his players, ___ present.', o: ['were', 'was', 'are', 'have'], a: 1, e: 'with → প্রথম subject অনুযায়ী।' },
        { q: 'Which word has no plural form?', o: ['Book', 'Furniture', 'Chair', 'Table'], a: 1, e: 'Furniture, information, advice — uncountable।' }
      ],
      flash: [
        ['Each/Every/Either/Neither + verb?', 'Singular'],
        ['Neither…nor / Either…or + verb?', 'নিকটবর্তী subject অনুযায়ী'],
        ['The number of / A number of', 'singular / plural'],
        ['Police, cattle, people, poultry', 'সবসময় plural'],
        ['Furniture, information, advice, scenery', 'সবসময় singular, -s হয় না'],
        ['Many a + ?', 'singular noun + singular verb']
      ]
    },
    /* ------------------------------------------------------------ */
    {
      id: 'en-voice', title: 'Voice ও Narration', summary: 'Active-Passive ও Direct-Indirect রূপান্তরের ছক',
      html:
        '<h2>Voice: Active → Passive</h2><p>ধাপ: (১) Object কে Subject বানান, (২) Tense অনুযায়ী <b>be + V3</b>, (৩) মূল Subject কে <b>by + objective</b> করুন।</p>' +
        H.fig('<svg viewBox="0 0 640 140" xmlns="http://www.w3.org/2000/svg" font-family="Hind Siliguri, sans-serif"><text x="20" y="35" font-size="17" fill="currentColor"><tspan fill="#2563eb" font-weight="700">Rahim</tspan> writes <tspan fill="#e8344a" font-weight="700">a letter</tspan>.</text>' +
          '<path d="M60 45 C 120 100, 380 100, 460 105" stroke="#2563eb" fill="none" stroke-width="2" stroke-dasharray="5 4"/><path d="M170 45 C 140 80, 60 90, 40 100" stroke="#e8344a" fill="none" stroke-width="2" stroke-dasharray="5 4"/>' +
          '<text x="20" y="125" font-size="17" fill="currentColor"><tspan fill="#e8344a" font-weight="700">A letter</tspan> <tspan fill="#00704a" font-weight="700">is written</tspan> by <tspan fill="#2563eb" font-weight="700">Rahim</tspan>.</text><text x="400" y="35" font-size="12" fill="#888">Subject ↔ Object জায়গা বদল</text></svg>') +
        H.tbl(['Tense', 'Active', 'Passive (be + V3)'], [
          ['Present Indefinite', 'He writes a letter.', 'A letter <b>is written</b> by him.'],
          ['Present Continuous', 'He is writing a letter.', 'A letter <b>is being written</b> by him.'],
          ['Present Perfect', 'He has written a letter.', 'A letter <b>has been written</b> by him.'],
          ['Past Indefinite', 'He wrote a letter.', 'A letter <b>was written</b> by him.'],
          ['Past Continuous', 'He was writing a letter.', 'A letter <b>was being written</b> by him.'],
          ['Past Perfect', 'He had written a letter.', 'A letter <b>had been written</b> by him.'],
          ['Future', 'He will write a letter.', 'A letter <b>will be written</b> by him.'],
          ['Modal', 'You must do it.', 'It <b>must be done</b> by you.'],
          ['Imperative', 'Open the door.', '<b>Let</b> the door <b>be opened</b>.'],
          ['Interrogative', 'Who did it?', '<b>By whom was</b> it done?']
        ]) +
        H.tip('Perfect Continuous tense এবং Future Continuous-এর সাধারণত Passive হয় না। “by” ছাড়া ব্যতিক্রম: known <b>to</b>, pleased <b>with</b>, satisfied <b>with</b>, surprised <b>at</b>, filled <b>with</b>, interested <b>in</b>: He is known <b>to</b> all.') +
        H.tbl(['Pronoun (Subject)', 'Object form'], [['I', 'me'], ['we', 'us'], ['you', 'you'], ['he', 'him'], ['she', 'her'], ['they', 'them'], ['who', 'whom']]) +
        '<h2>Narration: Direct → Indirect</h2><ol><li>Reporting verb (said) Past হলে Reported speech-এর Tense এক ধাপ পিছিয়ে যায়।</li><li>Pronoun বক্তা/শ্রোতা অনুযায়ী বদলায়।</li><li>নিকটবর্তী শব্দ দূরবর্তী হয়।</li></ol>' +
        H.tbl(['Direct', 'Indirect', 'Direct', 'Indirect'], [
          ['am/is', 'was', 'are', 'were'], ['V1 (write)', 'V2 (wrote)', 'V2 (wrote)', 'had + V3'],
          ['has/have', 'had', 'will/shall', 'would/should'], ['can', 'could', 'may', 'might'],
          ['now', 'then', 'today', 'that day'], ['here', 'there', 'this', 'that'],
          ['tomorrow', 'the next day', 'yesterday', 'the previous day'], ['ago', 'before', 'come', 'go']
        ]) +
        H.tbl(['বাক্যের ধরন', 'Reporting verb', 'Example'], [
          ['Assertive', 'said / told', 'He said, "I am ill." → He said that he was ill.'],
          ['Interrogative (Wh)', 'asked', 'He said to me, "Where do you live?" → He asked me where I lived.'],
          ['Interrogative (Yes/No)', 'asked + if/whether', 'He said to me, "Are you ill?" → He asked me if I was ill.'],
          ['Imperative', 'told/ordered/requested + to', 'He said to me, "Go home." → He told me to go home.'],
          ['Imperative (Let’s)', 'proposed/suggested + that…should', 'He said, "Let us go." → He proposed that they should go.'],
          ['Optative', 'wished/prayed + that…might', 'He said, "May you be happy." → He wished that I might be happy.'],
          ['Exclamatory', 'exclaimed with joy/sorrow', 'He said, "Alas! I am undone." → He exclaimed with sorrow that he was undone.']
        ]) +
        H.warn('চিরন্তন সত্য হলে Tense বদলায় না: He said, "The earth moves round the sun." → He said that the earth <b>moves</b> round the sun.'),
      quiz: [
        { q: 'Passive of "He writes a letter." —', o: ['A letter was written by him.', 'A letter is written by him.', 'A letter is being written by him.', 'A letter has written by him.'], a: 1, e: 'Present Indefinite → is/am/are + V3।' },
        { q: 'Passive of "Open the door." —', o: ['The door is opened.', 'Let the door be opened.', 'The door be opened.', 'Let open the door.'], a: 1, e: 'Imperative → Let + object + be + V3।' },
        { q: 'He is known ___ all.', o: ['by', 'to', 'with', 'for'], a: 1, e: 'known to।' },
        { q: 'Passive of "Who did it?" —', o: ['Who was it done?', 'By whom was it done?', 'By whom it was done?', 'Whom did it?'], a: 1, e: 'Who → By whom।' },
        { q: 'He said, "I am ill." (Indirect) —', o: ['He said that he is ill.', 'He said that he was ill.', 'He told that I was ill.', 'He said that I am ill.'], a: 1, e: 'am → was, I → he।' },
        { q: 'He said to me, "Go home." (Indirect) —', o: ['He told me to go home.', 'He said me go home.', 'He told me that go home.', 'He asked me went home.'], a: 0, e: 'Imperative → told + to + V1।' },
        { q: '"Tomorrow" in indirect speech becomes —', o: ['the previous day', 'the next day', 'that day', 'today'], a: 1, e: 'tomorrow → the next day।' },
        { q: 'He said, "The earth moves round the sun." (Indirect) —', o: ['…the earth moved round the sun.', '…the earth moves round the sun.', '…the earth had moved…', '…the earth was moving…'], a: 1, e: 'চিরন্তন সত্যে Tense বদলায় না।' },
        { q: 'A letter ___ by him now.', o: ['is written', 'is being written', 'was written', 'has written'], a: 1, e: 'Present Continuous → is being + V3।' },
        { q: 'He said to me, "Are you ill?" (Indirect) —', o: ['He asked me if I was ill.', 'He asked me that I was ill.', 'He said me if I am ill.', 'He asked me was I ill.'], a: 0, e: 'Yes/No question → if/whether।' }
      ],
      flash: [
        ['Passive এর মূল সূত্র', 'Object → Subject; be (tense অনুযায়ী) + V3; by + মূল subject'],
        ['Imperative-এর Passive', 'Let + object + be + V3'],
        ['Present Perfect Passive', 'has/have been + V3'],
        ['Indirect-এ "now/here/this"', 'then / there / that'],
        ['Yes/No question-এর indirect', 'asked + if/whether + subject + verb'],
        ['Let us… এর indirect', 'proposed/suggested that… should']
      ]
    },
    /* ------------------------------------------------------------ */
    {
      id: 'en-prep', title: 'Appropriate Preposition', summary: 'যে Preposition গুলো বারবার পরীক্ষায় আসে',
      html:
        '<h2>সময় ও স্থানের in / on / at</h2>' +
        H.fig('<svg viewBox="0 0 700 190" xmlns="http://www.w3.org/2000/svg" font-family="Hind Siliguri, sans-serif"><polygon points="300,10 80,180 520,180" fill="#2563eb" opacity=".08" stroke="#2563eb"/><line x1="160" y1="118" x2="440" y2="118" stroke="#2563eb"/><line x1="230" y1="64" x2="370" y2="64" stroke="#2563eb"/>' +
          '<text x="300" y="50" text-anchor="middle" font-weight="700" font-size="16" fill="#e8344a">AT</text><text x="300" y="98" text-anchor="middle" font-weight="700" font-size="16" fill="#c27c00">ON</text><text x="300" y="160" text-anchor="middle" font-weight="700" font-size="16" fill="#00704a">IN</text>' +
          '<text x="390" y="50" font-size="12" fill="currentColor">নির্দিষ্ট মুহূর্ত/বিন্দু: at 5 pm, at night, at the gate</text><text x="445" y="100" font-size="12" fill="currentColor">দিন/তারিখ/পৃষ্ঠ: on Friday, on 21 Feb</text><text x="525" y="165" font-size="12" fill="currentColor" text-anchor="end">বড় সময়/স্থান: in 1971, in July, in Dhaka</text></svg>', 'যত নির্দিষ্ট, তত ওপরে: IN → ON → AT') +
        '<h2>Verb/Adjective + নির্দিষ্ট Preposition</h2>' +
        H.tbl(['Phrase', 'অর্থ', 'Phrase', 'অর্থ'], [
          ['abide <b>by</b>', 'মেনে চলা', 'accused <b>of</b>', 'অভিযুক্ত'],
          ['afraid <b>of</b>', 'ভীত', 'agree <b>with</b> (person) / <b>to</b> (proposal)', 'একমত'],
          ['angry <b>with</b> (person) / <b>at</b> (thing)', 'রাগান্বিত', 'aim <b>at</b>', 'লক্ষ্য করা'],
          ['belong <b>to</b>', 'অধিকারভুক্ত', 'bent <b>on</b>', 'বদ্ধপরিকর'],
          ['comply <b>with</b>', 'মেনে নেওয়া', 'congratulate <b>on</b>', 'অভিনন্দন জানানো'],
          ['consist <b>of</b>', 'গঠিত', 'depend <b>on</b> / rely <b>on</b>', 'নির্ভর করা'],
          ['devoid <b>of</b>', 'বর্জিত', 'die <b>of</b> (disease) / <b>from</b> (cause)', 'মারা যাওয়া'],
          ['differ <b>from</b>', 'ভিন্ন হওয়া', 'divide <b>into</b>', 'ভাগ করা'],
          ['entitled <b>to</b>', 'অধিকারী', 'fond <b>of</b>', 'অনুরাগী'],
          ['full <b>of</b>', 'পূর্ণ', 'good <b>at</b>', 'দক্ষ'],
          ['guilty <b>of</b>', 'দোষী', 'insist <b>on</b>', 'জোর দেওয়া'],
          ['interested <b>in</b>', 'আগ্রহী', 'jealous <b>of</b>', 'ঈর্ষান্বিত'],
          ['listen <b>to</b>', 'শোনা', 'married <b>to</b>', 'বিবাহিত'],
          ['prefer <b>to</b>', 'অধিক পছন্দ', 'prevent <b>from</b>', 'বাধা দেওয়া'],
          ['refrain <b>from</b>', 'বিরত থাকা', 'suffer <b>from</b>', 'ভোগা'],
          ['superior <b>to</b>', 'শ্রেষ্ঠ', 'translate <b>into</b>', 'অনুবাদ করা'],
          ['look <b>after</b>', 'দেখাশোনা', 'look <b>for</b>', 'খোঁজা'],
          ['senior <b>to</b>', 'জ্যেষ্ঠ', 'confident <b>of</b>', 'আত্মবিশ্বাসী']
        ]) +
        H.mn('<b>“Die of disease, die from cause”</b> — He died <b>of</b> cholera (রোগ), He died <b>from</b> overwork (কারণ)।<br><b>“Angry with a person, at a thing”</b> — মানুষের সাথে (with), জিনিসের ওপর (at)।') +
        '<h2>Group Verb (Phrasal Verb)</h2>' +
        H.tbl(['Phrasal verb', 'অর্থ', 'Phrasal verb', 'অর্থ'], [
          ['give up', 'ত্যাগ করা', 'put off', 'স্থগিত করা'], ['look into', 'তদন্ত করা', 'turn down', 'প্রত্যাখ্যান করা'],
          ['carry on', 'চালিয়ে যাওয়া', 'call off', 'বাতিল করা'], ['bring up', 'লালন-পালন করা', 'set out', 'যাত্রা শুরু করা'],
          ['break out', 'হঠাৎ শুরু হওয়া (যুদ্ধ, রোগ)', 'come across', 'হঠাৎ দেখা পাওয়া'], ['get rid of', 'মুক্তি পাওয়া'],
          ['look down upon', 'ঘৃণা করা', 'make out', 'বুঝতে পারা']
        ]),
      quiz: [
        { q: 'He died ___ cholera.', o: ['from', 'of', 'by', 'with'], a: 1, e: 'রোগে মৃত্যু — die of।' },
        { q: 'I agree ___ you.', o: ['to', 'with', 'on', 'at'], a: 1, e: 'ব্যক্তির সাথে একমত — agree with।' },
        { q: 'He is angry ___ me.', o: ['at', 'on', 'with', 'to'], a: 2, e: 'ব্যক্তির ওপর রাগ — angry with।' },
        { q: 'The book consists ___ ten chapters.', o: ['in', 'with', 'of', 'from'], a: 2, e: 'consist of।' },
        { q: 'He was accused ___ theft.', o: ['for', 'of', 'with', 'about'], a: 1, e: 'accused of।' },
        { q: 'I prefer tea ___ coffee.', o: ['than', 'to', 'over', 'from'], a: 1, e: 'prefer A to B।' },
        { q: 'He insisted ___ going.', o: ['to', 'on', 'for', 'at'], a: 1, e: 'insist on।' },
        { q: '"Put off" means —', o: ['cancel', 'postpone', 'remove', 'wear'], a: 1, e: 'put off = স্থগিত করা।' },
        { q: '"Call off" means —', o: ['cancel', 'phone', 'postpone', 'invite'], a: 0, e: 'call off = বাতিল করা।' },
        { q: 'We met ___ Friday.', o: ['in', 'at', 'on', 'by'], a: 2, e: 'দিনের আগে on।' },
        { q: 'He was born ___ 1971.', o: ['on', 'in', 'at', 'by'], a: 1, e: 'সালের আগে in।' },
        { q: 'He is devoid ___ common sense.', o: ['from', 'of', 'in', 'with'], a: 1, e: 'devoid of।' }
      ],
      flash: [
        ['die of / die from', 'রোগে / কারণে'], ['angry with / angry at', 'ব্যক্তির ওপর / জিনিসের ওপর'], ['agree with / agree to', 'ব্যক্তির সাথে / প্রস্তাবে'],
        ['consist of / devoid of / guilty of', 'সবগুলোতে "of"'], ['prefer A ___ B', 'to'], ['give up / put off / call off', 'ত্যাগ / স্থগিত / বাতিল'],
        ['in / on / at (সময়)', 'বছর-মাস / দিন-তারিখ / নির্দিষ্ট সময়']
      ]
    },
    /* ------------------------------------------------------------ */
    {
      id: 'en-vocab', title: 'Vocabulary: Synonym, Antonym, Spelling ও Idiom', summary: 'সবচেয়ে বেশি আসা শব্দ ও বাগধারা',
      html:
        '<h2>Synonyms</h2>' +
        H.tbl(['Word', 'Synonym', 'বাংলা অর্থ'], [
          ['Abandon', 'Leave, desert, forsake', 'ত্যাগ করা'], ['Abundant', 'Plentiful, ample', 'প্রচুর'], ['Brief', 'Short, concise', 'সংক্ষিপ্ত'],
          ['Candid', 'Frank, honest', 'অকপট'], ['Diligent', 'Hardworking, industrious', 'পরিশ্রমী'], ['Eminent', 'Famous, renowned', 'বিখ্যাত'],
          ['Fragile', 'Brittle, delicate', 'ভঙ্গুর'], ['Genuine', 'Real, authentic', 'খাঁটি'], ['Hostile', 'Unfriendly, inimical', 'শত্রুভাবাপন্ন'],
          ['Obstinate', 'Stubborn', 'একগুঁয়ে'], ['Prudent', 'Wise, sensible', 'বিচক্ষণ'], ['Rapid', 'Fast, swift', 'দ্রুত'],
          ['Vacant', 'Empty', 'শূন্য'], ['Wealthy', 'Rich, affluent', 'ধনী'], ['Enormous', 'Huge, vast, immense', 'বিশাল']
        ]) +
        '<h2>Antonyms</h2>' +
        H.pills([['Ancient', '↔ Modern'], ['Artificial', '↔ Natural'], ['Expand', '↔ Contract'], ['Generous', '↔ Mean/Stingy'], ['Humble', '↔ Proud'], ['Optimist', '↔ Pessimist'], ['Permanent', '↔ Temporary'], ['Rigid', '↔ Flexible'], ['Victory', '↔ Defeat'], ['Scarce', '↔ Abundant'], ['Guilty', '↔ Innocent'], ['Import', '↔ Export'], ['Increase', '↔ Decrease'], ['Accept', '↔ Reject'], ['Major', '↔ Minor']]) +
        '<h2>Correct Spelling — সবচেয়ে ভুল হয় যেগুলো</h2>' +
        H.pills(['Accommodation', 'Committee', 'Embarrass', 'Occurrence', 'Separate', 'Necessary', 'Lieutenant', 'Millennium', 'Questionnaire', 'Receive', 'Privilege', 'Entrepreneur', 'Conscience', 'Government', 'Mischievous', 'Pronunciation', 'Definitely', 'Beginning', 'Recommend', 'Guarantee', 'Bureaucracy', 'Colleague', 'Maintenance', 'Achievement', 'Psychology']) +
        H.mn('<b>Accommodation</b>: দুটি c ও দুটি m — অতিথিশালার কক্ষে যেমন দুটি শয্যা, দুটি বালিশ।<br><b>Necessary</b>: “one Collar, two Sleeves” — একটা c, দুটো s।<br><b>Separate</b>: “There is <b>a rat</b> in sep<b>arat</b>e.”<br><b>Receive</b>: “i before e, except after c” — rec<b>ei</b>ve, bel<b>ie</b>ve।<br><b>Pronunciation</b>: pronounce থেকে এলেও এতে “o” নেই: pron<b>u</b>nciation।', 'বানানের মজার কৌশল') +
        '<h2>Idioms & Phrases</h2>' +
        H.tbl(['Idiom', 'Meaning', 'Idiom', 'Meaning'], [
          ['A piece of cake', 'খুব সহজ', 'Apple of discord', 'বিবাদের কারণ'], ['Apple of one’s eye', 'অতি প্রিয়', 'At a loss', 'কিংকর্তব্যবিমূঢ়'],
          ['At daggers drawn', 'চরম শত্রুতা', 'Bad blood', 'শত্রুতা'], ['Break the ice', 'নীরবতা ভাঙা', 'By fits and starts', 'অনিয়মিতভাবে'],
          ['Burn the midnight oil', 'রাত জেগে পড়া/কাজ করা', 'Crocodile tears', 'মায়াকান্না'], ['Cry for the moon', 'অসম্ভব কিছু চাওয়া', 'Bolt from the blue', 'বিনা মেঘে বজ্রপাত'],
          ['In black and white', 'লিখিতভাবে', 'Null and void', 'বাতিল'], ['Once in a blue moon', 'কদাচিৎ', 'Red-letter day', 'স্মরণীয় দিন'],
          ['White elephant', 'ব্যয়বহুল কিন্তু অকেজো', 'At a stone’s throw', 'খুব কাছে'], ['By hook or by crook', 'যেকোনো উপায়ে', 'Hard and fast', 'কঠোর (নিয়ম)'],
          ['Out of the question', 'অসম্ভব', 'Achilles’ heel', 'দুর্বল স্থান'], ['Call a spade a spade', 'স্পষ্ট কথা বলা', 'Bear the brunt', 'প্রধান চাপ সহ্য করা']
        ]),
      quiz: [
        { q: 'Synonym of "Diligent" —', o: ['Lazy', 'Hardworking', 'Clever', 'Honest'], a: 1, e: 'Diligent = পরিশ্রমী।' },
        { q: 'Antonym of "Generous" —', o: ['Kind', 'Mean', 'Rich', 'Proud'], a: 1, e: 'Generous (উদার) ↔ Mean/Stingy (কৃপণ)।' },
        { q: 'Correct spelling —', o: ['Accomodation', 'Accommodation', 'Acommodation', 'Accommodasion'], a: 1, e: 'দুটো c, দুটো m।' },
        { q: 'Correct spelling —', o: ['Neccessary', 'Necessary', 'Necesary', 'Neccesary'], a: 1, e: 'one collar (c), two sleeves (ss)।' },
        { q: '"Crocodile tears" means —', o: ['Real sorrow', 'False sorrow', 'Great joy', 'Fear'], a: 1, e: 'মায়াকান্না।' },
        { q: '"Once in a blue moon" means —', o: ['Always', 'Rarely', 'Every month', 'At night'], a: 1, e: 'কদাচিৎ।' },
        { q: '"In black and white" means —', o: ['Clearly', 'In writing', 'Colourless', 'Secretly'], a: 1, e: 'লিখিতভাবে।' },
        { q: '"White elephant" means —', o: ['A rare animal', 'Costly but useless thing', 'A pure thing', 'A big man'], a: 1, e: 'ব্যয়বহুল কিন্তু অকেজো।' },
        { q: 'Synonym of "Obstinate" —', o: ['Flexible', 'Stubborn', 'Polite', 'Weak'], a: 1, e: 'একগুঁয়ে।' },
        { q: 'Correct spelling —', o: ['Recieve', 'Receive', 'Receve', 'Riceive'], a: 1, e: 'i before e except after c।' },
        { q: '"At daggers drawn" means —', o: ['Very friendly', 'In bitter enmity', 'Ready to fight a war', 'Afraid'], a: 1, e: 'চরম শত্রুতা।' },
        { q: 'Correct spelling —', o: ['Pronounciation', 'Pronunciation', 'Pronunciasion', 'Prenunciation'], a: 1, e: 'Pronunciation — "o" নেই।' }
      ],
      flash: [
        ['Diligent / Prudent / Candid', 'পরিশ্রমী / বিচক্ষণ / অকপট'], ['Accommodation বানান কৌশল', 'দুটো c, দুটো m'], ['Necessary বানান কৌশল', 'one collar, two sleeves (c, ss)'],
        ['Crocodile tears', 'মায়াকান্না'], ['Bolt from the blue', 'বিনা মেঘে বজ্রপাত'], ['White elephant', 'ব্যয়বহুল কিন্তু অকেজো'], ['Apple of discord', 'বিবাদের কারণ'], ['Null and void', 'বাতিল']
      ]
    },
    /* ------------------------------------------------------------ */
    {
      id: 'en-article', title: 'Article ও Sentence Correction', summary: 'a, an, the এর ব্যবহার ও সাধারণ ভুল সংশোধন',
      html:
        '<h2>A নাকি An? — নির্ণায়ক উচ্চারণ, বানান নয়</h2>' +
        H.tbl(['a (ব্যঞ্জনধ্বনি)', 'an (স্বরধ্বনি)'], [
          ['a <b>u</b>niversity (ইউ উচ্চারণ)', 'an <b>h</b>our (h নীরব)'],
          ['a <b>E</b>uropean (ইউ)', 'an <b>h</b>onest man'],
          ['a <b>o</b>ne-taka note (ওয়ান)', 'an <b>M</b>.A. (এম)'],
          ['a <b>u</b>seful book', 'an <b>S</b>.S.C. candidate (এস)'],
          ['a <b>h</b>istoric place (সাধারণত)', 'an <b>u</b>mbrella, an <b>F</b>.I.R.']
        ]) +
        H.mn('শব্দটা জোরে উচ্চারণ করুন: প্রথম আওয়াজ <b>অ, আ, ই, এ, ও</b> হলে “an”; <b>ইউ, ওয়া</b> বা অন্য ব্যঞ্জন হলে “a”।') +
        '<h2>The — কখন বসে</h2><ul><li>নদী, সাগর, মহাসাগর, পর্বতমালা: <b>the</b> Padma, <b>the</b> Bay of Bengal, <b>the</b> Himalayas (একক পর্বতের আগে নয়: Mount Everest)।</li>' +
        '<li>অনন্য বস্তু: <b>the</b> sun, <b>the</b> moon, <b>the</b> earth, <b>the</b> sky।</li>' +
        '<li>ধর্মগ্রন্থ, পত্রিকা: <b>the</b> Quran, <b>the</b> Daily Star।</li>' +
        '<li>Superlative ও ordinal: <b>the</b> best, <b>the</b> first।</li>' +
        '<li>দিক: <b>the</b> east। জাতি: <b>the</b> English।</li></ul>' +
        H.warn('যেসবের আগে <b>the বসে না</b>: খেলার নাম (play football), ভাষা (speak English), খাবারের বেলা (at breakfast), রোগ (suffer from fever), এবং মূল উদ্দেশ্যে ব্যবহৃত স্থান: go to <b>school</b> (পড়তে), go to <b>the school</b> (অন্য কাজে)।') +
        '<h2>Sentence Correction — বারবার আসা ভুল</h2>' +
        H.tbl(['Incorrect', 'Correct'], [
          ['He is senior than me.', 'He is senior <b>to</b> me.'],
          ['I am working here for five years.', 'I <b>have been working</b> here for five years.'],
          ['He gave me many advices.', 'He gave me <b>much advice / many pieces of advice</b>.'],
          ['One of my friend is a doctor.', 'One of my <b>friends</b> is a doctor.'],
          ['He is more stronger than me.', 'He is <b>stronger</b> than I (am).'],
          ['Though he is poor but he is honest.', 'Though he is poor, he is honest.'],
          ['I have seen him yesterday.', 'I <b>saw</b> him yesterday.'],
          ['He did not came.', 'He did not <b>come</b>.'],
          ['Let him to go.', 'Let him <b>go</b>.'],
          ['The cattle is grazing.', 'The cattle <b>are</b> grazing.'],
          ['Each of the students have a book.', 'Each of the students <b>has</b> a book.'],
          ['He returned back home.', 'He returned home.']
        ]),
      quiz: [
        { q: 'He is ___ honest man.', o: ['a', 'an', 'the', 'no article'], a: 1, e: 'h নীরব — "অনেস্ট"।' },
        { q: 'She is ___ university student.', o: ['a', 'an', 'the', 'no article'], a: 0, e: '"ইউনিভার্সিটি" — ব্যঞ্জনধ্বনি।' },
        { q: '___ Padma is a big river.', o: ['A', 'An', 'The', 'No article'], a: 2, e: 'নদীর নামের আগে the।' },
        { q: 'He is ___ M.A.', o: ['a', 'an', 'the', 'no article'], a: 1, e: '"এম" — স্বরধ্বনি।' },
        { q: 'Which sentence is correct?', o: ['I have seen him yesterday.', 'I saw him yesterday.', 'I had seen him yesterday.', 'I see him yesterday.'], a: 1, e: 'yesterday — Past Indefinite।' },
        { q: 'Which is correct?', o: ['Let him to go.', 'Let him go.', 'Let him going.', 'Let him goes.'], a: 1, e: 'Let + object + V1।' },
        { q: 'Which is correct?', o: ['One of my friend is a doctor.', 'One of my friends is a doctor.', 'One of my friends are doctors.', 'One of my friend are a doctor.'], a: 1, e: 'One of + plural noun + singular verb।' },
        { q: 'They play ___ football.', o: ['a', 'an', 'the', 'no article'], a: 3, e: 'খেলার নামের আগে article বসে না।' },
        { q: 'Which is correct?', o: ['He gave me many advices.', 'He gave me much advice.', 'He gave me an advice.', 'He gave me advices.'], a: 1, e: 'advice uncountable।' }
      ],
      flash: [
        ['a নাকি an — নির্ধারক কী?', 'বানান নয়, উচ্চারণের প্রথম ধ্বনি'],
        ['an hour, an honest, an M.A.', 'স্বরধ্বনি দিয়ে উচ্চারণ শুরু'],
        ['a university, a European, a one-taka note', 'ব্যঞ্জনধ্বনি (ইউ/ওয়া) দিয়ে শুরু'],
        ['নদী/সাগর/পর্বতমালার আগে', 'the (একক পর্বতের আগে নয়)'],
        ['খেলা, ভাষা, রোগের নামের আগে', 'কোনো article নয়']
      ]
    }
  ]
});
