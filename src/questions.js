// Bank soal tes diagnostik Bahasa Inggris — level SMP kelas 7 (olimpiade).
// answer = indeks opsi yang benar (0=A ... 3=D) sebelum diacak.

const TOPICS = {
  GRAMMAR: 'Grammar & Structure',
  ERROR: 'Error Recognition & Syntax',
  VOCAB: 'Vocabulary & Idiomatic Expressions',
  READING: 'Reading & Analytical Comprehension',
};

const PASSAGES = {
  komodo: {
    title: 'Text 1',
    text:
`The Komodo dragon is the largest lizard in the world. It lives only on a few islands in eastern Indonesia, such as Komodo, Rinca, and Flores. An adult Komodo can grow up to three metres long and weigh more than 70 kilograms.

Komodo dragons are meat-eaters. They usually hunt deer, wild pigs, and even buffaloes. Although they look slow, they can run quickly for a short distance. Their bite is very dangerous, so an animal that is bitten often becomes weak and dies a few days later. The Komodo then follows it by smelling the air with its long, forked tongue.

Today, Komodo dragons are protected because their number is decreasing. The Indonesian government established Komodo National Park in 1980 to keep them safe.`,
  },
  fishing: {
    title: 'Text 2',
    text:
`Last Sunday, Fajar went fishing with his uncle at the river behind their village. They left home at six in the morning and brought some bread for breakfast. For two hours, Fajar did not catch anything. He felt bored and wanted to go home.

"Be patient," said his uncle. "Fish do not come to people who give up quickly."

Fajar sat down again and kept his eyes on the water. Suddenly, his fishing rod moved strongly. He pulled it with all his strength, and a big fish came out of the water. It was the biggest fish he had ever caught. His uncle laughed and patted his shoulder.

That evening, Fajar's mother cooked the fish, and the whole family ate it together. Fajar learned an important lesson that day.`,
  },
  bottle: {
    title: 'Text 3',
    text:
`ATTENTION ALL STUDENTS

Starting from Monday, 5 January, our school will begin the "Bring Your Own Bottle" program. Students are not allowed to buy drinks in plastic bottles at the school canteen. Instead, please bring your own reusable water bottle from home. Free drinking water is available near the prayer room and the library.

Let's reduce plastic waste and keep our school clean!

— Student Council`,
  },
};

const G = TOPICS.GRAMMAR, E = TOPICS.ERROR, V = TOPICS.VOCAB, R = TOPICS.READING;
const ABCD = ['A', 'B', 'C', 'D'];

// Error recognition: tandai bagian dengan [A]..[/A]; jawaban = bagian yang SALAH.
const er = (prompt, answer, subtopic, explanation) =>
  ({ topic: E, subtopic, prompt, options: ABCD.slice(), answer, explanation, fixedOrder: true });

