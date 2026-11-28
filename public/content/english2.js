/* English: additional lessons */
addLessons('english', [
  /* ------------------------------------------------------------ */
  {
    id: 'en-transform', title: 'Sentence Types ও Transformation', summary: 'Simple–Complex–Compound, Affirmative–Negative, Degree পরিবর্তন',
    intro: 'Transformation-এর প্রশ্নে বাক্যের অর্থ অপরিবর্তিত রেখে কেবল কাঠামো বদলাতে হয়। প্রতিটি রূপান্তরের পেছনে কয়েকটি নির্দিষ্ট সূত্র কাজ করে; সূত্রগুলো একবার আয়ত্তে এলে নতুন বাক্যেও সহজে প্রয়োগ করা যায়।',
    html:
      '<h2>Simple, Complex ও Compound</h2>' +
      H.tbl(['Type', 'Structure', 'Example'], [
        ['Simple', 'একটি finite verb', 'Being ill, he could not come.'],
        ['Complex', 'একটি principal clause + এক বা একাধিক subordinate clause (because, when, if, that, who, which)', 'As he was ill, he could not come.'],
        ['Compound', 'দুটি independent clause, coordinating conjunction দিয়ে যুক্ত (and, but, or, so)', 'He was ill, so he could not come.']
      ]) +
      H.tbl(['Simple', 'Complex', 'Compound'], [
        ['In spite of being poor, he is honest.', 'Though he is poor, he is honest.', 'He is poor, but he is honest.'],
        ['He worked hard to pass.', 'He worked hard so that he could pass.', 'He wanted to pass, so he worked hard.'],
        ['Seeing the police, the thief ran away.', 'When the thief saw the police, he ran away.', 'The thief saw the police and ran away.'],
        ['I know his address.', 'I know where he lives.', 'He lives somewhere, and I know that place.']
      ]) +
      H.mn('<b>Simple</b>-এ conjunction নেই (participle, infinitive বা preposition দিয়ে কাজ চলে); <b>Complex</b>-এ “নির্ভরশীল” conjunction (as, because, when, though, if, that); <b>Compound</b>-এ “সমান মর্যাদার” conjunction (and, but, or, so)। মনে রাখুন <b>FANBOYS</b>: For, And, Nor, But, Or, Yet, So — এরা Compound বানায়।', 'চেনার কৌশল') +
      '<h2>Affirmative ↔ Negative</h2>' +
      H.tbl(['Affirmative', 'Negative'], [
        ['He is always punctual.', 'He is never late.'], ['Only Rahim can do it.', 'None but Rahim can do it.'], ['He is the best boy in the class.', 'No other boy in the class is as good as he.'],
        ['Everybody loves his country.', 'There is nobody who does not love his country.'], ['He is too weak to walk.', 'He is so weak that he cannot walk.'], ['As soon as he came, I left.', 'No sooner had he come than I left.']
      ]) +
      '<h2>Degree of Comparison পরিবর্তন</h2>' +
      H.tbl(['Superlative', 'Comparative', 'Positive'], [
        ['Dhaka is the biggest city in Bangladesh.', 'Dhaka is bigger than any other city in Bangladesh.', 'No other city in Bangladesh is as big as Dhaka.'],
        ['Mount Everest is the highest peak in the world.', 'Everest is higher than all other peaks in the world.', 'No other peak in the world is as high as Everest.'],
        ['Rahim is one of the best boys in the class.', 'Rahim is better than most other boys in the class.', 'Very few boys in the class are as good as Rahim.']
      ]) +
      H.tip('Positive-এ রূপান্তরের সময় affirmative বাক্যে <b>as … as</b>, negative বাক্যে <b>so/as … as</b> বসে। “One of the …” ধরনের superlative থেকে Positive করতে “Very few …” দিয়ে শুরু করুন।'),
    quiz: [
      { q: '"Though he is poor, he is honest." — This is a —', o: ['Simple sentence', 'Complex sentence', 'Compound sentence', 'Exclamatory sentence'], a: 1, e: '"Though" subordinate clause শুরু করে।' },
      { q: 'Compound form of "Seeing the police, the thief ran away." —', o: ['When the thief saw the police, he ran away.', 'The thief saw the police and ran away.', 'Having seen the police, the thief ran away.', 'The thief ran away seeing the police.'], a: 1, e: '"and" দিয়ে দুটি independent clause।' },
      { q: 'Negative of "Only Rahim can do it." —', o: ['Rahim cannot do it.', 'None but Rahim can do it.', 'Not only Rahim can do it.', 'No one can do it.'], a: 1, e: 'Only → None but (ব্যক্তি)।' },
      { q: 'Positive of "Dhaka is the biggest city in Bangladesh." —', o: ['Dhaka is bigger than other cities.', 'No other city in Bangladesh is as big as Dhaka.', 'Dhaka is a big city.', 'Dhaka is as big as other cities.'], a: 1, e: '' },
      { q: '"No sooner had he come than I left." — Affirmative form —', o: ['He came and I left.', 'As soon as he came, I left.', 'When I left, he came.', 'He came after I left.'], a: 1, e: '' },
      { q: 'Which conjunction makes a compound sentence?', o: ['because', 'although', 'but', 'when'], a: 2, e: 'FANBOYS: For, And, Nor, But, Or, Yet, So।' },
      { q: 'Complex form of "I know his address." —', o: ['I know where he lives.', 'I know his address and house.', 'Knowing his address, I went.', 'His address is known to me.'], a: 0, e: 'noun clause।' },
      { q: '"He is too weak to walk." — Complex form —', o: ['He is so weak that he cannot walk.', 'He is weak and cannot walk.', 'Being weak, he cannot walk.', 'He is very weak to walk.'], a: 0, e: 'too … to → so … that … cannot।' }
    ],
    flash: [['FANBOYS', 'For, And, Nor, But, Or, Yet, So — compound sentence-এর conjunction'], ['Only (ব্যক্তি) → Negative', 'None but'], ['too … to → Complex', 'so … that … cannot'], ['As soon as → Negative', 'No sooner … than'], ['Superlative → Positive', 'No other … as … as']]
  },
  /* ------------------------------------------------------------ */
  {
    id: 'en-verbals', title: 'Gerund, Infinitive, Participle ও Modals', summary: 'Non-finite verb চেনা ও Modal-এর প্রয়োগ',
    intro: 'একই “verb + ing” রূপ কোথাও noun-এর কাজ করে (Gerund), কোথাও adjective-এর (Participle)। এই সূক্ষ্ম পার্থক্য এবং কোন verb-এর পরে infinitive আর কোনটির পরে gerund বসে, তা নিয়োগ পরীক্ষায় নিয়মিত যাচাই করা হয়।',
    html:
      H.tbl(['Form', 'কাজ', 'Example'], [
        ['Gerund (V + ing)', 'Noun-এর কাজ করে', '<b>Swimming</b> is a good exercise. He is fond of <b>reading</b>.'],
        ['Present Participle (V + ing)', 'Adjective-এর কাজ করে', 'a <b>running</b> train, a <b>sleeping</b> child'],
        ['Past Participle (V3)', 'Adjective বা passive অর্থে', 'a <b>broken</b> chair, <b>written</b> exam'],
        ['Infinitive (to + V1)', 'Noun, adjective বা adverb-এর কাজ', 'I want <b>to learn</b>. He came <b>to see</b> me.']
      ]) +
      H.mn('V-ing এর <b>আগে “a/the” বা পরে noun থাকলে Participle</b> (a running train); <b>বাক্যের subject বা preposition-এর পরে থাকলে Gerund</b> (Swimming is…, fond of reading)।', 'Gerund বনাম Participle') +
      '<h2>কোন verb-এর পরে কী বসে</h2>' +
      H.tbl(['শুধু Gerund (V-ing)', 'শুধু Infinitive (to + V1)', 'Infinitive ছাড়া V1 (bare infinitive)'], [
        ['avoid, enjoy, finish, mind, practise, deny, admit, keep, suggest, cannot help, look forward to, be used to, with a view to', 'want, decide, hope, agree, refuse, promise, plan, expect, wish, learn', 'let, make, help (ঐচ্ছিক), see, hear, had better, would rather, need not, dare not']
      ]) +
      H.ex('I cannot help <b>laughing</b>. · He avoided <b>meeting</b> me. · She decided <b>to go</b>. · Let him <b>go</b>. · You had better <b>see</b> a doctor. · I would rather <b>die</b> than beg.') +
      '<h2>Modal Auxiliaries</h2>' +
      H.tbl(['Modal', 'অর্থ/প্রয়োগ', 'Example'], [
        ['can / could', 'সামর্থ্য; ভদ্র অনুরোধ (could)', 'I can swim. Could you help me?'], ['may / might', 'অনুমতি; সম্ভাবনা', 'May I come in? It might rain.'],
        ['must', 'বাধ্যবাধকতা; দৃঢ় অনুমান', 'You must obey the law. He must be ill.'], ['should / ought to', 'কর্তব্য, উপদেশ', 'We should respect our parents.'],
        ['shall / will', 'ভবিষ্যৎ; প্রতিশ্রুতি', 'I shall go. I will help you.'], ['used to', 'অতীতের অভ্যাস', 'He used to smoke.'], ['need / dare', 'প্রয়োজন / সাহস (negative ও প্রশ্নে modal)', 'You need not go. How dare you say so?']
      ]),
    quiz: [
      { q: '"Swimming is a good exercise." — "Swimming" is a —', o: ['Participle', 'Gerund', 'Infinitive', 'Adjective'], a: 1, e: 'Subject হিসেবে noun-এর কাজ।' },
      { q: '"a running train" — "running" is a —', o: ['Gerund', 'Present participle', 'Infinitive', 'Noun'], a: 1, e: 'train-কে বিশেষিত করছে।' },
      { q: 'I cannot help ___.', o: ['laugh', 'to laugh', 'laughing', 'laughed'], a: 2, e: 'cannot help + V-ing।' },
      { q: 'She decided ___ abroad.', o: ['going', 'to go', 'go', 'gone'], a: 1, e: 'decide + to + V1।' },
      { q: 'Let him ___.', o: ['to go', 'going', 'go', 'goes'], a: 2, e: 'let + bare infinitive।' },
      { q: 'You had better ___ a doctor.', o: ['to see', 'seeing', 'see', 'saw'], a: 2, e: 'had better + V1।' },
      { q: 'He avoided ___ me.', o: ['to meet', 'meeting', 'meet', 'met'], a: 1, e: 'avoid + V-ing।' },
      { q: 'Which modal expresses polite request?', o: ['must', 'could', 'shall', 'used to'], a: 1, e: 'Could you …?' },
      { q: '"He used to smoke." means —', o: ['He smokes now', 'He smoked regularly in the past', 'He will smoke', 'He never smoked'], a: 1, e: 'অতীতের অভ্যাস।' },
      { q: 'You ___ not go there.', o: ['need', 'needs', 'needed to', 'needing'], a: 0, e: 'need not (modal) + V1।' }
    ],
    flash: [['Gerund বনাম Participle', 'Gerund = noun-এর কাজ; Participle = adjective-এর কাজ'], ['Gerund নেয় এমন verb', 'avoid, enjoy, finish, mind, deny, cannot help, look forward to'], ['Infinitive নেয় এমন verb', 'want, decide, hope, agree, refuse, promise'], ['Bare infinitive নেয়', 'let, make, had better, would rather']]
  },
  /* ------------------------------------------------------------ */
  {
    id: 'en-confusing', title: 'Confusing Words ও One-word Substitution', summary: 'কাছাকাছি বানানের শব্দজোড় এবং এক কথায় প্রকাশ',
    intro: 'ইংরেজিতে কিছু শব্দজোড়ের বানান প্রায় এক, কিন্তু অর্থ সম্পূর্ণ আলাদা — যেমন stationary ও stationery। পরীক্ষক ঠিক এই জায়গাগুলোতেই প্রশ্ন তৈরি করেন। সঙ্গে রয়েছে বহুল প্রচলিত One-word substitution।',
    html:
      H.tbl(['Word', 'Meaning', 'Word', 'Meaning'], [
        ['affect (v)', 'প্রভাবিত করা', 'effect (n)', 'ফল, প্রভাব'], ['principal', 'প্রধান; অধ্যক্ষ', 'principle', 'নীতি'], ['stationary', 'স্থির', 'stationery', 'লেখার সামগ্রী'],
        ['advice (n)', 'উপদেশ', 'advise (v)', 'উপদেশ দেওয়া'], ['practice (n)', 'অনুশীলন', 'practise (v)', 'অনুশীলন করা'], ['lose', 'হারানো', 'loose', 'ঢিলা'],
        ['beside', 'পাশে', 'besides', 'তা ছাড়া'], ['compliment', 'প্রশংসা', 'complement', 'পরিপূরক'], ['council', 'পরিষদ', 'counsel', 'পরামর্শ'],
        ['its', 'এর (possessive)', 'it’s', 'it is'], ['desert', 'মরুভূমি', 'dessert', 'মিষ্টান্ন'], ['personal', 'ব্যক্তিগত', 'personnel', 'কর্মীবৃন্দ'],
        ['eligible', 'যোগ্য', 'illegible', 'অস্পষ্ট (লেখা)'], ['emigrate', 'দেশ ছেড়ে যাওয়া', 'immigrate', 'অন্য দেশে এসে বসবাস'], ['human', 'মানবিক/মানুষ', 'humane', 'দয়ালু']
      ]) +
      H.mn('<b>stationEry</b>-তে <b>E</b> = <b>E</b>nvelope (খাম) — লেখার সামগ্রী। <b>stationAry</b>-তে <b>A</b> = st<b>A</b>nd still — স্থির।<br><b>dessert</b>-এ দুটি s — মিষ্টি বেশি খেতে মন চায় বলে দুবার!<br><b>principAL</b> = প্রধান ব্যক্তি, যিনি আপনার “PAL” (বন্ধু); <b>principLE</b> = ru<b>LE</b>, নীতি।', 'বানানের কৌশল') +
      '<h2>One-word Substitution</h2>' +
      H.tbl(['Phrase', 'One word', 'Phrase', 'One word'], [
        ['One who knows everything', 'Omniscient', 'One who is present everywhere', 'Omnipresent'], ['One who can do everything', 'Omnipotent', 'A person who does not believe in God', 'Atheist'],
        ['Fear of water', 'Hydrophobia', 'A speech made without preparation', 'Extempore'], ['One who cannot be corrected', 'Incorrigible', 'That which cannot be read', 'Illegible'],
        ['Life history written by oneself', 'Autobiography', 'Life history written by another', 'Biography'], ['One who eats both plants and flesh', 'Omnivorous', 'One who eats only plants', 'Herbivorous'],
        ['Killing of one’s own self', 'Suicide', 'A place where orphans live', 'Orphanage'], ['A person who loves his country', 'Patriot', 'One who works for the welfare of mankind', 'Philanthropist'],
        ['A list of books', 'Catalogue', 'A collection of poems', 'Anthology'], ['A government by the people', 'Democracy', 'Rule by one person with absolute power', 'Autocracy']
      ]) +
      H.tip('“<b>Omni</b>” মানে “সব”: Omniscient (সব জানে), Omnipresent (সব জায়গায় আছে), Omnipotent (সব পারে), Omnivorous (সব খায়)। শব্দের মূল জানলে অনেক নতুন শব্দও অনুমান করা যায়।'),
    quiz: [
      { q: 'We bought some ___ (paper, pen, envelope).', o: ['stationary', 'stationery', 'stationory', 'stationaries'], a: 1, e: 'লেখার সামগ্রী।' },
      { q: 'He is a man of ___.', o: ['principal', 'principle', 'principel', 'principles'], a: 1, e: 'নীতি।' },
      { q: 'Please give me some ___.', o: ['advise', 'advice', 'advices', 'advicing'], a: 1, e: 'noun — advice।' },
      { q: 'Smoking ___ health.', o: ['effects', 'affects', 'affect', 'effect'], a: 1, e: 'verb — affects।' },
      { q: 'One who knows everything —', o: ['Omnipotent', 'Omniscient', 'Omnipresent', 'Omnivorous'], a: 1, e: '' },
      { q: 'A speech made without preparation —', o: ['Extempore', 'Eloquent', 'Prologue', 'Epilogue'], a: 0, e: '' },
      { q: 'Life history written by oneself —', o: ['Biography', 'Autobiography', 'Memoir', 'Diary'], a: 1, e: '' },
      { q: 'A person who does not believe in God —', o: ['Theist', 'Atheist', 'Pagan', 'Agnostic'], a: 1, e: '' },
      { q: 'Fear of water —', o: ['Hydrophobia', 'Claustrophobia', 'Acrophobia', 'Xenophobia'], a: 0, e: '' },
      { q: 'One who cannot be corrected —', o: ['Incorrigible', 'Invincible', 'Illegible', 'Indelible'], a: 0, e: '' },
      { q: 'A collection of poems —', o: ['Catalogue', 'Anthology', 'Glossary', 'Index'], a: 1, e: '' }
    ],
    flash: [['stationary / stationery', 'স্থির / লেখার সামগ্রী'], ['principal / principle', 'প্রধান / নীতি'], ['advice / advise', 'উপদেশ (n) / উপদেশ দেওয়া (v)'], ['affect / effect', 'প্রভাবিত করা (v) / ফল (n)'], ['Omniscient / Omnipresent / Omnipotent', 'সর্বজ্ঞ / সর্বব্যাপী / সর্বশক্তিমান'], ['Extempore', 'প্রস্তুতি ছাড়া বক্তৃতা']]
  }
]);
