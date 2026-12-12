/* English: অতিরিক্ত প্রশ্নব্যাংক — Voice, Narration, Question Tag, Degree, Adverb, Agreement, Conditionals, Conjunction, Clause, Correction, Group Verbs, Analogy, Linkers, Literature */
QB.add('english', function (T) {
  /* q|ans|w1|w2|w3[|ব্যাখ্যা] — সারিতে তিনটি ভুল বিকল্প */
  function hand(text, topic, pre) {
    T.table(text).forEach(function (r) { T.q((pre || '') + r[0], r[1], r.slice(2, 5), topic, r[5] || ''); });
  }
  function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function uniq(a) { return a.filter(function (x, i) { return x && a.indexOf(x) === i; }); }

  /* ================= Voice (active → passive), কাল ধরে গণনা করা ================= */
  var SUBJ = [['Rahim', 'Rahim', 1], ['He', 'him', 1], ['She', 'her', 1], ['They', 'them', 0], ['We', 'us', 0], ['I', 'me', 2], ['The teacher', 'the teacher', 1], ['My mother', 'my mother', 1]];
  var VB = T.table(`
write|writes|wrote|written|writing|a letter|s
sing|sings|sang|sung|singing|a song|s
eat|eats|ate|eaten|eating|rice|s
read|reads|read|read|reading|the newspaper|s
buy|buys|bought|bought|buying|a new car|s
clean|cleans|cleaned|cleaned|cleaning|the room|s
make|makes|made|made|making|a kite|s
grow|grows|grew|grown|growing|vegetables|p
help|helps|helped|helped|helping|the poor|p
teach|teaches|taught|taught|teaching|English|s
open|opens|opened|opened|opening|the door|s
draw|draws|drew|drawn|drawing|a picture|s
build|builds|built|built|building|a house|s
plant|plants|planted|planted|planting|trees|p
take|takes|took|taken|taking|photos|p
wash|washes|washed|washed|washing|the clothes|p
play|plays|played|played|playing|football|s
solve|solves|solved|solved|solving|the problem|s
repair|repairs|repaired|repaired|repairing|the bicycle|s
send|sends|sent|sent|sending|an e-mail|s
`);
  var TENSES = [
    { n: 'present simple', r: 'is/are + V3', a: function (s, v) { return s[2] === 1 ? v[1] : v[0]; }, p: function (pl, v) { return (pl ? 'are ' : 'is ') + v[3]; } },
    { n: 'present continuous', r: 'is/are + being + V3', a: function (s, v) { return (s[2] === 1 ? 'is ' : s[2] === 2 ? 'am ' : 'are ') + v[4]; }, p: function (pl, v) { return (pl ? 'are' : 'is') + ' being ' + v[3]; } },
    { n: 'present perfect', r: 'has/have + been + V3', a: function (s, v) { return (s[2] === 1 ? 'has ' : 'have ') + v[3]; }, p: function (pl, v) { return (pl ? 'have' : 'has') + ' been ' + v[3]; } },
    { n: 'past simple', r: 'was/were + V3', a: function (s, v) { return v[2]; }, p: function (pl, v) { return (pl ? 'were ' : 'was ') + v[3]; } },
    { n: 'past continuous', r: 'was/were + being + V3', a: function (s, v) { return (s[2] === 0 ? 'were ' : 'was ') + v[4]; }, p: function (pl, v) { return (pl ? 'were' : 'was') + ' being ' + v[3]; } },
    { n: 'past perfect', r: 'had + been + V3', a: function (s, v) { return 'had ' + v[3]; }, p: function (pl, v) { return 'had been ' + v[3]; } },
    { n: 'future simple', r: 'will + be + V3', a: function (s, v) { return 'will ' + v[0]; }, p: function (pl, v) { return 'will be ' + v[3]; } },
    { n: 'modal (can)', r: 'can + be + V3', a: function (s, v) { return 'can ' + v[0]; }, p: function (pl, v) { return 'can be ' + v[3]; } }
  ];
  VB.forEach(function (v, vi) {
    var O = cap(v[5]), pl = v[6] === 'p';
    TENSES.forEach(function (t, ti) {
      var s = SUBJ[(vi * 3 + ti) % SUBJ.length];
      var act = s[0] + ' ' + t.a(s, v) + ' ' + v[5] + '.';
      var pass = function (tt, by) { return O + ' ' + tt.p(pl, v) + ' by ' + by + '.'; };
      var ans = pass(t, s[1]);
      var others = T.shuffle(TENSES.filter(function (x) { return x !== t; })).map(function (x) { return pass(x, s[1]); });
      var wrong = s[0] !== cap(s[1]) && s[0].toLowerCase() !== s[1] ? [pass(t, s[0] === 'I' ? 'I' : s[0].toLowerCase())].concat(others.slice(0, 2)) : others.slice(0, 3);
      T.q('Choose the correct passive form: “' + act + '”', ans, wrong, 'Voice Change', t.n + ' → passive: ' + t.r + '; subject-টি by-এর পরে objective case-এ (' + s[1] + ')।');
    });
  });

  /* ================= Narration ================= */
  hand(`
He said, “I am busy.”|He said that he was busy.|He said that I was busy.|He said that he is busy.|He said that he had been busy.|reporting verb past — am → was; I → he
She said to me, “I will help you.”|She told me that she would help me.|She told me that I will help you.|She said me that she would help me.|She told me that she will help you.|said to → told; will → would; you → me
He said, “I have finished my work.”|He said that he had finished his work.|He said that he has finished his work.|He said that I had finished my work.|He said that he finished my work.|present perfect → past perfect
The teacher said, “The earth moves round the sun.”|The teacher said that the earth moves round the sun.|The teacher said that the earth had moved round the sun.|The teacher told that the earth moves round the sun.|The teacher said that the earth will move round the sun.|চিরসত্যের tense বদলায় না
He said to me, “Where do you live?”|He asked me where I lived.|He asked me where did I live.|He asked me where do you live.|He told me where I lived.|প্রশ্ন indirect হলে স্বাভাবিক বাক্যের ক্রম
She said to him, “Are you ill?”|She asked him if he was ill.|She asked him if was he ill.|She told him that he was ill.|She asked him if you were ill.|Yes/No প্রশ্ন — if/whether
The teacher said to the boys, “Sit down.”|The teacher ordered the boys to sit down.|The teacher ordered the boys that sit down.|The teacher said the boys to sit down.|The teacher ordered the boys sit down.|imperative — ordered + to + V1
He said to me, “Please help me.”|He requested me to help him.|He requested me to help me.|He ordered me to help him.|He requested me that help him.|please থাকলে requested
He said to me, “Don’t go there.”|He told me not to go there.|He told me don’t go there.|He told me not to go here.|He told me that not to go there.|negative imperative — not to + V1
She said, “What a beautiful flower it is!”|She exclaimed that it was a very beautiful flower.|She exclaimed that what a beautiful flower it was.|She said that what a beautiful flower it is.|She exclaimed that it is a very beautiful flower.|exclamatory — exclaimed that + very
He said to me, “May you be happy.”|He wished that I might be happy.|He wished that you might be happy.|He prayed that may I be happy.|He wished that I may be happy.|optative — may → might
He said, “I saw a tiger yesterday.”|He said that he had seen a tiger the previous day.|He said that he saw a tiger yesterday.|He said that he had seen a tiger yesterday.|He said that I had seen a tiger the previous day.|yesterday → the previous day
She said, “I am going to the market now.”|She said that she was going to the market then.|She said that she is going to the market now.|She said that she was going to the market now.|She said that I was going to the market then.|now → then
He said, “I will come tomorrow.”|He said that he would come the next day.|He said that he will come tomorrow.|He said that he would come tomorrow.|He said that he will come the next day.|tomorrow → the next day
Rahim said to me, “Can you lend me your pen?”|Rahim asked me if I could lend him my pen.|Rahim asked me if I can lend him my pen.|Rahim asked me could I lend him my pen.|Rahim told me if I could lend him my pen.|can → could
He said, “This is my book.”|He said that that was his book.|He said that this is his book.|He said that this was my book.|He said that that is his book.|this → that
She said to me, “Let’s go out.”|She proposed to me that we should go out.|She proposed to me that let us go out.|She told me let’s go out.|She proposed to me that we will go out.|Let’s → proposed that we should
He said, “Alas! I am undone.”|He exclaimed with sorrow that he was undone.|He exclaimed with joy that he was undone.|He said alas that he was undone.|He exclaimed with sorrow that I was undone.|Alas → with sorrow
He said to me, “Why are you late?”|He asked me why I was late.|He asked me why was I late.|He asked me why are you late.|He told me why I was late.|wh-প্রশ্ন: wh + subject + verb
The boy said, “I have been reading since morning.”|The boy said that he had been reading since morning.|The boy said that he has been reading since morning.|The boy said that he was reading since morning.|The boy said that I had been reading since morning.|present perfect continuous → past perfect continuous
She said, “I can swim.”|She said that she could swim.|She said that she can swim.|She said that I could swim.|She told that she could swim.|can → could
He said to them, “Work hard.”|He advised them to work hard.|He advised them work hard.|He advised them that work hard.|He said them to work hard.|উপদেশ — advised + to
They said, “We are ready.”|They said that they were ready.|They said that we were ready.|They said that they are ready.|They told that they were ready.|we → they
Mother said to me, “Did you eat?”|Mother asked me if I had eaten.|Mother asked me did I eat.|Mother asked me if you had eaten.|Mother told me if I had eaten.|past simple → past perfect
He said to me, “You are right.”|He told me that I was right.|He told me that you were right.|He said me that I was right.|He told me that I am right.|said to → told
`, 'Narration', 'Choose the correct indirect speech: ');
  hand(`
In indirect speech, “now” usually changes to —|then|there|later|soon
In indirect speech, “tomorrow” changes to —|the next day|the previous day|that day|yesterday
In indirect speech, “yesterday” changes to —|the previous day|the next day|that day|tomorrow
In indirect speech, “here” changes to —|there|then|where|hence
In indirect speech, “ago” changes to —|before|after|since|then
In indirect speech, “this” changes to —|that|those|these|it
In indirect speech, “these” changes to —|those|that|this|they
When the reporting verb is in the past tense, “will” changes to —|would|shall|could|might
When the reporting verb is in the present tense, the tense of the reported speech —|does not change|changes to past|changes to past perfect|changes to future
For an imperative sentence, “said to” changes to —|ordered, requested or advised|asked if|exclaimed|wished
For an interrogative sentence, “said to” changes to —|asked|told|ordered|exclaimed
In indirect speech, a Yes/No question is joined with —|if or whether|that|what|and
In indirect speech, an exclamatory sentence uses the reporting verb —|exclaimed|asked|ordered|requested
`, 'Narration');

  /* ================= Question Tag ================= */
  var NEG = { is: 'isn’t', are: 'aren’t', was: 'wasn’t', were: 'weren’t', do: 'don’t', does: 'doesn’t', did: 'didn’t', has: 'hasn’t', have: 'haven’t', had: 'hadn’t', will: 'won’t', would: 'wouldn’t', should: 'shouldn’t', can: 'can’t', could: 'couldn’t', must: 'mustn’t', need: 'needn’t' };
  var POS = {}; Object.keys(NEG).forEach(function (k) { if (!POS[NEG[k]]) POS[NEG[k]] = k; });
  var SG = ['is', 'was', 'does', 'did', 'has', 'will', 'can', 'would'], PL = ['are', 'were', 'do', 'did', 'have', 'will', 'can', 'would'], ME = ['do', 'did', 'have', 'will', 'can', 'would', 'was'];
  T.table(`
He is a doctor,|isn’t he
She is not at home,|is she
They are playing football,|aren’t they
You were late yesterday,|weren’t you
It was a nice day,|wasn’t it
Rahim plays cricket,|doesn’t he
The girls sing well,|don’t they
You went to Dhaka,|didn’t you
She did not come,|did she
He has finished the work,|hasn’t he
They have not seen the film,|have they
You had left before I came,|hadn’t you
He will come tomorrow,|won’t he
She won’t help us,|will she
You can drive a car,|can’t you
He cannot swim,|can he
She could solve the problem,|couldn’t she
You should obey your parents,|shouldn’t you
He must work hard,|mustn’t he
We would like some tea,|wouldn’t we
The children are asleep,|aren’t they
Your father works in a bank,|doesn’t he
Karim and Rahim went home,|didn’t they
My mother cooked the food,|didn’t she
The train has left,|hasn’t it
The sun rises in the east,|doesn’t it
Dogs bark at night,|don’t they
The shop was closed,|wasn’t it
The students have gone home,|haven’t they
The meeting will start soon,|won’t it
You haven’t had lunch,|have you
She doesn’t like tea,|does she
They didn’t win the match,|did they
He isn’t a liar,|is he
We aren’t late,|are we
It wasn’t your fault,|was it
You won’t forget me,|will you
I can’t sing,|can I
I have finished,|haven’t I
I was right,|wasn’t I
I did it,|didn’t I
Rina can speak French,|can’t she
The headmaster was angry,|wasn’t he
Mr Khan teaches English,|doesn’t he
Salma has gone to school,|hasn’t she
The boys were playing,|weren’t they
The car is new,|isn’t it
The rain has stopped,|hasn’t it
He would help us,|wouldn’t he
She must leave now,|mustn’t she
They could come,|couldn’t they
Fahim should study more,|shouldn’t he
You didn’t call me,|did you
Rahim was not present,|was he
It is raining,|isn’t it
They will not agree,|will they
She has never been to Sylhet,|has she
You hardly ever smile,|do you
The water is too hot,|isn’t it
We need more time,|don’t we
He needn’t go,|need he
He never tells a lie,|does he
She seldom comes here,|does she
He hardly works,|does he
They scarcely know us,|do they
Few people came,|did they
A few people came,|didn’t they
Little was done,|was it
I am a student,|aren’t I|am I|amn’t I|don’t I|I am-এর tag aren’t I
I am not late,|am I|aren’t I|do I|was I|I am not-এর tag am I
Let’s go for a walk,|shall we|will we|don’t we|won’t we|Let’s (প্রস্তাব) → shall we
Let him go,|will you|shall we|does he|doesn’t he|Let him/us (অনুমতি) → will you
Open the door,|will you|shall we|do you|did you|imperative → will you
Don’t make a noise,|will you|won’t you|shall we|do you|negative imperative → will you
Never tell a lie,|will you|won’t you|do you|shall we|negative imperative → will you
Everybody likes him,|don’t they|do they|didn’t they|isn’t it|everybody → they; বাক্য positive
Nobody came to the party,|did they|didn’t they|do they|wasn’t it|nobody negative → positive tag, pronoun they
Somebody has taken my pen,|haven’t they|hasn’t it|have they|didn’t they|somebody → they
No one helped me,|did they|didn’t they|do they|was it|no one negative → positive tag, pronoun they
Everything is ready,|isn’t it|aren’t they|is it|doesn’t it|everything → it
Nothing was wrong,|was it|wasn’t it|were they|did it|nothing negative → positive tag, pronoun it
This is your bag,|isn’t it|isn’t this|is it|aren’t they|this → it
That was a good idea,|wasn’t it|wasn’t that|was it|isn’t it|that → it
These are your books,|aren’t they|aren’t these|are they|isn’t it|these → they
Those were happy days,|weren’t they|weren’t those|were they|aren’t they|those → they
There is a book on the table,|isn’t there|isn’t it|is there|doesn’t it|there থেকে যায়
There are many people,|aren’t there|aren’t they|are there|isn’t there|there থেকে যায়
There was no water,|was there|wasn’t there|was it|did it|no water — negative, তাই positive tag
I think he is right,|isn’t he|don’t I|isn’t it|is he|I think-এর পরের clause থেকে tag
I don’t think she is coming,|is she|isn’t she|do I|don’t I|I don’t think — পরের clause negative ধরা হয়, তাই positive tag
He used to live here,|didn’t he|doesn’t he|wasn’t he|hadn’t he|used to → didn’t
You had better go now,|hadn’t you|didn’t you|wouldn’t you|haven’t you|had better → hadn’t
I would rather stay here,|wouldn’t I|didn’t I|hadn’t I|won’t I|would rather → wouldn’t
He ought to go,|shouldn’t he|doesn’t he|didn’t he|isn’t he|ought to → shouldn’t
What a beautiful day,|isn’t it|is it|doesn’t it|aren’t they|exclamatory → isn’t it
One should love one’s country,|shouldn’t one|should one|doesn’t one|isn’t it|one → one
Neither of them came,|did they|didn’t they|do they|was it|neither negative → positive tag, pronoun they
`).forEach(function (r) {
    var parts = r[1].split(' '), aux = parts[0], pron = parts.slice(1).join(' '), wrong;
    var why = r[5];
    if (r.length >= 5) wrong = r.slice(2, 5);
    else {
      var neg = /’t$/.test(aux), base = neg ? POS[aux] : aux;
      var flip = (neg ? base : NEG[base]) + ' ' + pron;
      var list = pron === 'I' ? ME : /^(he|she|it|there|one)$/.test(pron) ? SG : PL;
      var other = T.shuffle(list.filter(function (x) { return x !== base; })).slice(0, 2).map(function (x) { return (neg ? NEG[x] : x) + ' ' + pron; });
      wrong = [flip].concat(other);
    }
    T.q('Choose the correct question tag: ' + r[0] + ' ___?', r[1], wrong, 'Question Tag', why ? why + '।' : 'বাক্য ' + (/’t /.test(r[1] + ' ') ? 'positive, তাই tag negative' : 'negative (বা negative অর্থের শব্দ আছে), তাই tag positive') + '; auxiliary একই থাকে।');
  });

  /* ================= Degree of Comparison ================= */
  /* ধরন: S এক অক্ষর, E শেষে e, D ব্যঞ্জন দ্বিত্ব, Y শেষে y, L দীর্ঘ শব্দ (more/most), I অনিয়মিত */
  T.table(`
S|tall|taller|tallest
S|short|shorter|shortest
S|long|longer|longest
S|small|smaller|smallest
S|great|greater|greatest
S|high|higher|highest
S|young|younger|youngest
S|strong|stronger|strongest
S|weak|weaker|weakest
S|rich|richer|richest
S|poor|poorer|poorest
S|cold|colder|coldest
S|kind|kinder|kindest
S|cheap|cheaper|cheapest
S|clean|cleaner|cleanest
S|dark|darker|darkest
S|deep|deeper|deepest
S|fast|faster|fastest
S|hard|harder|hardest
S|bright|brighter|brightest
S|sweet|sweeter|sweetest
S|quick|quicker|quickest
S|fresh|fresher|freshest
S|loud|louder|loudest
S|soft|softer|softest
S|warm|warmer|warmest
E|wise|wiser|wisest
E|large|larger|largest
E|brave|braver|bravest
E|fine|finer|finest
E|nice|nicer|nicest
E|safe|safer|safest
E|wide|wider|widest
E|pure|purer|purest
E|simple|simpler|simplest
E|gentle|gentler|gentlest
E|noble|nobler|noblest
D|big|bigger|biggest
D|hot|hotter|hottest
D|thin|thinner|thinnest
D|fat|fatter|fattest
D|sad|sadder|saddest
D|wet|wetter|wettest
D|fit|fitter|fittest
D|red|redder|reddest
D|flat|flatter|flattest
Y|happy|happier|happiest
Y|easy|easier|easiest
Y|busy|busier|busiest
Y|early|earlier|earliest
Y|heavy|heavier|heaviest
Y|lazy|lazier|laziest
Y|pretty|prettier|prettiest
Y|dirty|dirtier|dirtiest
Y|funny|funnier|funniest
Y|angry|angrier|angriest
Y|noisy|noisier|noisiest
Y|lucky|luckier|luckiest
Y|healthy|healthier|healthiest
Y|wealthy|wealthier|wealthiest
Y|dry|drier|driest
L|beautiful|more beautiful|most beautiful
L|important|more important|most important
L|difficult|more difficult|most difficult
L|intelligent|more intelligent|most intelligent
L|expensive|more expensive|most expensive
L|comfortable|more comfortable|most comfortable
L|dangerous|more dangerous|most dangerous
L|famous|more famous|most famous
L|careful|more careful|most careful
L|useful|more useful|most useful
L|popular|more popular|most popular
I|good|better|best
I|bad|worse|worst
I|many|more|most
I|far|farther|farthest
`).forEach(function (r) {
    var k = r[0], p = r[1], c = r[2], s = r[3];
    var nc, ns, wc, ws;
    if (k === 'S') { nc = 'more ' + p; ns = 'most ' + p; }
    else if (k === 'D') { nc = p + 'er'; ns = p + 'est'; }
    else if (k === 'E') { nc = p + 'er'; ns = p + 'est'; }
    else if (k === 'Y') { nc = p + 'er'; ns = p + 'est'; }
    else if (k === 'L') { nc = p + 'er'; ns = p + 'est'; }
    else { nc = p + 'er'; ns = p + 'est'; }
    if (k === 'L') { wc = [s, nc, 'more ' + nc]; ws = [c, ns, nc]; }
    else { wc = [s, 'more ' + c, nc]; ws = [c, 'most ' + s, ns]; }
    var rule = { S: 'এক অক্ষরের শব্দ: + er, + est', E: 'শেষে e: + r, + st', D: 'স্বর + এক ব্যঞ্জন: শেষ ব্যঞ্জন দ্বিত্ব', Y: 'ব্যঞ্জন + y: y → i', L: 'দীর্ঘ শব্দ: more, most', I: 'অনিয়মিত' }[k];
    T.q('The comparative form of “' + p + '” is —', c, uniq(wc.filter(function (x) { return x !== c; })), 'Degree of Comparison', p + ' – ' + c + ' – ' + s + ' (' + rule + ')');
    T.q('The superlative form of “' + p + '” is —', s, uniq(ws.filter(function (x) { return x !== s; })), 'Degree of Comparison', p + ' – ' + c + ' – ' + s + ' (' + rule + ')');
  });
  hand(`
Of the two pens, this one is ___.|better|best|good|more better|দুটির মধ্যে comparative
Mount Everest is higher than any other ___ in the world.|peak|peaks|peak’s|peaked|than any other + singular noun
Dhaka is one of the most populous ___ in the world.|cities|city|city’s|citys|one of the + superlative + plural noun
He is junior ___ me by two years.|to|than|from|by|junior + to
This car is superior ___ that one.|to|than|from|over|superior + to
The ___ you practise, the better you become.|more|most|much|many|the + comparative, the + comparative
Iron is ___ useful than gold.|more|most|much|very|than থাকলে comparative
He is the ___ boy in the class.|best|better|good|more good|শ্রেণির মধ্যে superlative
He is ___ than his brother.|older|elder|eldest|oldest|than-এর আগে elder বসে না
Have you heard the ___ news?|latest|last|latter|later|সর্বশেষ = latest
Of mango and banana, I like the ___ more. (meaning banana)|latter|later|last|latest|দুটির দ্বিতীয়টি = latter
Rahim is as clever ___ Karim.|as|than|so|to|as … as
Which adjective cannot be compared?|unique|happy|large|clever|absolute adjective
Bangladesh is ___ smaller than India.|much|very|more|most|comparative-এর আগে much
Gold is ___ precious than silver.|more|most|very|much|than থাকলে comparative
Which of the following is a double comparative (incorrect)?|more better|better|more useful|much better|দুবার comparative চিহ্ন ভুল
This is the ___ book I have ever read.|most interesting|more interesting|interestinger|very interesting|ever-এর সঙ্গে superlative
No other river in Bangladesh is as long ___ the Padma.|as|than|so|that|Positive degree: as … as
He prefers walking ___ cycling.|to|than|over|from|prefer + to
`, 'Degree of Comparison');

  /* ================= Adverb ================= */
  T.table(`
true|truly
due|duly
whole|wholly
happy|happily
easy|easily
busy|busily
gentle|gently
simple|simply
terrible|terribly
possible|possibly
basic|basically
tragic|tragically
public|publicly
quick|quickly
careful|carefully
beautiful|beautifully
final|finally
real|really
full|fully
angry|angrily
heavy|heavily
lucky|luckily
noisy|noisily
comfortable|comfortably
automatic|automatically
dramatic|dramatically
extreme|extremely
sincere|sincerely
complete|completely
safe|safely
wise|wisely
polite|politely
free|freely
`).forEach(function (r) {
    var a = r[0], adv = r[1];
    var cand = uniq([a + 'ly', a + 'ally', a.replace(/e$/, '') + 'ly', a.replace(/y$/, '') + 'ly', a + 'lly', a.replace(/le$/, '') + 'ly', a + 'aly', a.replace(/l$/, '') + 'ly', a.replace(/e$/, '') + 'ely']).filter(function (x) { return x !== adv && x !== a; });
    T.q('The adverb form of “' + a + '” is —', adv, T.shuffle(cand).slice(0, 3), 'Adverb', a + ' → ' + adv);
  });
  hand(`
He works ___ to support his family.|hard|hardly|hardness|harden|hard = কঠোরভাবে
I could ___ hear his voice.|hardly|hard|harder|hardness|hardly = প্রায় না
He has not been well ___.|lately|late|later|latest|lately = সম্প্রতি
It is ___ midnight.|nearly|near|nearer|nearest|nearly = প্রায়
He is a ___ respected teacher.|highly|high|higher|highest|highly = অত্যন্ত
The milk tastes ___.|sour|sourly|sourness|sourest|taste-এর পরে adjective
She looks ___ today.|happy|happily|happiness|happiest|look-এর পরে adjective
The tea is ___ hot to drink.|too|very|much|so|too + adjective + to
She sings very ___.|well|good|nice|best|verb-কে বিশেষিত করতে well
This shirt is ___ better than that one.|far|very|too|so|comparative-এর আগে far/much
Never ___ such a beautiful place.|have I seen|I have seen|I saw|seen I have|negative adverb শুরুতে — inversion
Rarely ___ he late for office.|is|does|are|do|Rarely শুরুতে — be verb আগে
He came ___ to get a good seat.|early enough|enough early|early too|very early to|enough adjective/adverb-এর পরে
Which word is an adverb of frequency?|seldom|here|slowly|yesterday|How often?
Which word is an adverb of place?|everywhere|often|carefully|tomorrow|Where?
Which word is an adverb of degree?|almost|always|there|quickly|How much?
`, 'Adverb');

  /* ================= Subject-Verb Agreement ================= */
  hand(`
The quality of the mangoes ___ not good.|was|were|are|have|মূল subject quality — singular
Neither of the two boys ___ guilty.|is|are|were|have been|neither of + plural noun + singular verb
Either you or I ___ wrong.|am|are|is|were|কাছের subject I
The committee ___ submitted its report.|has|have|are|were|একক হিসেবে কাজ — singular
Physics ___ an interesting subject.|is|are|were|have been|বিষয়ের নাম — singular
The cattle ___ grazing in the field.|are|is|was|has been|cattle সবসময় plural
Twenty kilometres ___ not a long distance.|is|are|were|have been|দূরত্ব একক হিসেবে — singular
Every boy and every girl ___ given a prize.|was|were|are|have been|every … and every — singular
The leader, together with his followers, ___ arrested.|was|were|are|have been|together with — প্রথম subject
Slow and steady ___ the race.|wins|win|are winning|have won|একই ভাব — singular
Each of the students ___ a laptop.|has|have|are|were|each of — singular
The furniture in this room ___ new.|is|are|were|have been|furniture uncountable
A large number of people ___ present.|were|was|is|has been|a number of — plural
The number of accidents ___ increasing.|is|are|were|have been|the number of — singular
The young ___ the future of the nation.|are|is|was|has been|the + adjective = plural
Measles ___ a contagious disease.|is|are|were|have been|রোগের নাম — singular
My spectacles ___ broken.|are|is|was|has been|spectacles plural
Ten years ___ a long time.|is|are|were|have been|সময়ের পরিমাণ — singular
He is one of the boys who ___ always punctual.|are|is|was|has been|who-এর antecedent boys — plural
Not only the players but also the coach ___ happy.|was|were|are|have been|দ্বিতীয় subject coach
Neither the minister nor his secretaries ___ present.|were|was|is|has been|কাছের subject secretaries
The jury ___ divided in their opinions.|were|was|is|has|সদস্যরা আলাদা মতে — plural
Gulliver’s Travels ___ written by Swift.|was|were|are|have been|বইয়ের নাম — singular
The United States ___ a powerful country.|is|are|were|have been|দেশের নাম — singular
The scissors ___ on the table.|are|is|was|has been|scissors plural
Politics ___ a difficult career.|is|are|were|have been|বিষয় হিসেবে — singular
Two-thirds of the work ___ done.|has been|have been|are|were|ভগ্নাংশ + uncountable — singular
Two-thirds of the students ___ present.|were|was|is|has been|ভগ্নাংশ + plural noun — plural
Many a student ___ failed in the test.|has|have|are|were|many a + singular
More than one student ___ absent today.|is|are|were|have been|more than one + singular noun
Rice and curry ___ a common dish in Bangladesh.|is|are|were|have been|একটি খাবার — singular
Time and tide ___ for none.|wait|waits|is waiting|has waited|দুটি আলাদা subject — plural
Either the teacher or the students ___ responsible.|are|is|was|has been|কাছের subject students
There ___ many reasons for his failure.|are|is|was|has been|reasons plural
There ___ a pen and two pencils on the table.|is|are|were|have been|কাছের subject a pen
Nobody ___ the answer.|knows|know|are knowing|have known|nobody singular
Everyone ___ to be happy.|wants|want|are wanting|have wanted|everyone singular
Mathematics as well as physics ___ difficult for him.|is|are|were|have been|as well as — প্রথম subject
The secretary and treasurer ___ absent.|is|are|were|have been|একজন ব্যক্তি (একটি article)
The secretary and the treasurer ___ absent.|are|is|was|has been|দুজন ব্যক্তি (দুটি article)
`, 'Subject-Verb Agreement', 'Choose the correct verb: ');

  /* ================= Conditionals, Wish ও Causative ================= */
  hand(`
If you study hard, you ___ pass.|will|would|would have|had|First conditional
If I ___ you, I would accept the offer.|were|am|had been|will be|Second conditional — were
If he ___ earlier, he would have caught the train.|had started|started|starts|would start|Third conditional
If water is heated to 100°C, it ___.|boils|boiled|would boil|had boiled|Zero conditional
If I had wings, I ___ fly.|could|can|will|could have|Second conditional
If she had asked me, I ___ her.|would have helped|would help|will help|helped|Third conditional
Unless you leave now, you ___ late.|will be|will not be|would have been|are|unless = if not
___ he come, tell him to wait.|Should|Would|Shall|Had|If he should come-এর inversion
___ I known the truth, I would have told you.|Had|Have|If|Would|If I had known-এর inversion
___ I a bird, I would fly to you.|Were|Was|Am|Had|If I were-এর inversion
I would rather you ___ now.|left|leave|will leave|had leave|would rather + subject + past
If only I ___ more time!|had|have|will have|having|If only + past
I wish I ___ a car.|had|have|will have|am having|বর্তমানের ইচ্ছা — past
I wish you ___ here yesterday.|had been|were|was|are|অতীতের ইচ্ছা — past perfect
I wish he ___ stop making noise.|would|will|shall|can|বিরক্তি — wish + would
She wishes she ___ taller.|were|is|will be|has been|wish + were
If it ___ tomorrow, the match will be cancelled.|rains|will rain|rained|would rain|if-clause-এ present
If I ___ the lottery, I would build a school.|won|win|will win|had won|Second conditional
You will fail if you ___ attention.|do not pay|will not pay|did not pay|had not paid|First conditional
If ice is heated, it ___ into water.|turns|turned|would turn|had turned|Zero conditional
Take an umbrella in case it ___.|rains|will rain|rained|would rain|in case + present
He spends money as if he ___ a millionaire.|were|is|has been|will be|as if + were
It is time you ___ to bed.|went|go|will go|have gone|It is time + past
If he were rich, he ___ a car.|would buy|will buy|would have bought|buys|Second conditional
If they had invited me, I ___ the party.|would have attended|would attend|will attend|attended|Third conditional
I would have helped him if he ___ me.|had asked|asked|has asked|would ask|Third conditional
What would you do if you ___ a snake?|saw|see|had seen|will see|Second conditional
`, 'Conditionals & Wish', 'Fill in the blank: ');
  hand(`
I had the tailor ___ my shirt.|make|to make|made|making|have + person + V1
I had my shirt ___ by the tailor.|made|make|to make|making|have + thing + V3
She got her brother ___ the computer.|to fix|fix|fixed|fixing|get + person + to V1
She got the computer ___.|fixed|fix|to fix|fixing|get + thing + V3
The teacher made the students ___ the poem.|recite|to recite|reciting|recited|make + person + V1
The students were made ___ the poem.|to recite|recite|reciting|recited|passive-এ to
My father let me ___ the car.|drive|to drive|driving|driven|let + person + V1
He helped me ___ the box.|carry|carrying|carried|carries|help + person + (to) V1
We must get the roof ___ before the rainy season.|repaired|repair|to repair|repairing|get + thing + V3
Don’t let the children ___ in the sun.|play|to play|playing|played|let + V1
I will have him ___ the letter tomorrow.|post|to post|posted|posting|have + person + V1
They had their house ___ last month.|painted|paint|to paint|painting|have + thing + V3
`, 'Causative Verbs', 'Fill in the blank: ');

  /* ================= Right Form of Verbs (আগের ব্যাংকের বাইরে নতুন বাক্য) ================= */
  hand(`
He ___ to bed after he had finished his homework. (go)|went|had gone|goes|has gone|after + past perfect, মূল অংশে past
Look! The boys ___ football. (play)|are playing|play|played|have played|Look! — present continuous
I have just ___ my work. (finish)|finished|finish|finishing|to finish|have + V3
He ___ in Dhaka since 2010. (live)|has been living|is living|lives|lived|since + সময় — present perfect (continuous)
While I ___, the light went out. (read)|was reading|read|am reading|had read|while — past continuous
If it ___, we shall not go out. (rain)|rains|will rain|rained|would rain|if-clause-এ present
By the time we reached the station, the train ___. (leave)|had left|left|has left|leaves|আগের অতীত কাজ — past perfect
He ___ two years ago. (die)|died|has died|had died|dies|ago — past simple
I ___ him for a long time. (not see)|have not seen|did not see|do not see|had not seen|for a long time (এখন পর্যন্ত) — present perfect
Would you mind ___ the window? (shut)|shutting|to shut|shut|being shut|mind + ing
He avoided ___ me. (meet)|meeting|to meet|meet|met|avoid + ing
She decided ___ law. (study)|to study|studying|study|studied|decide + to V1
He went to Dhaka with a view to ___ a job. (get)|getting|get|got|gets|with a view to + ing
They object to ___ in public places. (smoke)|smoking|smoke|smoked|smokes|object to + ing
I heard her ___ a song. (sing)|sing|to sing|sang|sung|hear + object + V1
The thief was caught while he ___. (steal)|was stealing|stole|steals|had stealing|while — past continuous
He talked as though he ___ the owner. (be)|were|is|has been|will be|as though + were
Long ___ our motherland! (live)|live|lives|lived|living|optative
May you ___ happy! (be)|be|are|being|been|May + subject + V1
It is two years since I ___ him last. (see)|saw|have seen|had seen|see|since + past simple
He is used to ___ tea. (drink)|drinking|drink|drank|drunk|be used to + ing
He used to ___ tea every morning. (drink)|drink|drinking|drank|drunk|used to + V1
The boy ___ by the teacher yesterday. (punish)|was punished|punished|is punished|has punished|passive, past
English ___ all over the world. (speak)|is spoken|speaks|spoke|is speaking|passive, present
The bridge ___ now. (build)|is being built|is built|builds|was built|passive, present continuous
The letter ___ already. (write)|has been written|was written|is writing|wrote|already — present perfect passive
I ___ the work by tomorrow evening. (finish)|shall have finished|finished|have finished|had finished|by + ভবিষ্যৎ — future perfect
He gave up ___ last year. (smoke)|smoking|to smoke|smoke|smoked|give up + ing
He suggested that the meeting ___. (postpone)|be postponed|is postponed|was postponed|postponed|suggest that + subject + be + V3
It is no use ___ over spilt milk. (cry)|crying|to cry|cry|cried|it is no use + ing
I would rather ___ than beg. (die)|die|to die|dying|died|would rather + V1
He had better ___ a doctor. (consult)|consult|to consult|consulting|consulted|had better + V1
No sooner had the thief ___ the police than he ran away. (see)|seen|saw|see|seeing|no sooner had + V3
Water ___ at 100 degrees Celsius. (boil)|boils|boiled|is boiling|has boiled|বৈজ্ঞানিক সত্য — present simple
Every morning he ___ a walk. (take)|takes|took|is taking|has taken|অভ্যাস — present simple
I wish I ___ the answer. (know)|knew|know|have known|will know|wish + past
If he had run faster, he ___ the race. (win)|would have won|would win|will win|won|Third conditional
He ___ a letter now. (write)|is writing|writes|wrote|has written|now — present continuous
She ___ to Chattogram last week. (go)|went|has gone|goes|had gone|last week — past simple
They ___ since morning. (play)|have been playing|are playing|play|played|since morning — present perfect continuous
Let us ___ home. (go)|go|to go|going|went|let + V1
He could not help ___. (laugh)|laughing|laugh|to laugh|laughed|cannot help + ing
`, 'Right Form of Verbs', 'Fill in the blank with the right form: ');

  /* ================= Conjunction ================= */
  hand(`
No sooner had the bell rung ___ the students ran out.|than|when|then|before|no sooner — than
Scarcely had he reached home ___ it began to rain.|when|than|then|that|scarcely — when
Study hard lest you ___ fail.|should|would|will|may not|lest + should
He is not only honest ___ hardworking.|but also|and also|but|as well|not only — but also
Either you ___ your brother must go.|or|nor|and|but|either — or
Neither Karim ___ Rahim came.|nor|or|and|but|neither — nor
Although he tried hard, ___ he failed.|yet|but|so|and|though/although — yet
Wait ___ the rain stops.|until|unless|lest|whether|সময়সীমা — until
You will not pass ___ you work hard.|unless|until|lest|whether|unless = if not
I do not know ___ he will come or not.|whether|that|if not|unless|whether — or
He was so tired ___ he fell asleep at once.|that|as|than|so|so — that
She is such a good girl ___ everybody loves her.|that|as|than|so|such — that
Make hay ___ the sun shines.|while|until|unless|lest|while = যতক্ষণ
He ran fast ___ he might catch the bus.|so that|lest|unless|until|উদ্দেশ্য — so that
I would rather starve ___ beg.|than|to|from|but|would rather — than
Hardly had we started ___ the car broke down.|when|than|then|so|hardly — when
He is as tall ___ his brother.|as|than|so|that|as — as
He is not so clever ___ his sister.|as|than|so|that|not so — as
___ he is rich, he is not proud.|Though|Because|Unless|Lest|বৈপরীত্য — though
Do it now, ___ you will regret it.|or|and|but|yet|or = নইলে
Divide the money between Rahim ___ Karim.|and|or|with|to|between — and
He was absent ___ he was ill.|because|though|unless|lest|কারণ — because
Walk carefully ___ you should slip.|lest|unless|until|so that|lest = যাতে না
The question is ___ he will agree.|whether|lest|unless|until|noun clause — whether
Both the teacher ___ the students were present.|and|or|nor|with|both — and
`, 'Conjunction', 'Fill in the blank: ');

  /* ================= Clause, Phrase ও Relative ================= */
  hand(`
“What he said is true.” — “What he said” is a —|Noun clause|Adjective clause|Adverbial clause|Phrase|বাক্যের subject
“I know the man who lives here.” — “who lives here” is a/an —|Adjective clause|Noun clause|Adverbial clause|Phrase|man-কে বিশেষিত করে
“I know where he lives.” — “where he lives” is a —|Noun clause|Adjective clause|Adverbial clause of place|Phrase|know-এর object
“This is the house where I was born.” — “where I was born” is a/an —|Adjective clause|Noun clause|Adverbial clause of place|Phrase|house-কে বিশেষিত করে
“Go where you like.” — “where you like” is an —|Adverbial clause of place|Noun clause|Adjective clause|Phrase|go-কে বিশেষিত করে — কোথায়?
“He was late because he missed the bus.” — the adverbial clause shows —|reason|purpose|result|condition|because — কারণ
“He spoke so loudly that everyone heard him.” — the adverbial clause shows —|result|reason|purpose|concession|so … that — ফল
“Unless you hurry, you will miss the train.” — the adverbial clause shows —|condition|concession|time|reason|unless — শর্ত
“She is taller than her sister is.” — the adverbial clause shows —|comparison|manner|result|reason|than — তুলনা
“Do as I tell you.” — the adverbial clause shows —|manner|comparison|reason|time|as — রীতি
“The news that he has passed made us happy.” — “that he has passed” is a —|Noun clause|Adjective clause|Adverbial clause|Phrase|news-এর ব্যাখ্যা (apposition)
“He has a house of his own.” — “of his own” is an —|Adjective phrase|Adverb phrase|Noun phrase|Clause|house-কে বিশেষিত করে
“He did the work with great care.” — “with great care” is an —|Adverb phrase|Adjective phrase|Noun phrase|Clause|= carefully
“Playing cricket is his hobby.” — “Playing cricket” is a —|Noun phrase|Adjective phrase|Adverb phrase|Clause|বাক্যের subject, finite verb নেই
Which of the following is a clause?|because he was ill|in the morning|a man of honour|to win the race|subject + finite verb আছে
Which word introduces an adjective clause?|whose|unless|although|lest|relative pronoun
All ___ glitters is not gold.|that|which|what|who|all-এর পরে that
He is the same man ___ I saw yesterday.|that|which|what|whose|the same-এর পরে that
This is the boy ___ father is a doctor.|whose|who|whom|which|মালিকানা — whose
The pen ___ I bought yesterday is lost.|which|who|whom|whose|বস্তু — which
The girl ___ won the prize is my sister.|who|whom|which|whose|ব্যক্তি, subject — who
I met a man ___ name I have forgotten.|whose|who|whom|which|মালিকানা — whose
The man ___ you met is my uncle.|whom|who|whose|which|ব্যক্তি, object — whom
`, 'Clause & Phrase');

  /* ================= Pronoun ================= */
  hand(`
This matter is between him and ___.|me|I|myself|mine|preposition-এর পরে objective
Let you and ___ do the work.|me|I|myself|mine|let-এর পরে objective
He is taller than ___ am.|I|me|myself|mine|am-এর subject
It is ___ who am to blame.|I|me|myself|mine|am-এর সঙ্গে I
The two brothers love ___.|each other|one another|themselves|ourselves|দুজনের মধ্যে each other
The students of the class help ___.|one another|each other|itself|ourselves|বহুজনের মধ্যে one another
He ___ did the work.|himself|hisself|themselves|his own|Emphatic pronoun
She hurt ___ while cooking.|herself|her|hers|she|Reflexive pronoun
The book is ___.|mine|my|me|myself|possessive pronoun (noun ছাড়া)
Who is there? — It is ___.|I|me|myself|mine|formal: be-এর পরে subjective
He and ___ are friends.|I|me|myself|mine|subject অংশে I
They invited my wife and ___.|me|I|myself|mine|object অংশে me
Which is a reciprocal pronoun?|one another|themselves|whoever|somebody|পারস্পরিক
Which is a distributive pronoun?|either|these|whom|myself|each, either, neither
Which is a demonstrative pronoun?|those|whose|anybody|ourselves|this, that, these, those
Which is an indefinite pronoun?|somebody|which|herself|that|অনির্দিষ্ট ব্যক্তি
“Who” in “Who broke the glass?” is a/an —|Interrogative pronoun|Relative pronoun|Personal pronoun|Indefinite pronoun|প্রশ্নবাচক
`, 'Pronoun');

  /* ================= Sentence Correction ================= */
  hand(`
Choose the correct sentence.|I have been living here for five years.|I am living here for five years.|I have been living here since five years.|I live here since five years.|for + সময়ের পরিমাণ, present perfect continuous
Choose the correct sentence.|He has been ill since Monday.|He is ill since Monday.|He has been ill from Monday.|He was ill since Monday.|since + নির্দিষ্ট সময়
Choose the correct sentence.|One of my friends is a lawyer.|One of my friend is a lawyer.|One of my friends are a lawyer.|One of my friend are a lawyer.|one of + plural noun + singular verb
Choose the correct sentence.|He is senior to me.|He is senior than me.|He is more senior than me.|He is senior from me.|senior + to
Choose the correct sentence.|I prefer coffee to tea.|I prefer coffee than tea.|I prefer coffee over than tea.|I am prefer coffee to tea.|prefer + to
Choose the correct sentence.|The furniture is new.|The furnitures are new.|The furniture are new.|The furnitures is new.|furniture uncountable
Choose the correct sentence.|She is married to a doctor.|She is married with a doctor.|She is married by a doctor.|She married to a doctor.|married to
Choose the correct sentence.|I am looking forward to meeting you.|I am looking forward to meet you.|I look forward to meet you.|I am looking forward for meeting you.|look forward to + ing
Choose the correct sentence.|Each of the girls has a book.|Each of the girls have a book.|Each of the girl has a book.|Each of the girls having a book.|each of + plural + singular verb
Choose the correct sentence.|He is the taller of the two brothers.|He is the tallest of the two brothers.|He is taller of the two brothers.|He is the most tall of the two brothers.|দুজনের মধ্যে the + comparative
Choose the correct sentence.|He returned home after two hours.|He returned back home after two hours.|He returned back to home after two hours.|He returned to home after two hours.|return-এর সঙ্গে back বাড়তি
Choose the correct sentence.|I have no information about it.|I have no informations about it.|I have not any informations about it.|I have no information’s about it.|information uncountable
Choose the correct sentence.|The scenery of Sylhet is beautiful.|The sceneries of Sylhet are beautiful.|The scenery of Sylhet are beautiful.|The sceneries of Sylhet is beautiful.|scenery uncountable
Choose the correct sentence.|He enjoys playing football.|He enjoys to play football.|He enjoy playing football.|He enjoys play football.|enjoy + ing
Choose the correct sentence.|It is high time we left.|It is high time we leave.|It is high time we have left.|It is high time we will leave.|It is high time + past
Choose the correct sentence.|Walk fast lest you should be late.|Walk fast lest you should not be late.|Walk fast lest you will be late.|Walk fast lest you are not late.|lest + should
Choose the correct sentence.|Though he is poor, he is honest.|Though he is poor, but he is honest.|Though he is poor, so he is honest.|Though he poor, he is honest.|though-এর সঙ্গে but নয়
Choose the correct sentence.|I saw him cross the road.|I saw him to cross the road.|I saw him crossed the road.|I saw him to crossing the road.|see + object + V1
Choose the correct sentence.|He made me do the work.|He made me to do the work.|He made me doing the work.|He made me done the work.|make + object + V1
Choose the correct sentence.|The police have arrested the thief.|The police has arrested the thief.|The polices have arrested the thief.|The police is arrested the thief.|police plural
Choose the correct sentence.|Cattle are grazing in the field.|Cattle is grazing in the field.|Cattles are grazing in the field.|The cattles is grazing in the field.|cattle plural, s হয় না
Choose the correct sentence.|She has two sisters-in-law.|She has two sister-in-laws.|She has two sisters-in-laws.|She has two sister-in-law.|মূল শব্দ plural
Choose the correct sentence.|Mathematics is my favourite subject.|Mathematics are my favourite subject.|Mathematic is my favourite subject.|The mathematics are my favourite subject.|mathematics singular
Choose the correct sentence.|I visited Cox’s Bazar last year.|I have visited Cox’s Bazar last year.|I was visit Cox’s Bazar last year.|I have been visiting Cox’s Bazar last year.|last year — past simple
Choose the correct sentence.|He is an honest man.|He is a honest man.|He is honest a man.|He is the honest a man.|h উচ্চারিত না হলে an
Choose the correct sentence.|She is a European lady.|She is an European lady.|She is an Europe lady.|She is a Europe lady.|European-এর উচ্চারণ “ইউ” — a
Choose the correct sentence.|Rahim as well as his friends was present.|Rahim as well as his friends were present.|Rahim as well as his friend were present.|Rahim as well as his friends are present.|as well as — প্রথম subject
Choose the correct sentence.|I am used to working at night.|I am used to work at night.|I used to working at night.|I am use to working at night.|be used to + ing
Choose the correct sentence.|He has been working since morning.|He is working since morning.|He has been working from morning.|He works since morning.|since + present perfect continuous
Choose the correct sentence.|He did not come, nor did he write.|He did not come, nor he wrote.|He did not come, neither he wrote.|He did not come, nor did he wrote.|nor-এর পরে inversion
`, 'Sentence Correction');

  /* ================= Group Verbs (আগের ব্যাংকে থাকা give up, put off, call off, bring up বাদ) ================= */
  var GV = T.table(`
bring about|cause to happen
break out|start suddenly
break down|stop working
break into|enter by force
call on|visit
carry on|continue
carry out|execute
come across|meet by chance
come by|obtain
cut down|reduce
do away with|abolish
fall out|quarrel
get over|recover from
pull through|recover from
get along with|live in harmony with
give in|surrender
give away|distribute free
go through|examine carefully
hold on|wait
keep up with|stay level with
look after|take care of
look into|investigate
look down upon|despise
look up to|respect
look for|search for
make out|understand
make up for|compensate for
put out|extinguish
put up with|tolerate
run out of|have no more of
run over|knock down with a vehicle
see off|say goodbye to at departure
set off|start a journey
set up|establish
stand by|support
stand for|represent
take after|resemble a parent
take off|leave the ground
take over|take control of
turn down|reject
turn up|appear
wind up|bring to an end
pass away|die
back out|withdraw from a promise
bear with|be patient with
abide by|obey
die out|become extinct
leave out|omit
fill in|complete a form
call for|demand
come off|take place
`);
  T.fwd(GV, 0, 1, function (r) { return 'The group verb “' + r[0] + '” means —'; }, 'Group Verbs', function (r) { return r[0] + ' = ' + r[1]; });
  T.rev(GV, 0, 1, function (r) { return 'Which group verb means “' + r[1] + '”?'; }, 'Group Verbs', function (r) { return r[0] + ' = ' + r[1]; });

  /* ================= Analogy ================= */
  var REL = [
    ['প্রাণী ও তার শাবক', 'Cat|Kitten;Dog|Puppy;Cow|Calf;Horse|Foal;Sheep|Lamb;Goat|Kid;Lion|Cub;Hen|Chick;Duck|Duckling;Frog|Tadpole;Kangaroo|Joey;Deer|Fawn;Swan|Cygnet;Goose|Gosling;Pig|Piglet;Eagle|Eaglet;Owl|Owlet;Butterfly|Caterpillar;Bear|Cub'],
    ['প্রাণী ও তার ডাক', 'Dog|Bark;Lion|Roar;Horse|Neigh;Cow|Moo;Sheep|Bleat;Elephant|Trumpet;Snake|Hiss;Frog|Croak;Owl|Hoot;Duck|Quack;Pig|Grunt;Bee|Buzz;Donkey|Bray;Cock|Crow;Wolf|Howl;Crow|Caw;Mouse|Squeak;Pigeon|Coo;Monkey|Chatter;Cat|Mew'],
    ['প্রাণী/ব্যক্তি ও তার বাসস্থান', 'Bee|Hive;Lion|Den;Dog|Kennel;Horse|Stable;Bird|Nest;Spider|Web;Rabbit|Burrow;Hen|Coop;Pig|Sty;Cow|Shed;Eagle|Eyrie;Sheep|Fold;Squirrel|Drey;Monk|Monastery;Nun|Convent;Soldier|Barracks;King|Palace;Ant|Anthill'],
    ['কর্মী ও তার যন্ত্র', 'Carpenter|Saw;Tailor|Needle;Barber|Razor;Surgeon|Scalpel;Painter|Brush;Writer|Pen;Farmer|Plough;Woodcutter|Axe;Sculptor|Chisel;Doctor|Stethoscope;Astronomer|Telescope;Mason|Trowel;Fisherman|Net;Blacksmith|Anvil;Cobbler|Awl;Photographer|Camera'],
    ['কর্মী ও তার কর্মস্থল', 'Doctor|Hospital;Teacher|School;Farmer|Field;Lawyer|Court;Actor|Stage;Pilot|Cockpit;Cook|Kitchen;Sailor|Ship;Scientist|Laboratory;Clerk|Office;Mechanic|Garage;Miner|Mine;Artist|Studio;Judge|Court;Banker|Bank'],
    ['স্রষ্টা ও তার সৃষ্টি', 'Author|Book;Poet|Poem;Baker|Bread;Cobbler|Shoes;Tailor|Clothes;Bee|Honey;Silkworm|Silk;Hen|Egg;Sheep|Wool;Composer|Music;Sculptor|Statue;Painter|Painting;Potter|Pot;Carpenter|Furniture'],
    ['যন্ত্র ও যা মাপে', 'Thermometer|Temperature;Barometer|Atmospheric pressure;Hygrometer|Humidity;Odometer|Distance travelled;Speedometer|Speed of a vehicle;Seismograph|Earthquakes;Anemometer|Wind speed;Ammeter|Electric current;Voltmeter|Potential difference;Lactometer|Purity of milk;Hydrometer|Density of liquids;Altimeter|Altitude;Rain gauge|Rainfall;Sphygmomanometer|Blood pressure'],
    ['রাশি ও তার SI একক', 'Length|Metre;Mass|Kilogram;Time|Second;Electric current|Ampere;Temperature|Kelvin;Force|Newton;Energy|Joule;Power|Watt;Pressure|Pascal;Resistance|Ohm;Frequency|Hertz;Potential difference|Volt;Electric charge|Coulomb;Luminous intensity|Candela;Amount of substance|Mole'],
    ['একক ও তার দল', 'Sheep|Flock;Cattle|Herd;Bees|Swarm;Wolves|Pack;Lions|Pride;Fish|Shoal;Ships|Fleet;Grapes|Bunch;Flowers|Bouquet;Puppies|Litter;Geese|Gaggle;Singers|Choir;Thieves|Gang;Sailors|Crew;Islands|Archipelago;Mountains|Range;Stairs|Flight;Ministers|Cabinet;Judges|Bench'],
    ['অংশ ও সমগ্র', 'Finger|Hand;Toe|Foot;Petal|Flower;Page|Book;Brick|Wall;Room|House;Spoke|Wheel;Feather|Bird;Minute|Hour;Day|Week;Month|Year;Word|Sentence;Letter|Word;Key|Keyboard']
  ];
  REL.forEach(function (rel) {
    var rows = rel[1].split(';').map(function (p) { return p.split('|'); });
    var vals = rows.map(function (x) { return x[1]; }), keys = rows.map(function (x) { return x[0]; });
    var count = function (v) { return vals.filter(function (x) { return x === v; }).length; };
    rows.forEach(function (c, i) {
      var ex = T.shuffle(rows.filter(function (x, j) { return j !== i && x[1] !== c[1] && x[0] !== c[1] && x[1] !== c[0]; }))[0];
      if (!ex) return;
      var e = 'সম্পর্ক: ' + rel[0] + ' — ' + ex[0] + ' : ' + ex[1] + ', ' + c[0] + ' : ' + c[1] + '।';
      T.q(ex[0] + ' : ' + ex[1] + ' :: ' + c[0] + ' : ?', c[1], T.shuffle(uniq(vals.filter(function (v) { return v !== c[1]; }))).slice(0, 3), 'Analogy', e);
      if (count(c[1]) === 1 && count(ex[1]) === 1) {
        T.q(ex[1] + ' : ' + ex[0] + ' :: ' + c[1] + ' : ?', c[0], T.shuffle(keys.filter(function (k) { return k !== c[0]; })).slice(0, 3), 'Analogy', e);
      }
    });
  });

  /* ================= Linking Words ================= */
  var LNK = T.table(`
however|contrast
nevertheless|contrast
on the other hand|contrast
moreover|addition
furthermore|addition
in addition|addition
besides|addition
therefore|result
consequently|result
as a result|result
hence|result
for example|example
for instance|example
in conclusion|conclusion
to sum up|conclusion
in short|conclusion
firstly|sequence
finally|sequence
meanwhile|time
similarly|comparison
likewise|comparison
in other words|restatement
`);
  T.fwd(LNK, 0, 1, function (r) { return 'The linking word “' + r[0] + '” is used to show —'; }, 'Linking Words', function (r) { return r[0] + ' → ' + r[1]; });
  T.rev(LNK, 0, 1, function (r) { return 'Which linking word shows ' + r[1] + '?'; }, 'Linking Words', function (r) { return r[0] + ' → ' + r[1]; });

  /* ================= English Literature ================= */
  var LIT = T.table(`
The Canterbury Tales|Geoffrey Chaucer
Troilus and Criseyde|Geoffrey Chaucer
The Faerie Queene|Edmund Spenser
Doctor Faustus|Christopher Marlowe
Tamburlaine the Great|Christopher Marlowe
The Jew of Malta|Christopher Marlowe
Hamlet|William Shakespeare
Macbeth|William Shakespeare
Othello|William Shakespeare
King Lear|William Shakespeare
Romeo and Juliet|William Shakespeare
Julius Caesar|William Shakespeare
The Merchant of Venice|William Shakespeare
As You Like It|William Shakespeare
Twelfth Night|William Shakespeare
A Midsummer Night’s Dream|William Shakespeare
The Tempest|William Shakespeare
Antony and Cleopatra|William Shakespeare
Of Studies (essay)|Francis Bacon
Of Truth (essay)|Francis Bacon
Paradise Lost|John Milton
Paradise Regained|John Milton
Samson Agonistes|John Milton
Lycidas|John Milton
Areopagitica|John Milton
The Pilgrim’s Progress|John Bunyan
Absalom and Achitophel|John Dryden
All for Love|John Dryden
Robinson Crusoe|Daniel Defoe
Moll Flanders|Daniel Defoe
Gulliver’s Travels|Jonathan Swift
A Tale of a Tub|Jonathan Swift
A Modest Proposal|Jonathan Swift
The Rape of the Lock|Alexander Pope
An Essay on Man|Alexander Pope
The Dunciad|Alexander Pope
A Dictionary of the English Language|Samuel Johnson
Rasselas|Samuel Johnson
She Stoops to Conquer|Oliver Goldsmith
The Vicar of Wakefield|Oliver Goldsmith
The Deserted Village|Oliver Goldsmith
Tom Jones|Henry Fielding
Joseph Andrews|Henry Fielding
Pamela|Samuel Richardson
Elegy Written in a Country Churchyard|Thomas Gray
The School for Scandal|Richard Brinsley Sheridan
The Rivals|Richard Brinsley Sheridan
The Prelude|William Wordsworth
The Solitary Reaper|William Wordsworth
I Wandered Lonely as a Cloud|William Wordsworth
Tintern Abbey|William Wordsworth
The Rime of the Ancient Mariner|S. T. Coleridge
Kubla Khan|S. T. Coleridge
Biographia Literaria|S. T. Coleridge
Don Juan|Lord Byron
Childe Harold’s Pilgrimage|Lord Byron
Ode to the West Wind|P. B. Shelley
Prometheus Unbound|P. B. Shelley
To a Skylark|P. B. Shelley
Ozymandias|P. B. Shelley
Ode to a Nightingale|John Keats
Ode on a Grecian Urn|John Keats
Endymion|John Keats
To Autumn|John Keats
Hyperion|John Keats
Essays of Elia|Charles Lamb
Ivanhoe|Sir Walter Scott
Waverley|Sir Walter Scott
Pride and Prejudice|Jane Austen
Emma|Jane Austen
Sense and Sensibility|Jane Austen
Frankenstein|Mary Shelley
Oliver Twist|Charles Dickens
David Copperfield|Charles Dickens
A Tale of Two Cities|Charles Dickens
Great Expectations|Charles Dickens
Hard Times|Charles Dickens
A Christmas Carol|Charles Dickens
Vanity Fair|William Makepeace Thackeray
Jane Eyre|Charlotte Brontë
Wuthering Heights|Emily Brontë
Middlemarch|George Eliot
Silas Marner|George Eliot
The Mill on the Floss|George Eliot
Tess of the d’Urbervilles|Thomas Hardy
Far from the Madding Crowd|Thomas Hardy
The Mayor of Casterbridge|Thomas Hardy
Jude the Obscure|Thomas Hardy
In Memoriam|Alfred Tennyson
Ulysses (poem)|Alfred Tennyson
The Lotos-Eaters|Alfred Tennyson
My Last Duchess|Robert Browning
The Pied Piper of Hamelin|Robert Browning
Dover Beach|Matthew Arnold
Alice’s Adventures in Wonderland|Lewis Carroll
Treasure Island|Robert Louis Stevenson
Strange Case of Dr Jekyll and Mr Hyde|Robert Louis Stevenson
The Importance of Being Earnest|Oscar Wilde
The Picture of Dorian Gray|Oscar Wilde
Pygmalion|George Bernard Shaw
Arms and the Man|George Bernard Shaw
Man and Superman|George Bernard Shaw
Saint Joan|George Bernard Shaw
The Jungle Book|Rudyard Kipling
Kim|Rudyard Kipling
The Time Machine|H. G. Wells
The Invisible Man|H. G. Wells
Heart of Darkness|Joseph Conrad
Lord Jim|Joseph Conrad
The Second Coming|W. B. Yeats
Sailing to Byzantium|W. B. Yeats
The Lake Isle of Innisfree|W. B. Yeats
The Waste Land|T. S. Eliot
Murder in the Cathedral|T. S. Eliot
The Love Song of J. Alfred Prufrock|T. S. Eliot
Ulysses (novel)|James Joyce
A Portrait of the Artist as a Young Man|James Joyce
Dubliners|James Joyce
Mrs Dalloway|Virginia Woolf
To the Lighthouse|Virginia Woolf
Sons and Lovers|D. H. Lawrence
A Passage to India|E. M. Forster
Animal Farm|George Orwell
Nineteen Eighty-Four|George Orwell
Brave New World|Aldous Huxley
Lord of the Flies|William Golding
Waiting for Godot|Samuel Beckett
Look Back in Anger|John Osborne
The Birthday Party|Harold Pinter
The Old Man and the Sea|Ernest Hemingway
A Farewell to Arms|Ernest Hemingway
For Whom the Bell Tolls|Ernest Hemingway
The Adventures of Tom Sawyer|Mark Twain
Adventures of Huckleberry Finn|Mark Twain
Moby-Dick|Herman Melville
The Scarlet Letter|Nathaniel Hawthorne
Leaves of Grass|Walt Whitman
The Road Not Taken|Robert Frost
Stopping by Woods on a Snowy Evening|Robert Frost
Death of a Salesman|Arthur Miller
To Kill a Mockingbird|Harper Lee
Uncle Tom’s Cabin|Harriet Beecher Stowe
The Grapes of Wrath|John Steinbeck
A Streetcar Named Desire|Tennessee Williams
The Raven|Edgar Allan Poe
Gitanjali (Song Offerings)|Rabindranath Tagore
Malgudi Days|R. K. Narayan
Midnight’s Children|Salman Rushdie
The God of Small Things|Arundhati Roy
Things Fall Apart|Chinua Achebe
The Iliad|Homer
The Odyssey|Homer
The Divine Comedy|Dante Alighieri
Don Quixote|Miguel de Cervantes
War and Peace|Leo Tolstoy
Anna Karenina|Leo Tolstoy
Crime and Punishment|Fyodor Dostoevsky
Faust|Johann Wolfgang von Goethe
Les Misérables|Victor Hugo
The Three Musketeers|Alexandre Dumas
Mother|Maxim Gorky
Doctor Zhivago|Boris Pasternak
One Hundred Years of Solitude|Gabriel García Márquez
A Doll’s House|Henrik Ibsen
The Metamorphosis|Franz Kafka
The Republic|Plato
Shahnameh|Ferdowsi
Rubaiyat|Omar Khayyam
The Prince|Niccolò Machiavelli
`);
  T.fwd(LIT, 0, 1, function (r) { return '“' + r[0] + '” was written by —'; }, 'English Literature');
  T.rev(LIT, 0, 1, function (r) { return 'Which of the following was written by ' + r[1] + '?'; }, 'English Literature');
  var NICK = T.table(`
Father of English Poetry|Geoffrey Chaucer
Father of English Essay|Francis Bacon
Father of English Novel|Henry Fielding
Father of English Criticism|John Dryden
Father of English Prose|King Alfred
Father of English History|The Venerable Bede
Bard of Avon|William Shakespeare
Poet’s Poet|Edmund Spenser
Poet of Nature|William Wordsworth
Poet of Beauty|John Keats
Prince of English Essayists|Charles Lamb
Morning Star of the Reformation|John Wycliffe
`);
  T.fwd(NICK, 0, 1, function (r) { return 'Who is known as the “' + r[0] + '”?'; }, 'English Literature');
  T.rev(NICK, 0, 1, function (r) { return r[1] + ' is known as the —'; }, 'English Literature');
  var NOB = T.table(`
Rudyard Kipling|1907
Rabindranath Tagore|1913
W. B. Yeats|1923
George Bernard Shaw|1925
T. S. Eliot|1948
Winston Churchill|1953
Ernest Hemingway|1954
John Steinbeck|1962
Samuel Beckett|1969
William Golding|1983
V. S. Naipaul|2001
Harold Pinter|2005
Doris Lessing|2007
Bob Dylan|2016
Kazuo Ishiguro|2017
Louise Glück|2020
Abdulrazak Gurnah|2021
`);
  T.fwd(NOB, 0, 1, function (r) { return r[0] + ' won the Nobel Prize in Literature in —'; }, 'English Literature');
  T.rev(NOB, 0, 1, function (r) { return 'Who won the Nobel Prize in Literature in ' + r[1] + '?'; }, 'English Literature');
});
