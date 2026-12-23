// TES 5: TOEFL Structure (format paper test): Part A 15 soal, Part B 25 soal, 25 menit.
// Separuh soal menyasar pola kelemahan Habibi. Rujukan Longman = Longman Complete Course for the TOEFL Test
// (Phillips, 2001); halaman PDF = halaman buku + 18.
(function () {
const TOPICS = {
  A: 'Part A · Structure (melengkapi kalimat)',
  B: 'Part B · Written Expression (mencari kesalahan)',
};
const COND = 'Conditionals (if / unless / as soon as)', INV = 'Inversion', CAUS = 'Causatives', WISH = 'Wish & subjunctive',
  RED = 'Reduced clauses & participles', CONN = 'Clause connectors', COMP = 'Comparatives', SVA = 'Subject-verb agreement',
  PAR = 'Parallel structure', WORD = 'Word forms', VERB = 'Verb forms, tense & passive', PRON = 'Pronouns & articles';
const ABCD = ['A', 'B', 'C', 'D'];
const a = (subtopic, prompt, options, explanation) => ({ topic: TOPICS.A, subtopic, prompt, options, answer: 0, explanation });
const b = (subtopic, prompt, answer, explanation) => ({ topic: TOPICS.B, subtopic, prompt, options: ABCD.slice(), answer, explanation, fixedOrder: true });
const NO_LONGMAN = ' · Longman: tidak ada bab khusus; pakai mode Latihan di web.';

const RAW = [
  // ===== PART A: STRUCTURE (15) =====
  a(COND, 'If the weather ___ clear tomorrow morning, the team will leave for the island at six.',
    ['is', 'will be', 'would be', 'was'],
    'Klausa "if" tentang masa depan tetap memakai simple present, TIDAK memakai "will": "If the weather is clear tomorrow". Ini pola kesalahan Habibi di Latihan (no. 2, 3, 6). · Longman: Skill 36 (PDF hlm. 296).'),
  a(COND, 'If Dina had brought an umbrella, she ___ wet in the rain yesterday.',
    ['would not have got', 'would not get', 'will not get', 'had not got'],
    'Conditional tipe 3 (kejadian lampau yang tidak terjadi): If + had + V3, ... would have + V3. · Longman: Skill 36 (PDF hlm. 296).'),
  a(INV, 'Seldom ___ such heavy rain in the dry season.',
    ['does the village get', 'the village gets', 'gets the village', 'the village does get'],
    '"Seldom" di awal kalimat → inversi seperti kalimat tanya: does + subjek + V1. · Longman: Skill 17 (PDF hlm. 256).'),
  a(INV, 'Not until the lights went out ___ that the power had been cut.',
    ['did we realise', 'we realised', 'we did realise', 'realised we'],
    '"Not until ..." di awal kalimat → inversi di klausa utama: "did we realise". · Longman: Skill 17 (PDF hlm. 256).'),
  a(INV, '___ the bridge been stronger, it would not have collapsed during the flood.',
    ['Had', 'If', 'Has', 'Were'],
    '"If the bridge had been stronger" → tanpa "if": "Had the bridge been stronger". "If the bridge been" dan "Were the bridge been" tidak gramatikal. · Longman: Skill 18 (PDF hlm. 258).'),
  a(CAUS, 'The coach had every player ___ ten laps around the field.',
    ['run', 'to run', 'ran', 'running'],
    'have + ORANG + V1: "had every player run". Pola kesalahan Habibi: setelah "have" langsung memakai V3, padahal V3 hanya untuk "have + BENDA".' + NO_LONGMAN),
  a(CAUS, 'We should get the roof ___ before the rainy season starts.',
    ['repaired', 'repair', 'to repair', 'repairing'],
    'get + BENDA + V3: atapnya DIPERBAIKI orang lain → "get the roof repaired".' + NO_LONGMAN),
  a(WISH, 'I wish I ___ the answer to that question yesterday.',
    ['had known', 'knew', 'know', 'would know'],
    'Penyesalan masa LAMPAU ("yesterday") → wish + had + V3. "I wish I knew" untuk keadaan sekarang.' + NO_LONGMAN),
  a(WISH, 'The committee suggested that the competition ___ postponed until March.',
    ['be', 'is', 'was', 'being'],
    'Setelah suggest / recommend / insist + that, tata bahasa formal (TOEFL) memakai bentuk dasar: "the competition be postponed".' + NO_LONGMAN),
  a(RED, 'The temple ___ on the hill is more than 800 years old.',
    ['built', 'was built', 'which built', 'building'],
    'Kuil itu DIBANGUN → "The temple (which was) built on the hill". "was built" membuat dua kata kerja utama; "which built" berarti kuilnya yang membangun. · Longman: Skill 13 (PDF hlm. 245).'),
  a(RED, 'While ___ the experiment, the students must wear safety glasses.',
    ['doing', 'they doing', 'done', 'do'],
    '"While they are doing" dipendekkan menjadi "While doing" karena subjeknya sama (the students). · Longman: Skill 14 (PDF hlm. 245–252).'),
  a(CONN, 'Nobody knows exactly ___ the ancient city was abandoned.',
    ['why', 'why was', 'that why', 'the reason why was'],
    'Noun clause memakai susunan kalimat berita: why + subjek + kata kerja ("why the city was abandoned"), bukan "why was". · Longman: Skill 9 (PDF hlm. 235).'),
  a(CONN, 'The scientist ___ discovery changed the history of medicine received an award.',
    ['whose', 'who', 'which', 'whom'],
    '"whose" + kata benda menunjukkan kepemilikan: penemuan MILIK ilmuwan itu. · Longman: Skill 11 (PDF hlm. 239).'),
  a(CONN, '___ the price of rice rose sharply, many families had to change their diets.',
    ['Because', 'Because of', 'Due to', 'Despite'],
    'Setelah titik kosong ada kalimat lengkap (subjek "the price" + kata kerja "rose") → butuh konjungsi "Because". "Because of / Due to / Despite" hanya diikuti kata benda. · Longman: Skill 7 (PDF hlm. 229).'),
  a(COMP, 'The longer you leave the rice in the water, ___ it becomes.',
    ['the softer', 'softer', 'the softest', 'more soft'],
    'Pola "semakin ..., semakin ...": the + comparative, the + comparative. · Longman: Skill 29 (PDF hlm. 283).'),

  // ===== PART B: WRITTEN EXPRESSION (25) =====
  b(COND, 'The match [A]will be[/A] moved [B]to[/B] the indoor hall if it [C]will rain[/C] [D]this afternoon[/D].', 2,
    'Tidak ada "will" di klausa if: "if it rains". "will be moved" di klausa utama sudah benar. · Longman: Skill 36 (PDF hlm. 296).'),
  b(COND, 'You [A]will[/A] [B]miss[/B] the last bus [C]tonight[/C] unless you [D]don\'t hurry[/D].', 3,
    '"Unless" sudah berarti "if not" → "unless you hurry". "Unless you don\'t" = negatif ganda. · Longman: Skill 36 (PDF hlm. 296).'),
  b(COND, 'The teacher will send the results to the parents as soon as [A]they[/A] [B]will be[/B] [C]announced[/C] [D]officially[/D].', 1,
    'Aturan yang sama berlaku untuk as soon as / when / before / after / until: tidak memakai "will" → "as soon as they are announced". · Longman: Skill 36 (PDF hlm. 296).'),
  b(INV, 'Rarely [A]the students have seen[/A] such a [B]large[/B] crowd [C]at[/C] [D]the[/D] school.', 0,
    '"Rarely" di awal kalimat → wajib inversi: "Rarely HAVE THE STUDENTS seen". · Longman: Skill 17 (PDF hlm. 256).'),
  b(INV, '[A]On[/A] Monday morning, hardly [B]we had[/B] sat down [C]when[/C] the teacher started [D]the test[/D].', 1,
    'Kata negatif "hardly" di depan klausa → inversi: "hardly HAD WE sat down when ...". "when" sudah benar untuk pola hardly ... when. · Longman: Skill 17 (PDF hlm. 256).'),
  b(INV, 'Please [A]contact[/A] the [B]office[/B] [C]by[/C] phone [D]if should you[/D] need more information.', 3,
    '"Should" menggantikan "if" ("should you need ..."), atau pakai "if you need ...". Keduanya tidak boleh dipakai bersamaan. · Longman: Skill 18 (PDF hlm. 258).'),
  b(CAUS, 'Every two hours, [A]the doctor[/A] had the nurse [B]to check[/B] the patient\'s [C]temperature[/C] [D]carefully[/D].', 1,
    'have + orang + V1 tanpa "to": "had the nurse check". (Yang memakai "to" adalah "get": "got the nurse to check".)' + NO_LONGMAN),
  b(CAUS, 'Because she wanted [A]it[/A] to look [B]new[/B], Ayu had her bicycle [C]paint[/C] [D]blue[/D].', 2,
    'have + benda + V3: sepedanya DICAT → "had her bicycle painted".' + NO_LONGMAN),
  b(WISH, 'The principal insisted that every student [A]wears[/A] [B]the[/B] school uniform [C]during[/C] the [D]ceremony[/D].', 0,
    'Setelah "insisted that", tata bahasa formal memakai bentuk dasar untuk semua subjek: "every student wear".' + NO_LONGMAN),
  b(SVA, 'Since last year, the [A]number[/A] of [B]visitors[/B] to the museum [C]have[/C] increased [D]sharply[/D].', 2,
    '"The number of + jamak" dianggap tunggal → "has increased". · Longman: Skill 21 (PDF hlm. 267).'),
  b(SVA, '[A]Yesterday[/A] afternoon, the box [B]of[/B] old letters [C]in[/C] the attic [D]were found[/D].', 3,
    'Subjeknya "the box" (tunggal); "of old letters in the attic" hanya keterangan → "was found". · Longman: Skill 20 (PDF hlm. 266).'),
  b(SVA, 'Behind the old mosque [A]stands[/A] two [B]tall[/B] trees that [C]are[/C] over a hundred years [D]old[/D].', 0,
    'Kalimat ini terbalik (keterangan tempat di depan). Subjek sebenarnya "two tall trees" (jamak) → "stand". · Longman: Skill 22 (PDF hlm. 268).'),
  b(PAR, 'Swimming is good for [A]building[/A] strength, [B]improving[/B] breathing, and [C]to reduce[/C] [D]stress[/D].', 2,
    'Daftar harus sejajar: building, improving, and REDUCING. · Longman: Skill 24 (PDF hlm. 274).'),
  b(PAR, 'She is not only a talented [A]singer[/A] but also [B]writes[/B] [C]her own[/C] [D]songs[/D].', 1,
    'Setelah "not only" ada kata benda (a singer), jadi setelah "but also" juga harus kata benda: "but also a songwriter". · Longman: Skill 25 (PDF hlm. 275).'),
  b(RED, 'The [A]large[/A] paintings [B]in[/B] the hall were [C]made[/C] by students [D]studied[/D] at the art club.', 3,
    '"students (who are) studying at the art club" → bentuk pendeknya "students studying". "studied" membuat dua kata kerja tanpa penghubung. · Longman: Skill 13 (PDF hlm. 245).'),
  b(WORD, 'The village [A]is[/A] famous for its [B]beauty[/B] beaches and [C]friendly[/C] [D]people[/D].', 1,
    'Sebelum kata benda "beaches" dibutuhkan kata sifat: "beautiful". · Longman: Skill 46 (PDF hlm. 319).'),
  b(WORD, 'Most students [A]finished[/A] [B]early[/B] because the test was [C]surprising[/C] [D]easy[/D].', 2,
    'Yang dijelaskan kata sifat "easy" → perlu adverb: "surprisingly easy". · Longman: Skill 46 (PDF hlm. 319).'),
  b(WORD, 'When [A]they[/A] [B]heard[/B] the [C]news[/C], everyone was [D]shocking[/D].', 3,
    'Orang yang MERASA kaget → "shocked". "shocking" untuk beritanya. · Longman: Skill 51 (PDF hlm. 328).'),
  b(COMP, 'Rani [A]is[/A] [B]always[/B] [C]careful[/C], and she is [D]the more[/D] hardworking student in the class.', 3,
    '"in the class" = dibandingkan dengan SEMUA siswa (lebih dari dua) → superlative: "the most hardworking". · Longman: Skill 28 (PDF hlm. 282).'),
  b(VERB, 'Since [A]the[/A] beginning [B]of[/B] the semester, the students have [C]wrote[/C] three [D]essays[/D].', 2,
    'Setelah "have" dibutuhkan V3: "have written". "wrote" adalah V2. · Longman: Skill 30 (PDF hlm. 287).'),
  b(VERB, 'Two years ago, my family [A]has moved[/A] to Pekanbaru [B]because[/B] my father [C]got[/C] a new [D]job[/D].', 0,
    '"Two years ago" = waktu lampau yang pasti → simple past "moved", bukan present perfect. · Longman: Skill 35 (PDF hlm. 294).'),
  b(VERB, '[A]According[/A] to the [B]plan[/B], the new bridge [C]will[/C] [D]complete[/D] by next year.', 3,
    'Jembatannya DISELESAIKAN (pasif) → "will be completed". · Longman: Skill 37 (PDF hlm. 300).'),
  b(PRON, 'The teacher [A]asked[/A] Rudi [B]and[/B] [C]I[/C] to carry the books [D]to[/D] the library.', 2,
    'Posisi objek (setelah "asked") → pronoun objek: "Rudi and me". Coba buang "Rudi and": "asked me", bukan "asked I". · Longman: Skill 43 (PDF hlm. 312).'),
  b(PRON, 'My uncle works as [A]a[/A] engineer [B]at[/B] [C]a[/C] factory [D]near[/D] Dumai.', 0,
    '"engineer" diawali bunyi vokal → "an engineer". · Longman: Skill 53 (PDF hlm. 333).'),
  b(PRON, 'When [A]it[/A] jumped off the wall, the cat hurt [B]it\'s[/B] [C]front[/C] [D]leg[/D].', 1,
    '"it\'s" = it is. Kata kepemilikan adalah "its" (tanpa apostrof). · Longman: Skill 44 (PDF hlm. 314).'),
];

const SEED = 20270694;
const QUESTIONS = RAW.map((q, i) => ({ id: i + 1, ...q }));
const PASSAGES = {};
const api = { TOPICS, PASSAGES, QUESTIONS, SEED };
if (typeof module !== 'undefined') module.exports = api;
if (typeof window !== 'undefined') window.QBANK5 = api;
})();
