/* Question bank: English */
QB.add('english', function (T) {
  /* ---------- Synonyms: প্রতিটি লাইন একই অর্থের শব্দগুচ্ছ ---------- */
  var SYN = T.table(`
Abandon, Desert, Forsake, Quit
Abundant, Plentiful, Ample, Copious
Accurate, Correct, Exact, Precise
Acquire, Obtain, Gain, Procure
Adequate, Sufficient, Enough
Affluent, Wealthy, Rich, Opulent
Agile, Nimble, Quick
Alter, Change, Modify
Ancient, Old, Antique, Archaic
Anxious, Worried, Uneasy
Apparent, Obvious, Evident, Manifest
Arrogant, Haughty, Proud, Conceited
Assist, Help, Aid, Support
Authentic, Genuine, Real
Benevolent, Kind, Generous, Charitable
Brave, Bold, Courageous, Valiant, Fearless
Brief, Short, Concise, Succinct
Calm, Quiet, Placid, Tranquil, Serene
Candid, Frank, Outspoken, Straightforward
Cease, Stop, Halt, Discontinue
Commence, Begin, Start, Initiate
Conceal, Hide, Cover
Courteous, Polite, Civil, Gracious
Cunning, Crafty, Sly, Wily
Dearth, Scarcity, Shortage, Lack
Diligent, Hardworking, Industrious, Assiduous
Diminish, Decrease, Lessen, Reduce
Docile, Obedient, Submissive, Tame
Eminent, Famous, Renowned, Illustrious, Celebrated
Enormous, Huge, Gigantic, Immense, Vast
Eradicate, Eliminate, Remove, Uproot
Essential, Necessary, Vital, Indispensable
Eternal, Everlasting, Perpetual, Endless
Fatigue, Tiredness, Weariness, Exhaustion
Feeble, Weak, Frail
Fragile, Delicate, Brittle
Frequent, Often, Common, Regular
Gloomy, Dark, Dismal, Sullen
Grief, Sorrow, Sadness, Woe
Hamper, Hinder, Obstruct, Impede
Hazard, Danger, Peril, Risk, Jeopardy
Hostile, Unfriendly, Inimical, Antagonistic
Humble, Modest, Meek
Imminent, Impending, Approaching
Impartial, Unbiased, Neutral, Fair
Incessant, Continuous, Ceaseless, Constant
Indolent, Lazy, Idle, Sluggish
Inquire, Ask, Question, Query
Intelligent, Clever, Smart, Shrewd, Bright
Jovial, Cheerful, Merry, Jolly
Lethal, Deadly, Fatal, Mortal
Liberty, Freedom, Independence
Meagre, Scanty, Insufficient, Sparse
Mend, Repair, Fix
Notorious, Infamous, Disreputable
Novice, Beginner, Learner, Apprentice
Obstinate, Stubborn, Headstrong, Adamant
Prudent, Wise, Sagacious, Judicious, Sensible
Quarrel, Dispute, Argument, Altercation
Rapid, Fast, Swift, Speedy
Reluctant, Unwilling, Hesitant, Averse
Remote, Distant, Far, Isolated
Rigid, Stiff, Inflexible, Firm
Robust, Strong, Sturdy, Vigorous
Slender, Thin, Slim, Lean
Splendid, Magnificent, Grand, Superb
Stern, Strict, Severe, Harsh
Tedious, Boring, Dull, Monotonous
Trivial, Unimportant, Insignificant, Petty
Vacant, Empty, Unoccupied, Void
Vague, Unclear, Ambiguous, Obscure
Vanish, Disappear, Fade
Vigilant, Watchful, Alert, Cautious, Wary
Wicked, Evil, Sinful, Vicious
Zeal, Enthusiasm, Eagerness, Passion
Zenith, Peak, Summit, Pinnacle, Apex
Amiable, Friendly, Cordial, Affable
Augment, Increase, Enlarge, Amplify
Barren, Infertile, Unproductive, Sterile
Chaos, Disorder, Confusion, Turmoil
Comprehend, Understand, Grasp
Defer, Postpone, Delay, Adjourn
Dubious, Doubtful, Uncertain, Questionable
Futile, Useless, Vain, Fruitless
Frugal, Thrifty, Economical, Sparing
Inevitable, Unavoidable, Certain, Inescapable
Insolent, Rude, Impudent, Disrespectful
Lament, Mourn, Grieve, Wail
Negligent, Careless, Heedless, Remiss
Obsolete, Outdated, Old-fashioned, Archaic
Ponder, Think, Consider, Contemplate, Reflect
Prohibit, Forbid, Ban, Bar
Remedy, Cure, Treatment, Solution
Reprimand, Rebuke, Scold, Reproach
Feasible, Possible, Practicable, Viable
`).map(function (r) { return r[0].split(',').map(function (s) { return s.trim(); }); });
  // একটি শব্দ একাধিক গুচ্ছে থাকলে সেগুলোকে একত্র ধরা (যেমন Archaic)
  var groupOf = {};
  SYN.forEach(function (g, i) { g.forEach(function (w) { (groupOf[w] = groupOf[w] || []).push(i); }); });
  function related(a, b) { return (groupOf[a] || []).some(function (x) { return (groupOf[b] || []).indexOf(x) !== -1; }); }
  var allW = []; SYN.forEach(function (g) { g.forEach(function (w) { if (allW.indexOf(w) === -1) allW.push(w); }); });
  SYN.forEach(function (g) {
    g.forEach(function (w, i) {
      var ans = g[(i + 1) % g.length];
      var pool = allW.filter(function (x) { return !related(x, w) && !related(x, ans); });
      T.q('Choose the synonym of “' + w + '”.', ans, T.shuffle(pool).slice(0, 3), 'Synonyms', w + ' = ' + g.filter(function (x) { return x !== w; }).join(', '));
    });
  });

  /* ---------- Antonyms: বাঁ পাশের গুচ্ছের বিপরীত ডান পাশের গুচ্ছ ---------- */
  var ANT = T.table(`
Ancient, Old, Antique|Modern, New, Recent
Abundant, Plentiful, Ample|Scarce, Scanty, Meagre
Accept, Admit|Reject, Refuse
Artificial, Synthetic|Natural, Genuine
Expand, Enlarge|Contract, Shrink
Generous, Liberal|Mean, Stingy, Miserly
Humble, Modest|Proud, Arrogant, Haughty
Optimist|Pessimist
Permanent, Lasting|Temporary, Transient
Rigid, Stiff|Flexible, Pliable
Victory, Triumph|Defeat, Failure
Guilty|Innocent
Import|Export
Increase, Augment|Decrease, Diminish
Major|Minor
Brave, Courageous, Bold|Cowardly, Timid
Rich, Wealthy, Affluent|Poor, Needy, Indigent
Friend, Ally|Enemy, Foe
Praise, Applaud|Blame, Criticise
Visible|Invisible
Wisdom|Folly
Superior|Inferior
Maximum|Minimum
Optional|Compulsory
Encourage|Discourage
Advance, Progress|Retreat, Regress
Attack|Defend
Attract|Repel
Begin, Commence|End, Finish, Conclude
Bitter|Sweet
Cheap|Expensive, Costly
Clever, Intelligent|Stupid, Dull, Foolish
Diligent, Industrious|Lazy, Idle, Indolent
Dwarf|Giant
Gain, Profit|Loss
Hope|Despair
Joy, Delight|Sorrow, Grief
Kind|Cruel
Knowledge|Ignorance
Lend|Borrow
Liberty, Freedom|Slavery, Bondage
Love|Hatred
Natural|Artificial
Obedient|Disobedient
Pride|Humility
Punctual|Late
Rare|Common
Rough|Smooth
Strong, Robust|Weak, Feeble
Sharp|Blunt
Shallow|Deep
Tidy, Neat|Untidy, Messy
Transparent|Opaque
Vacant, Empty|Occupied, Full
Barren, Sterile|Fertile, Fruitful
Hostile|Friendly
Gradual|Sudden
Ascend|Descend
Include|Exclude
Interior|Exterior
Majority|Minority
Peace|War
Credit|Debit
Ancestor|Descendant
`);
  var ANTW = [];
  ANT.forEach(function (r) { r.forEach(function (c) { c.split(',').forEach(function (w) { w = w.trim(); if (ANTW.indexOf(w) === -1) ANTW.push(w); }); }); });
  ANT.forEach(function (r) {
    var A = r[0].split(',').map(function (s) { return s.trim(); }), B = r[1].split(',').map(function (s) { return s.trim(); });
    [[A, B], [B, A]].forEach(function (pair) {
      pair[0].forEach(function (w, i) {
        var ans = pair[1][i % pair[1].length];
        var pool = ANTW.filter(function (x) { return A.indexOf(x) === -1 && B.indexOf(x) === -1 && !related(x, ans) && !related(x, w); });
        T.q('Choose the antonym of “' + w + '”.', ans, T.shuffle(pool).slice(0, 3), 'Antonyms', w + ' ↔ ' + pair[1].join(', '));
      });
    });
  });

  /* ---------- Idioms & Phrases ---------- */
  var ID = T.table(`
A piece of cake|Very easy
Apple of discord|Cause of quarrel
Apple of one's eye|Very dear
At a loss|Confused
At daggers drawn|Bitterly hostile
Bad blood|Enmity
Break the ice|To start a conversation
By fits and starts|Irregularly
Burn the midnight oil|To work or study late at night
Crocodile tears|False sorrow
Cry for the moon|To wish for the impossible
Bolt from the blue|A sudden shock
In black and white|In writing
Null and void|Invalid
Once in a blue moon|Very rarely
Red-letter day|A memorable day
White elephant|A costly but useless possession
At a stone's throw|Very near
By hook or by crook|By any means
Hard and fast|Strict
Out of the question|Impossible
Achilles' heel|Weak point
Call a spade a spade|To speak plainly
Bear the brunt|To face the main force
A bed of roses|A comfortable situation
A bird's eye view|A general view from above
A dark horse|An unexpected winner
A man of letters|A literary person
A wild goose chase|A useless search
All and sundry|Everyone
At sixes and sevens|In disorder
Beat about the bush|To avoid the main point
Bring to light|To reveal
Bury the hatchet|To make peace
By leaps and bounds|Very rapidly
Cats and dogs|Heavily
Cut a sorry figure|To make a poor impression
Every now and then|Occasionally
Face the music|To face criticism
Few and far between|Rare
French leave|Absence without permission
Get rid of|To be free from
Give up|To abandon
Hand in glove|Very intimate
Hush money|A bribe to keep silent
In a nutshell|Briefly
In cold blood|Deliberately and cruelly
Ins and outs|Full details
Kith and kin|Relatives
Lion's share|The largest portion
Make up one's mind|To decide
Nip in the bud|To destroy at the beginning
Off and on|Now and then
Over head and ears|Completely
Pros and cons|Advantages and disadvantages
Put off|To postpone
Look into|To investigate
Turn down|To reject
Carry on|To continue
Call off|To cancel
Bring up|To rear
Set out|To start a journey
Come across|To meet by chance
Break out|To start suddenly
Look down upon|To despise
Make out|To understand
Run short of|To have too little
Sine die|Indefinitely
Spick and span|Neat and clean
Through thick and thin|Under all conditions
To and fro|Back and forth
Up to the mark|Satisfactory
Wear and tear|Damage from use
Yeoman's service|Excellent service
A blessing in disguise|Good that comes from bad
Gift of the gab|Talent for speaking
Head over heels|Completely
In the long run|Ultimately
Lock, stock and barrel|Entirely
Man of straw|A person of no substance
On the eve of|Just before
Play second fiddle|To take a minor role
Rank and file|Ordinary members
Sow wild oats|To lead a careless youth
Take to heart|To feel deeply
Throw cold water|To discourage
Well and good|Acceptable
`);
  T.fwd(ID, 0, 1, function (r) { return 'The idiom “' + r[0] + '” means —'; }, 'Idioms & Phrases');
  T.rev(ID, 0, 1, function (r) { return 'Which idiom/phrase means “' + r[1] + '”?'; }, 'Idioms & Phrases');

  /* ---------- One-word substitution ---------- */
  var OW = T.table(`
One who knows everything|Omniscient
One who is present everywhere|Omnipresent
One who is all-powerful|Omnipotent
One who eats everything|Omnivorous
One who eats only plants|Herbivorous
One who eats flesh|Carnivorous
One who does not believe in God|Atheist
One who believes in God|Theist
A speech made without preparation|Extempore
One who cannot be corrected|Incorrigible
That which cannot be read|Illegible
That which cannot be seen|Invisible
That which cannot be avoided|Inevitable
That which cannot be conquered|Invincible
That which cannot be erased|Indelible
That which cannot be cured|Incurable
Life history written by oneself|Autobiography
Life history written by another|Biography
Killing of oneself|Suicide
Killing of a king|Regicide
Killing of a brother|Fratricide
Killing of one's father|Patricide
A place where orphans live|Orphanage
A place where birds are kept|Aviary
A place where bees are kept|Apiary
A place where fish are kept|Aquarium
A place where dead bodies are kept|Mortuary
A place where wild animals are kept for show|Zoo
A place where coins are made|Mint
One who loves his country|Patriot
One who loves mankind|Philanthropist
One who hates mankind|Misanthrope
One who hates women|Misogynist
One who collects stamps|Philatelist
One who studies birds|Ornithologist
One who walks in sleep|Somnambulist
A list of books|Catalogue
A collection of poems|Anthology
A list of words with meanings at the end of a book|Glossary
Government by the people|Democracy
Government by one person with absolute power|Autocracy
Government by a few|Oligarchy
Government by officials|Bureaucracy
Rule by the wealthy|Plutocracy
A person who leaves his own country to settle in another|Emigrant
A person who comes into a country to settle|Immigrant
One who travels on foot|Pedestrian
One who is new to a profession|Novice
One who lives on the money of others|Parasite
One who looks at the bright side|Optimist
One who looks at the dark side|Pessimist
A medicine that kills germs|Antiseptic
A doctor who treats children|Paediatrician
A doctor who treats eye diseases|Ophthalmologist
A doctor who treats skin diseases|Dermatologist
A doctor who treats heart diseases|Cardiologist
Fear of water|Hydrophobia
Fear of heights|Acrophobia
Fear of closed spaces|Claustrophobia
Fear of foreigners|Xenophobia
A period of ten years|Decade
A period of a hundred years|Century
A period of a thousand years|Millennium
Happening every year|Annual
Happening every two years|Biennial
A word opposite in meaning|Antonym
A word similar in meaning|Synonym
A sound that imitates its source|Onomatopoeia
Handwriting that cannot be read|Illegible handwriting
Words written on a tomb|Epitaph
A person who speaks many languages|Polyglot
A person unable to pay debts|Insolvent
That which is fit to be eaten|Edible
That which is fit to be drunk|Potable
Medicine that induces sleep|Narcotic
`);
  T.fwd(OW, 0, 1, function (r) { return 'One word for “' + r[0] + '” —'; }, 'One-word Substitution');
  T.rev(OW, 0, 1, function (r) { return '“' + r[1] + '” means —'; }, 'One-word Substitution');

  /* ---------- Appropriate preposition ---------- */
  var PREPS = ['in', 'on', 'at', 'of', 'with', 'to', 'for', 'from', 'by', 'into', 'about', 'against', 'upon'];
  T.table(`
He died ___ cholera.|of
He died ___ overwork.|from
I agree ___ you.|with
I agree ___ your proposal.|to
He is angry ___ me.|with
She was angry ___ his remarks.|at
The book consists ___ ten chapters.|of
He was accused ___ theft.|of
I prefer tea ___ coffee.|to
He insisted ___ going.|on
He is devoid ___ common sense.|of
We must abide ___ the law.|by
He is afraid ___ dogs.|of
He is fond ___ music.|of
She is good ___ mathematics.|at
He is guilty ___ murder.|of
I am interested ___ politics.|in
He is jealous ___ his brother.|of
Listen ___ me carefully.|to
She is married ___ a doctor.|to
Rain prevented us ___ going out.|from
Refrain ___ smoking.|from
He suffers ___ fever.|from
This cloth is superior ___ that.|to
He is senior ___ me.|to
Translate the passage ___ English.|into
Divide the cake ___ four pieces.|into
He congratulated me ___ my success.|on
This house belongs ___ my uncle.|to
He is bent ___ mischief.|on
You must comply ___ the rules.|with
I have full confidence ___ you.|in
He is entitled ___ a pension.|to
We depend ___ rain for crops.|on
English differs ___ Bengali in many ways.|from
The glass is full ___ water.|of
He looks ___ his old parents.|after
I am looking ___ my lost pen.|for
The police are looking ___ the matter.|into
He aimed ___ the bird.|at
He was born ___ 1971.|in
We met ___ Friday.|on
The train leaves ___ 5 p.m.|at
He has been ill ___ Monday.|since
He has been ill ___ three days.|for
He sat ___ the shade of a tree.|in
The cat jumped ___ the table.|on
He is blind ___ one eye.|of
She was ashamed ___ her conduct.|of
He is addicted ___ smoking.|to
Do not laugh ___ the poor.|at
He is sure ___ his success.|of
The thief was sentenced ___ death.|to
He was charged ___ murder.|with
He is famous ___ his honesty.|for
Bangladesh is famous ___ jute.|for
He is proud ___ his wealth.|of
The room is crowded ___ people.|with
I am tired ___ waiting.|of
She is tired ___ walking all day.|from
He was absent ___ the meeting.|from
He was present ___ the meeting.|at
He came ___ bus.|by
He is accustomed ___ hard work.|to
I am obliged ___ you for your help.|to
He is ignorant ___ the fact.|of
Do not quarrel ___ anybody.|with
He was ill ___ typhoid.|with
The man is deaf ___ one ear.|in
He is capable ___ doing it.|of
She is sensitive ___ criticism.|to
He apologised ___ his mistake.|for
Wait ___ me here.|for
`).forEach(function (r) {
    var pool = PREPS.filter(function (p) { return p !== r[1] && !(r[1] === 'from' && p === 'of' && /died|tired/.test(r[0])) && !(r[1] === 'of' && p === 'from' && /died|tired/.test(r[0])) && !(/since|for/.test(r[1]) && /since|for/.test(p)) && !(/in|on/.test(r[1]) && /shade|jumped/.test(r[0]) && /upon|on|in/.test(p)); });
    T.q('Fill in the blank: ' + r[0], r[1], T.shuffle(pool).slice(0, 3), 'Prepositions');
  });

  /* ---------- Irregular verbs ---------- */
  T.table(`
go|went|gone
come|came|come
see|saw|seen
take|took|taken
give|gave|given
write|wrote|written
eat|ate|eaten
drink|drank|drunk
sing|sang|sung
swim|swam|swum
begin|began|begun
ring|rang|rung
run|ran|run
break|broke|broken
choose|chose|chosen
speak|spoke|spoken
steal|stole|stolen
wake|woke|woken
freeze|froze|frozen
drive|drove|driven
ride|rode|ridden
rise|rose|risen
fly|flew|flown
grow|grew|grown
know|knew|known
throw|threw|thrown
draw|drew|drawn
blow|blew|blown
show|showed|shown
wear|wore|worn
tear|tore|torn
bear|bore|borne
forget|forgot|forgotten
forgive|forgave|forgiven
hide|hid|hidden
bite|bit|bitten
fall|fell|fallen
shake|shook|shaken
do|did|done
bring|brought|brought
buy|bought|bought
think|thought|thought
catch|caught|caught
teach|taught|taught
seek|sought|sought
fight|fought|fought
sell|sold|sold
tell|told|told
leave|left|left
feel|felt|felt
keep|kept|kept
sleep|slept|slept
meet|met|met
lead|led|led
hold|held|held
find|found|found
win|won|won
sit|sat|sat
stand|stood|stood
understand|understood|understood
`).forEach(function (r) {
    var v = r[0].split(' ')[0];
    /* প্রচলিত বিকল্প রূপ (waked, showed, hid, bit, forgot, woke) কখনো ভুল বিকল্প হবে না */
    var okAlt = { wake: ['waked', 'woke'], show: ['showed'], hide: ['hid'], bite: ['bit'], forget: ['forgot'] }[v] || [];
    var clean = function (arr, ans) { return arr.filter(function (x, i) { return x && x !== ans && x !== v && arr.indexOf(x) === i && okAlt.indexOf(x) === -1; }); };
    var w2 = clean([v + 'ed', r[2], v + 'en', r[1] + 'ed', v + 'd', v.replace(/e$/, '') + 'ed', r[2] + 'ed', v + 't', v + 'ing'], r[1]);
    T.q('Past form (V2) of “' + v + '” —', r[1], T.shuffle(w2.slice(0, 5)).slice(0, 3), 'Verb Forms', v + ' – ' + r[1] + ' – ' + r[2]);
    var w3 = clean([r[1], v + 'ed', v + 'en', r[1] + 'en', v + 'ing', r[1] + 'ed', v.replace(/e$/, '') + 'ed', v + 't'], r[2]);
    T.q('Past participle (V3) of “' + v + '” —', r[2], T.shuffle(w3.slice(0, 5)).slice(0, 3), 'Verb Forms', v + ' – ' + r[1] + ' – ' + r[2]);
  });

  /* ---------- Number: plural ---------- */
  T.table(`
child|children
ox|oxen
man|men
woman|women
mouse|mice
louse|lice
goose|geese
tooth|teeth
foot|feet
sheep|sheep
deer|deer
analysis|analyses
crisis|crises
thesis|theses
basis|bases
phenomenon|phenomena
criterion|criteria
datum|data
medium|media
radius|radii
cactus|cacti
fungus|fungi
alumnus|alumni
index|indices
appendix|appendices
knife|knives
wife|wives
leaf|leaves
potato|potatoes
hero|heroes
son-in-law|sons-in-law
passer-by|passers-by
commander-in-chief|commanders-in-chief
mother-in-law|mothers-in-law
man-of-war|men-of-war
`).forEach(function (r) {
    /* ইংরেজিতে স্বীকৃত বিকল্প বহুবচন (cactuses, indexes, mediums ইত্যাদি) ভুল বিকল্প হবে না */
    var okAlt = { cactus: ['cactuses'], fungus: ['funguses'], index: ['indexes'], appendix: ['appendixes'], radius: ['radiuses'], medium: ['mediums'], datum: ['datums'], criterion: ['criterions'], phenomenon: ['phenomenons'], mouse: ['mouses'] }[r[0]] || [];
    var cand = [r[0] + 's', r[0] + 'es', r[1] + 's', r[0].replace(/-/g, '') + 's', r[0] + 'en', r[1] + 'es'];
    var w = cand.filter(function (x, i) { return x !== r[1] && cand.indexOf(x) === i && okAlt.indexOf(x) === -1; });
    T.q('The plural form of “' + r[0] + '” is —', r[1], T.shuffle(w).slice(0, 3), 'Number & Gender', r[0] + ' → ' + r[1]);
  });

  /* ---------- Gender ---------- */
  var GEN = T.table(`
lion|lioness
tiger|tigress
horse|mare
bull|cow
cock|hen
drake|duck
gander|goose
nephew|niece
wizard|witch
monk|nun
bachelor|spinster
emperor|empress
hero|heroine
host|hostess
actor|actress
prince|princess
duke|duchess
lord|lady
husband|wife
widower|widow
bridegroom|bride
landlord|landlady
peacock|peahen
stag|hind
sir|madam
`);
  T.fwd(GEN, 0, 1, function (r) { return 'The feminine gender of “' + r[0] + '” is —'; }, 'Number & Gender');

  /* ---------- Word families ---------- */
  var FAM = T.table(`
beauty|beautiful|beautify|beautifully
danger|dangerous|endanger|dangerously
courage|courageous|encourage|courageously
success|successful|succeed|successfully
glory|glorious|glorify|gloriously
strength|strong|strengthen|strongly
length|long|lengthen|-
width|wide|widen|widely
height|high|heighten|highly
depth|deep|deepen|deeply
decision|decisive|decide|decisively
creation|creative|create|creatively
action|active|activate|actively
information|informative|inform|-
education|educational|educate|educationally
nation|national|nationalise|nationally
peace|peaceful|pacify|peacefully
wisdom|wise|-|wisely
honesty|honest|-|honestly
poverty|poor|impoverish|poorly
truth|true|-|truly
simplicity|simple|simplify|simply
purity|pure|purify|purely
clarity|clear|clarify|clearly
ability|able|enable|ably
justice|just|justify|justly
freedom|free|free|freely
anxiety|anxious|-|anxiously
generosity|generous|-|generously
curiosity|curious|-|curiously
humility|humble|humble|humbly
prosperity|prosperous|prosper|prosperously
pleasure|pleasant|please|pleasantly
admiration|admirable|admire|admirably
`);
  FAM.forEach(function (r) {
    var forms = r.filter(function (x) { return x && x !== '-'; });
    var labels = [['Noun', 0], ['Adjective', 1], ['Verb', 2], ['Adverb', 3]];
    labels.forEach(function (lb) {
      var ans = r[lb[1]];
      if (!ans || ans === '-') return;
      var given = r[lb[1] === 1 ? 0 : 1];
      if (given === ans) return;
      var wrong = forms.filter(function (x) { return x !== ans && x !== given; });
      wrong.push(given + 'ness', given + 'ly', given + 'ity', given + 'ful');
      T.q('The ' + lb[0].toLowerCase() + ' form of “' + given + '” is —', ans, wrong.filter(function (x) { return forms.indexOf(x) !== -1 || !/(ness|ity|ful|ly)$/.test(x) || true; }), 'Word Formation');
    });
  });

  /* ---------- Correct spelling ---------- */
  var SP = ('Accommodation Committee Embarrass Occurrence Separate Necessary Lieutenant Millennium Questionnaire Receive Privilege Entrepreneur Conscience Government Mischievous ' +
    'Pronunciation Definitely Beginning Recommend Guarantee Bureaucracy Colleague Maintenance Achievement Psychology Parliament Rhythm Restaurant Exaggerate Harass ' +
    'Independent Occasion Possession Professional Referred Successful Tomorrow Until Weird Wednesday February Acquaintance Conscientious Correspondence Discipline ' +
    'Environment Grammar Immediately Knowledge Leisure Miniature Noticeable Opportunity Perseverance Preferred Recommendation Rehearsal Secretary Sincerely ' +
    'Surprise Temperature Thorough Unnecessary Vacuum Withhold Address Apparent Calendar Cemetery Commitment Conscious Deceive Dilemma Efficient Excellent Foreign ' +
    'Gauge Hierarchy Humorous Hygiene Intelligence Interrupt Liaison Medieval Neighbour Occurred Particularly Personnel Possess Precede Proceed ' +
    'Publicly Questionnaire Relevant Religious Resistance Schedule Siege Supersede Threshold Twelfth Vehicle Villain').split(/\s+/);
  SP.forEach(function (w) {
    var vowel = /[aeiou]/, plain = [], dbl = [];
    // স্বর, প্রত্যয় ও অক্ষরবিন্যাসজনিত প্রচলিত ভুল
    [['ie', 'ei'], ['ei', 'ie'], ['ance', 'ence'], ['ence', 'ance'], ['able', 'ible'], ['ible', 'able'], ['ant', 'ent'], ['ent', 'ant'], ['ar', 'er'], ['er', 'ar'], ['ou', 'o'], ['ea', 'ee'], ['ce', 'se'], ['se', 'ce'], ['tion', 'sion'], ['ary', 'ery'], ['ery', 'ary'], ['ph', 'f'], ['our', 'or'], ['y', 'i'], ['i', 'e'], ['e', 'a'], ['a', 'e']].forEach(function (rule) {
      var k = w.indexOf(rule[0], 1);
      if (k !== -1) plain.push(w.slice(0, k) + rule[1] + w.slice(k + rule[0].length));
    });
    for (var i = 1; i < w.length - 1; i++) {
      if (w[i] === w[i + 1]) plain.push(w.slice(0, i) + w.slice(i + 1)); // দ্বিত্ব বাদ পড়া — সবচেয়ে প্রচলিত ভুল
      else if (/[clmnprst]/.test(w[i]) && vowel.test(w[i - 1]) && vowel.test(w[i + 1] || '')) dbl.push(w.slice(0, i + 1) + w[i] + w.slice(i + 1));
    }
    var ok = function (x, i, a) { return x !== w && a.indexOf(x) === i && SP.indexOf(x) === -1; };
    plain = T.shuffle(plain.filter(ok)); dbl = T.shuffle(dbl.filter(ok));
    var c = plain.slice(0, 2).concat(dbl.slice(0, 1));
    if (c.length < 3) c = c.concat(plain.slice(2), dbl.slice(1)).slice(0, 3);
    if (c.length >= 3) T.q('Which one is correctly spelt?', w, c, 'Correct Spelling', 'Correct spelling: ' + w);
  });

  /* ---------- Right form of verb & Tense ---------- */
  T.table(`
The sun ___ in the east. (rise)|rises|rose|is rising|risen
He ___ to school every day. (go)|goes|go|went|going
I ___ him since 2015. (know)|have known|know|knew|am knowing
The patient had died before the doctor ___. (come)|came|had come|comes|has come
If I ___ a bird, I would fly. (be)|were|was|am|had been
It is high time we ___ the work. (start)|started|start|have started|will start
I look forward to ___ from you. (hear)|hearing|hear|heard|be heard
Walk fast lest you ___ the train. (miss)|should miss|miss|will miss|missed
He has been ___ for two hours. (read)|reading|read|reads|to read
If he had come, I ___ him. (meet)|would have met|would meet|will meet|had met
It is five years since he ___. (die)|died|dies|has died|had died
I wish I ___ a king. (be)|were|am|was|have been
He talks as if he ___ everything. (know)|knew|knows|has known|know
Would you mind ___ the door? (open)|opening|open|to open|opened
We saw him ___ the road. (cross)|crossing|crossed|to crossing|crosses
Let him ___ the work. (do)|do|does|to do|doing
He made me ___ the letter. (write)|write|to write|writing|written
Every man and woman ___ present. (be)|was|were|are|have been
Neither he nor I ___ responsible. (be)|am|is|are|were
Each of the boys ___ a book. (have)|has|have|having|are having
The number of students ___ fifty. (be)|is|are|were|have been
A number of students ___ absent. (be)|are|is|was|has been
Bread and butter ___ my favourite food. (be)|is|are|were|have been
Mathematics ___ my favourite subject. (be)|is|are|were|have
Many a man ___ died in the war. (have)|has|have|had been|are
The police ___ arrested the thief. (have)|have|has|is|was
He is one of those who ___ hard. (work)|work|works|worked|working
Ten miles ___ a long distance. (be)|is|are|were|have been
The rich ___ not always happy. (be)|are|is|was|has
I am used to ___ early. (get up)|getting up|get up|got up|gets up
`).forEach(function (r) { T.q('Fill in the blank with the right form: ' + r[0], r[1], r.slice(2), 'Right Form of Verbs'); });

  /* ---------- Articles ---------- */
  var ART = ['a', 'an', 'the', 'No article'];
  T.table(`
He is ___ honest man.|an
She is ___ university student.|a
___ Padma is a big river.|the
He is ___ M.A.|an
I saw ___ one-eyed man.|a
He is ___ European.|a
This is ___ hour of joy.|an
___ sun rises in the east.|the
He is ___ best boy in the class.|the
They play ___ football in the evening.|No article
He suffers from ___ fever.|No article
I read ___ Daily Star every day.|the
He is ___ SSC candidate.|an
Give me ___ umbrella.|an
He goes to ___ school to study.|No article
She speaks ___ English fluently.|No article
___ Himalayas are in Asia.|the
___ cow is a useful animal.|the
He is ___ honourable person.|an
It was ___ unique experience.|a
`).forEach(function (r) { T.q('Fill in the blank with the correct article: ' + r[0], r[1], ART.filter(function (x) { return x !== r[1]; }), 'Articles'); });
});