const RAW = [
  // ===== GRAMMAR & STRUCTURE (20) =====
  { topic: G, subtopic: 'Subject-verb agreement',
    prompt: 'The number of students who join the English club ___ increasing every year.',
    options: ['is', 'are', 'have been', 'were'], answer: 0,
    explanation: '"The number of + benda jamak" dianggap TUNGGAL, jadi pakai "is". Bandingkan: "A number of students ARE..." (jamak).' },
  { topic: G, subtopic: 'Subject-verb agreement',
    prompt: 'Neither my brother nor my parents ___ at home when the package arrived.',
    options: ['were', 'was', 'is', 'has been'], answer: 0,
    explanation: 'Pada "neither ... nor ...", kata kerja mengikuti subjek yang PALING DEKAT: "my parents" (jamak) → "were". Kejadiannya lampau ("arrived").' },
  { topic: G, subtopic: 'Subject-verb agreement',
    prompt: 'Each of the boys ___ his own bicycle.',
    options: ['has', 'have', 'are having', 'having'], answer: 0,
    explanation: '"Each of + jamak" tetap TUNGGAL → "has". Jebakannya: kata "boys" membuat seolah-olah jamak.' },
  { topic: G, subtopic: 'Tenses: present perfect',
    prompt: 'We ___ in Bengkalis since 2018.',
    options: ['have lived', 'live', 'lived', 'are living'], answer: 0,
    explanation: '"since + titik waktu" menandakan present perfect (have/has + V3): kegiatan mulai di masa lalu dan masih berlangsung sekarang.' },
  { topic: G, subtopic: 'Tenses: past continuous',
    prompt: 'When the lights went out, my mother ___ dinner.',
    options: ['was cooking', 'cooks', 'has cooked', 'is cooking'], answer: 0,
    explanation: 'Kegiatan yang SEDANG berlangsung di masa lalu ketika kejadian lain terjadi → past continuous (was/were + V-ing).' },
  { topic: G, subtopic: 'Tenses: time clause',
    prompt: 'I will call you as soon as I ___ at the airport.',
    options: ['arrive', 'will arrive', 'arrived', 'am arriving'], answer: 0,
    explanation: 'Setelah "as soon as / when / before / after" yang membicarakan masa depan, pakai simple present, BUKAN "will".' },
  { topic: G, subtopic: 'Passive voice',
    prompt: 'The new mosque in our village ___ by the people last year.',
    options: ['was built', 'built', 'is built', 'has built'], answer: 0,
    explanation: 'Masjid tidak membangun, tapi DIBANGUN → pasif (be + V3). "last year" → lampau → "was built".' },
  { topic: G, subtopic: 'Passive voice',
    prompt: 'Sorry, all the tickets ___. There are none left.',
    options: ['have been sold', 'have sold', 'are selling', 'sell'], answer: 0,
    explanation: 'Tiket DIJUAL (pasif) dan hasilnya terasa sekarang (sudah habis) → present perfect pasif: have been + V3.' },
  { topic: G, subtopic: 'Gerund & infinitive',
    prompt: 'My father has decided ___ smoking.',
    options: ['to stop', 'stopping', 'stop', 'stopped'], answer: 0,
    explanation: '"decide" selalu diikuti to + V1 → "decided to stop". (Setelah "stop" baru muncul V-ing: "stop smoking".)' },
  { topic: G, subtopic: 'Gerund & infinitive',
    prompt: 'Rina is interested in ___ a short story for the school magazine.',
    options: ['writing', 'write', 'to write', 'wrote'], answer: 0,
    explanation: 'Setelah preposisi (in, on, at, of, about ...) kata kerja harus berbentuk V-ing → "interested in writing".' },
  { topic: G, subtopic: 'Degrees of comparison',
    prompt: "This year's test was ___ than last year's.",
    options: ['more difficult', 'most difficult', 'difficulter', 'as difficult'], answer: 0,
    explanation: 'Ada "than" → bentuk perbandingan (comparative). Kata sifat panjang memakai "more", bukan akhiran -er.' },
  { topic: G, subtopic: 'Degrees of comparison',
    prompt: 'Mount Everest is higher than ___ mountain in the world.',
    options: ['any other', 'any', 'all', 'other'], answer: 0,
    explanation: 'Everest juga gunung, jadi dibandingkan dengan "any OTHER mountain" (gunung lain mana pun). "any mountain" berarti Everest lebih tinggi dari dirinya sendiri — tidak logis.' },
  { topic: G, subtopic: 'Conditional sentences',
    prompt: 'If it ___ tomorrow, we will cancel the trip to the beach.',
    options: ['rains', 'will rain', 'rained', 'raining'], answer: 0,
    explanation: 'Conditional tipe 1: If + simple present, ... will + V1. Klausa "if" tidak memakai "will".' },
  { topic: G, subtopic: 'Conditional sentences',
    prompt: 'If I ___ you, I would study harder for the olympiad.',
    options: ['were', 'am', 'will be', 'had'], answer: 0,
    explanation: 'Conditional tipe 2 (pengandaian yang tidak nyata): If + past, ... would + V1. Untuk "be", semua subjek memakai "were": "If I were you".' },
  { topic: G, subtopic: 'Relative clauses',
    prompt: 'The girl ___ bag was stolen reported it to the teacher.',
    options: ['whose', 'who', 'whom', 'which'], answer: 0,
    explanation: '"whose" menunjukkan kepemilikan: tas MILIK gadis itu. Ciri khasnya: diikuti langsung oleh kata benda ("whose bag").' },
  { topic: G, subtopic: 'Relative clauses',
    prompt: 'The boy ___ under the tree is my cousin.',
    options: ['sitting', 'sits', 'sat', 'is sitting'], answer: 0,
    explanation: 'Ini relative clause yang dipendekkan: "The boy WHO IS sitting" → "The boy sitting". Kata kerja utama kalimatnya sudah ada ("is my cousin").' },
  { topic: G, subtopic: 'Modals',
    prompt: 'You ___ cheat during the exam. It is against the rules.',
    options: ["mustn't", "don't have to", "needn't", 'may'], answer: 0,
    explanation: '"mustn\'t" = DILARANG. "don\'t have to / needn\'t" = TIDAK PERLU (boleh tapi tidak wajib) — artinya berbeda jauh.' },
  { topic: G, subtopic: 'Conjunctions & prepositions',
    prompt: '___ the heavy rain, the students still came to school.',
    options: ['Despite', 'Although', 'Because', 'Because of'], answer: 0,
    explanation: 'Setelah titik kosong ada frasa benda ("the heavy rain"), bukan kalimat → pakai preposisi. Maknanya bertentangan ("still") → "Despite". "Although" harus diikuti kalimat lengkap.' },
  { topic: G, subtopic: 'Question tags',
    prompt: 'Your sister can swim, ___?',
    options: ["can't she", 'can she', "doesn't she", "isn't she"], answer: 0,
    explanation: 'Question tag memakai kata bantu yang sama (can) dengan bentuk kebalikan: kalimat positif → tag negatif "can\'t she?".' },
  { topic: G, subtopic: 'Quantifiers',
    prompt: "There isn't ___ milk left in the fridge.",
    options: ['much', 'many', 'some', 'a few'], answer: 0,
    explanation: '"milk" tidak dapat dihitung (uncountable) → "much". "many / a few" untuk benda yang bisa dihitung; "some" umumnya untuk kalimat positif.' },

  // ===== ERROR RECOGNITION & SYNTAX (15) =====
  er('My sister [A]likes[/A] spicy food, but it always [B]makes[/B] her stomach [C]hurt[/C], so she [D]don\'t[/D] eat it often.', 3,
    'Subject-verb agreement', '"she" (tunggal) → "doesn\'t eat", bukan "don\'t". "makes her stomach hurt" sudah benar (make + objek + V1).'),
  er('Many interesting books [A]are[/A] [B]kept[/B] in the school library, [C]and[/C] students can [D]borrowed[/D] them freely.', 3,
    'Modals', 'Setelah modal (can, will, must, should ...) kata kerja selalu bentuk dasar (V1): "can borrow", bukan "can borrowed".'),
  er('Yesterday we [A]go[/A] to the market [B]to buy[/B] some vegetables [C]for[/C] [D]dinner[/D].', 0,
    'Tenses', '"Yesterday" → lampau → "went", bukan "go".'),
  er('She has [A]been[/A] studying English [B]for[/B] three years, so she speaks it [C]very good[/C] [D]now[/D].', 2,
    'Adjective vs adverb', 'Yang dijelaskan adalah kata kerja "speaks" → perlu adverb "well", bukan adjective "good". Benar: "speaks it very well".'),
  er('The children [A]were[/A] very [B]happy[/B] because the school trip was [C]really[/C] [D]excited[/D].', 3,
    'Participle adjectives (-ed/-ing)', 'Yang dijelaskan adalah "the school trip" (hal yang membuat senang) → "exciting". Bentuk -ed ("excited") untuk perasaan orangnya: "The children were excited."'),
  er('Ahmad is [A]more taller[/A] [B]than[/B] [C]his[/C] older [D]brother[/D].', 0,
    'Degrees of comparison', '"taller" sudah bentuk comparative. "more taller" = dobel perbandingan, salah.'),
  er('[A]Although[/A] he was tired, [B]but[/B] he [C]finished[/C] his [D]homework[/D].', 1,
    'Conjunctions', 'Dalam bahasa Inggris "although" dan "but" tidak dipakai bersamaan dalam satu kalimat. Hapus "but".'),
  er('I enjoy [A]reading[/A], [B]swimming[/B], and [C]to play[/C] [D]football[/D].', 2,
    'Parallel structure', 'Daftar harus sejajar bentuknya: reading, swimming, and PLAYING. "enjoy" juga harus diikuti V-ing.'),
  er('The letter [A]was[/A] [B]wrote[/B] by my grandfather [C]many years[/C] [D]ago[/D].', 1,
    'Passive voice', 'Pasif = be + V3. V3 dari "write" adalah "written", bukan "wrote" (V2).'),
  er('My father [A]enjoys[/A] [B]to read[/B] the newspaper [C]every[/C] [D]morning[/D].', 1,
    'Gerund & infinitive', '"enjoy" selalu diikuti V-ing: "enjoys reading". Kata kerja lain yang sama: finish, mind, avoid, keep.'),
  er('He gave me [A]some[/A] [B]useful[/B] [C]advices[/C] [D]before[/D] the test.', 2,
    'Countable & uncountable nouns', '"advice" tidak dapat dihitung, jadi tidak boleh diberi -s. Sama seperti "information", "homework", "luggage".'),
  er('The book [A]who[/A] I borrowed [B]from[/B] the library [C]is[/C] very [D]interesting[/D].', 0,
    'Relative clauses', '"who" hanya untuk orang. Untuk benda pakai "which" atau "that".'),
  er('One of my [A]friends[/A] [B]live[/B] [C]near[/C] the [D]mosque[/D].', 1,
    'Subject-verb agreement', 'Subjeknya "One" (tunggal), bukan "friends" → "lives". "One of my friends" memang benar memakai "friends" (jamak).'),
  { topic: E, subtopic: 'Menyusun kalimat',
    prompt: 'Arrange the words into a correct sentence:\n(1) never   (2) has   (3) she   (4) been   (5) to Bali',
    options: ['3 – 2 – 1 – 4 – 5', '3 – 1 – 4 – 2 – 5', '3 – 2 – 4 – 1 – 5', '1 – 3 – 2 – 4 – 5'], answer: 0,
    explanation: '"She has never been to Bali." Adverb frekuensi (never, always, often) diletakkan di antara kata bantu (has) dan kata kerja utama (been).' },
  { topic: E, subtopic: 'Menyusun kalimat',
    prompt: 'Arrange the words into a correct sentence:\n(1) the bag   (2) is   (3) heavy   (4) too   (5) to carry',
    options: ['1 – 2 – 4 – 3 – 5', '1 – 2 – 3 – 4 – 5', '4 – 3 – 1 – 2 – 5', '1 – 4 – 2 – 3 – 5'], answer: 0,
    explanation: '"The bag is too heavy to carry." Pola: too + adjective + to + V1 (terlalu ... untuk ...).' },

  // ===== VOCABULARY & IDIOMATIC EXPRESSIONS (12) =====
  { topic: V, subtopic: 'Synonyms',
    prompt: 'The students were delighted to hear the news.\nThe word "delighted" is closest in meaning to ...',
    options: ['very happy', 'surprised', 'disappointed', 'worried'], answer: 0,
    explanation: '"delighted" = sangat senang.' },
  { topic: V, subtopic: 'Antonyms',
    prompt: 'This river is very shallow.\nThe opposite of "shallow" is ...',
    options: ['deep', 'narrow', 'wide', 'long'], answer: 0,
    explanation: '"shallow" = dangkal, lawannya "deep" = dalam. "narrow" (sempit) adalah lawan dari "wide" (lebar).' },
  { topic: V, subtopic: 'Meaning from context',
    prompt: 'Rina is very generous; she often shares her food with her friends.\nThe word "generous" means ...',
    options: ['willing to give to others', 'very clever', 'lazy', 'shy'], answer: 0,
    explanation: '"generous" = murah hati/dermawan. Petunjuknya ada di kalimat setelah titik koma: dia sering berbagi makanan.' },
  { topic: V, subtopic: 'Idioms',
    prompt: 'Don\'t worry about the math test. It\'s a piece of cake.\n"A piece of cake" means ...',
    options: ['very easy', 'very difficult', 'very long', 'very boring'], answer: 0,
    explanation: 'Idiom "a piece of cake" = sangat mudah.' },
  { topic: V, subtopic: 'Idioms',
    prompt: 'I\'m feeling under the weather today, so I can\'t go to school.\n"Under the weather" means ...',
    options: ['sick', 'cold because of the rain', 'happy', 'lazy'], answer: 0,
    explanation: 'Idiom "under the weather" = sedang tidak enak badan, bukan soal cuaca sungguhan.' },
  { topic: V, subtopic: 'Idioms',
    prompt: 'Don\'t worry, I\'ll keep an eye on your bag while you pray.\n"Keep an eye on" means ...',
    options: ['watch carefully', 'clean', 'carry', 'open'], answer: 0,
    explanation: '"keep an eye on" = menjaga/mengawasi.' },
  { topic: V, subtopic: 'Phrasal verbs',
    prompt: 'Please ___ your shoes before entering the mosque.',
    options: ['take off', 'put on', 'take after', 'look after'], answer: 0,
    explanation: '"take off" = melepas (sepatu, baju). "put on" = memakai, "take after" = mirip (orang tua), "look after" = merawat.' },
  { topic: V, subtopic: 'Phrasal verbs',
    prompt: 'Our class trip was ___ because of the flood.',
    options: ['called off', 'called up', 'looked up', 'put on'], answer: 0,
    explanation: '"call off" = membatalkan. "call up" = menelepon, "look up" = mencari (di kamus).' },
  { topic: V, subtopic: 'Collocations',
    prompt: "Don't forget to ___ your homework before Monday.",
    options: ['do', 'make', 'take', 'have'], answer: 0,
    explanation: 'Pasangan kata yang baku: "do homework". Bandingkan: "make a mistake", "take a test".' },
  { topic: V, subtopic: 'Word formation',
    prompt: 'The ___ of the new bridge took two years.',
    options: ['construction', 'construct', 'constructive', 'constructed'], answer: 0,
    explanation: 'Setelah "The" dan sebelum "of" dibutuhkan KATA BENDA → "construction" (pembangunan).' },
  { topic: V, subtopic: 'Idioms',
    prompt: 'When Dani saw his test result, he was over the moon.\n"Over the moon" means ...',
    options: ['very happy', 'very sad', 'very angry', 'very tired'], answer: 0,
    explanation: 'Idiom "over the moon" = sangat gembira.' },
  { topic: V, subtopic: 'Collocations',
    prompt: 'My little brother is afraid ___ the dark.',
    options: ['of', 'with', 'at', 'from'], answer: 0,
    explanation: 'Pasangan baku: "afraid of". Contoh lain: "good at", "interested in", "proud of".' },

  // ===== READING (13) =====
  { topic: R, subtopic: 'Main idea', passage: 'komodo',
    prompt: 'What is the text mainly about?',
    options: ['The Komodo dragon', 'Komodo National Park', 'Islands in eastern Indonesia', 'Animals that Komodo dragons hunt'], answer: 0,
    explanation: 'Ketiga paragraf membahas Komodo (ciri, cara berburu, perlindungannya). Pilihan lain hanya detail kecil.' },
  { topic: R, subtopic: 'Detail', passage: 'komodo',
    prompt: 'According to the text, how does a Komodo find an animal it has bitten?',
    options: ['By smelling the air with its tongue', 'By running very fast', 'By waiting near the water', 'By listening carefully'], answer: 0,
    explanation: 'Paragraf 2, kalimat terakhir: "follows it by smelling the air with its long, forked tongue".' },
  { topic: R, subtopic: 'Reference', passage: 'komodo',
    prompt: '"... to keep them safe." (last sentence)\nThe word "them" refers to ...',
    options: ['Komodo dragons', 'the government', 'deer and wild pigs', 'the islands'], answer: 0,
    explanation: 'Taman nasional dibuat untuk melindungi Komodo yang jumlahnya menurun — "them" = Komodo dragons.' },
  { topic: R, subtopic: 'True / not true', passage: 'komodo',
    prompt: 'Which statement is NOT true according to the text?',
    options: ['Komodo dragons are always slow.', 'Komodo dragons eat meat.', 'Komodo dragons can be found on Flores.', 'The number of Komodo dragons is decreasing.'], answer: 0,
    explanation: 'Teks menyebut mereka TERLIHAT lambat tapi bisa berlari cepat dalam jarak pendek. Jadi "always slow" tidak benar. Perhatikan kata NOT di soal.' },
  { topic: R, subtopic: 'Detail', passage: 'fishing',
    prompt: 'Where did Fajar go fishing?',
    options: ['At the river behind his village', 'At the sea', 'At a lake near his school', "At his uncle's pond"], answer: 0,
    explanation: 'Kalimat pertama: "at the river behind their village".' },
  { topic: R, subtopic: 'Detail', passage: 'fishing',
    prompt: 'How did Fajar feel after two hours without catching any fish?',
    options: ['Bored', 'Proud', 'Scared', 'Excited'], answer: 0,
    explanation: 'Paragraf 1: "He felt bored and wanted to go home."' },
  { topic: R, subtopic: 'Moral value', passage: 'fishing',
    prompt: 'What is the moral value of the story?',
    options: ['Patience brings good results.', 'Always wake up early.', 'Never go fishing alone.', 'Always share food with your family.'], answer: 0,
    explanation: 'Inti cerita: Fajar hampir menyerah, pamannya menyuruh sabar, lalu ia mendapat ikan terbesar. Pelajarannya: kesabaran membuahkan hasil.' },
  { topic: R, subtopic: 'Reference', passage: 'fishing',
    prompt: '"He pulled it with all his strength ..." (paragraph 3)\nThe word "it" refers to ...',
    options: ['the fishing rod', 'the fish', 'the water', 'the bread'], answer: 0,
    explanation: 'Kalimat sebelumnya: "his fishing rod moved strongly". Yang ditarik adalah joran (fishing rod); ikannya baru keluar setelah itu.' },
  { topic: R, subtopic: 'Sequence of events', passage: 'fishing',
    prompt: "What did Fajar do right after his uncle told him to be patient?",
    options: ['He sat down again and watched the water.', 'He went home.', 'He caught a big fish immediately.', 'He ate some bread.'], answer: 0,
    explanation: 'Paragraf 3 dimulai dengan "Fajar sat down again and kept his eyes on the water." Ikan baru didapat sesudahnya.' },
  { topic: R, subtopic: 'Purpose of text', passage: 'bottle',
    prompt: 'What is the purpose of the text?',
    options: ['To tell students about a new school program', 'To sell water bottles', 'To describe the school canteen', 'To invite students to a party'], answer: 0,
    explanation: 'Ini pengumuman (announcement) tentang program baru "Bring Your Own Bottle".' },
  { topic: R, subtopic: 'Detail', passage: 'bottle',
    prompt: 'Where can students get free drinking water?',
    options: ['Near the prayer room and the library', 'At the school canteen', 'In every classroom', 'At the school gate'], answer: 0,
    explanation: '"Free drinking water is available near the prayer room and the library."' },
  { topic: R, subtopic: 'Inference', passage: 'bottle',
    prompt: 'What can we conclude about the school canteen after 5 January?',
    options: ['Students cannot buy drinks in plastic bottles there.', 'It will stop selling food.', 'It will give free bottles to students.', 'It will be closed on Mondays.'], answer: 0,
    explanation: 'Teks: siswa tidak boleh membeli minuman botol plastik di kantin. Tidak ada informasi tentang makanan, botol gratis, atau kantin tutup.' },
];

// Reading = 12 di atas; tambah 1 soal reading teks 3 agar total 13.
RAW.push({ topic: R, subtopic: 'Detail', passage: 'bottle',
  prompt: 'Who wrote the announcement?',
  options: ['The Student Council', 'The headmaster', 'The canteen owner', 'The teachers'], answer: 0,
  explanation: 'Penulisnya tertera di bagian akhir: "— Student Council".' });

// Gabungkan subtopik kecil supaya tiap materi punya >= 2 soal.
const GROUP = {
  'Tenses: present perfect': 'Tenses', 'Tenses: past continuous': 'Tenses', 'Tenses: time clause': 'Tenses',
  'Adjective vs adverb': 'Word forms (noun/adjective/adverb)', 'Participle adjectives (-ed/-ing)': 'Word forms (noun/adjective/adverb)',
  'Word formation': 'Word forms (noun/adjective/adverb)',
  'Conjunctions': 'Conjunctions & prepositions',
  'Modals': 'Modals & auxiliaries', 'Question tags': 'Modals & auxiliaries',
  'Quantifiers': 'Quantifiers & countable nouns', 'Countable & uncountable nouns': 'Quantifiers & countable nouns',
  'Parallel structure': 'Sentence structure (syntax)', 'Menyusun kalimat': 'Sentence structure (syntax)',
  'Synonyms': 'Word meaning', 'Antonyms': 'Word meaning', 'Meaning from context': 'Word meaning',
  'Main idea': 'Main idea & purpose', 'Purpose of text': 'Main idea & purpose',
  'True / not true': 'Inference & true/false', 'Inference': 'Inference & true/false',
  'Moral value': 'Story: moral & sequence', 'Sequence of events': 'Story: moral & sequence',
};
const QUESTIONS = RAW.map((q, i) => ({ id: i + 1, ...q, subtopic: GROUP[q.subtopic] || q.subtopic }));

const api = { TOPICS, PASSAGES, QUESTIONS };
if (typeof module !== 'undefined') module.exports = api;
if (typeof window !== 'undefined') window.QBANK = api;
