// LATIHAN MODUL RINGKAS: versi web dari 38 soal di "Modul ringkas: 4 pola struktur untuk Habibi".
// Soal isian di modul dijadikan pilihan ganda supaya bisa dinilai otomatis. Nomor dan urutan sama dengan modul.
(function () {
const P1 = 'Pola 1 · Conditional (tanpa will setelah if)', P2 = 'Pola 2 · Inversion', P3 = 'Pola 3 · Causative', P4 = 'Pola 4 · Wish & subjunctive';
const q = (topic, subtopic, prompt, options, explanation) => ({ topic, subtopic, prompt, options, answer: 0, explanation });

const IFP = 'if / when / as soon as + present', T23 = 'Tipe 2, 3 & campuran', UNL = 'unless';
const NRS = 'Never / Rarely / Seldom', HNS = 'Hardly / No sooner', NUO = 'Not until / Only', NOIF = 'Tanpa if (Had / Should)';
const HML = 'have / make / let + orang + V1', HGB = 'have / get + benda + V3', GWM = 'get + orang + to V1 · was made + to V1';
const WSH = 'Wish', SBJ = 'Subjunctive';

const RAW = [
  // ===== POLA 1 =====
  q(P1, IFP, 'Latihan 1 · No. 1\nIf it ___ tomorrow, the ceremony will be held indoors.', ['rains', 'will rain', 'rained', 'would rain'],
    'Klausa "if" tentang besok tetap memakai present: If it rains. "will" hanya di klausa utama (will be held).'),
  q(P1, IFP, 'Latihan 1 · No. 2\nI will call you as soon as I ___ at the station.', ['arrive', 'will arrive', 'arrived', 'am going to arrive'],
    'Setelah "as soon as" berlaku aturan yang sama dengan "if": present, tanpa will.'),
  q(P1, T23, 'Latihan 1 · No. 3\nIf I ___ taller, I would join the basketball team.', ['were', 'am', 'will be', 'had been'],
    'Ada "would join", jadi tipe 2 (tidak nyata sekarang): If I were.'),
  q(P1, T23, 'Latihan 1 · No. 4\nIf we had left earlier, we ___ the train.', ['would not have missed', 'would not miss', 'will not miss', 'had not missed'],
    'Ada "had left", jadi tipe 3 (masa lampau yang tidak terjadi): would have + V3.'),
  q(P1, UNL, 'Latihan 1 · No. 5\nUnless you ___, you will be late.', ['hurry', "don't hurry", 'will hurry', 'hurried'],
    '"Unless" sudah berarti "if not". Jadi cukup "unless you hurry"; "don\'t" membuatnya negatif ganda.'),
  q(P1, T23, 'Latihan 1 · No. 6\nShe would be happier now if she ___ the offer last year.', ['had accepted', 'accepted', 'accepts', 'would accept'],
    'Campuran: penyebabnya di masa lampau (last year) → had + V3; akibatnya sekarang (now) → would be.'),
  q(P1, IFP, 'Latihan 1 · No. 7\nWhen the bell ___, the students will go home.', ['rings', 'will ring', 'rang', 'would ring'],
    'Setelah "when" yang membicarakan masa depan: present, tanpa will.'),
  q(P1, T23, 'Latihan 1 · No. 8\nIf he ___ the answer, he would tell us.', ['knew', 'knows', 'will know', 'has known'],
    'Ada "would tell", jadi tipe 2: If he knew (V2).'),
  q(P1, IFP, 'Latihan 1 · No. 9\nPerbaiki kalimat ini: "If you will finish your homework early, you can watch TV."',
    ['If you finish your homework early, you can watch TV.', 'If you finished your homework early, you can watch TV.', 'If you would finish your homework early, you can watch TV.', 'If you will finished your homework early, you can watch TV.'],
    'Buang "will" dari klausa if: If you finish.'),
  q(P1, UNL, 'Latihan 1 · No. 10\nPerbaiki kalimat ini: "Unless you don\'t bring your ID card, you will not be allowed to enter."',
    ['Unless you bring your ID card, you will not be allowed to enter.', "Unless you won't bring your ID card, you will not be allowed to enter.", "Unless you didn't bring your ID card, you will not be allowed to enter.", 'Unless you not bring your ID card, you will not be allowed to enter.'],
    'Buang "don\'t": unless you bring = if you don\'t bring.'),

  // ===== POLA 2 =====
  q(P2, NRS, 'Latihan 2 · No. 1\nTulis ulang dengan "Never": We have never seen such a big crowd.',
    ['Never have we seen such a big crowd.', 'Never we have seen such a big crowd.', 'Never did we have seen such a big crowd.', 'Never we saw such a big crowd.'],
    'Kata bantunya sudah ada (have), jadi tinggal dipindah ke depan subjek: Never have we seen.'),
  q(P2, NRS, 'Latihan 2 · No. 2\nTulis ulang dengan "Rarely": He rarely makes mistakes.',
    ['Rarely does he make mistakes.', 'Rarely he makes mistakes.', 'Rarely makes he mistakes.', 'Rarely does he makes mistakes.'],
    'Tidak ada kata bantu, jadi pakai "does". Setelah "does", kata kerjanya kembali ke bentuk dasar: make, bukan makes.'),
  q(P2, HNS, 'Latihan 2 · No. 3\nTulis ulang dengan "Hardly": I had hardly closed the door when the phone rang.',
    ['Hardly had I closed the door when the phone rang.', 'Hardly I had closed the door when the phone rang.', 'Hardly did I close the door when the phone rang.', 'Hardly had I closed the door than the phone rang.'],
    'Hardly + had + subjek + V3 + WHEN. Pasangan "than" hanya untuk "No sooner".'),
  q(P2, NUO, 'Latihan 2 · No. 4\nTulis ulang dengan "Not until": She didn\'t realise her mistake until she checked the answers.',
    ['Not until she checked the answers did she realise her mistake.', 'Not until she checked the answers she realised her mistake.', 'Not until she checked the answers did she realised her mistake.', 'Not until she checked the answers she did realise her mistake.'],
    'Inversi terjadi di klausa UTAMA: did she realise (bentuk dasar setelah did).'),
  q(P2, NOIF, 'Latihan 2 · No. 5\nTulis ulang dengan "Should": If you should need more paper, ask the teacher.',
    ['Should you need more paper, ask the teacher.', 'Should you needed more paper, ask the teacher.', 'If should you need more paper, ask the teacher.', 'You should need more paper, ask the teacher.'],
    '"Should" menggantikan "if" dan pindah ke depan subjek. "if" dibuang.'),
  q(P2, NOIF, 'Latihan 2 · No. 6\nTulis ulang dengan "Had": If they had studied harder, they would have passed.',
    ['Had they studied harder, they would have passed.', 'Had they study harder, they would have passed.', 'If had they studied harder, they would have passed.', 'They had studied harder, they would have passed.'],
    '"Had" pindah ke depan subjek, "if" dibuang, kata kerja tetap V3 (studied).'),
  q(P2, NRS, 'Latihan 2 · No. 7\nSeldom ___ television on school nights.', ['do we watch', 'we watch', 'we do watch', 'watch we'],
    'Seldom di awal → do + subjek + V1.'),
  q(P2, HNS, 'Latihan 2 · No. 8\nNo sooner ___ the house than it started to rain.', ['had we left', 'we had left', 'did we leave', 'we left'],
    'No sooner + had + subjek + V3 + than.'),
  q(P2, NUO, 'Latihan 2 · No. 9\nOnly when the lights came on ___ the mess in the room.', ['did we see', 'we saw', 'we did see', 'saw we'],
    'Only when ... di awal → inversi di klausa utama: did we see.'),
  q(P2, NOIF, 'Latihan 2 · No. 10\n___ I known about the test, I would have studied.', ['Had', 'If', 'Should', 'Were'],
    'Ada "known" (V3) dan "would have studied", jadi tipe 3 tanpa if: Had I known.'),

  // ===== POLA 3 =====
  q(P3, HML, "Latihan 3 · No. 1\nI'll have the waiter ___ the bill.", ['bring', 'brought', 'to bring', 'bringing'],
    'Pelayan yang mengerjakan (orang) → have + orang + V1: have the waiter bring.'),
  q(P3, HGB, 'Latihan 3 · No. 2\nShe had her eyes ___ last week.', ['tested', 'test', 'to test', 'testing'],
    'Matanya yang diperiksa (benda) → have + benda + V3: had her eyes tested.'),
  q(P3, GWM, 'Latihan 3 · No. 3\nDad got the neighbour ___ after our cat.', ['to look', 'look', 'looked', 'looking'],
    '"get" + orang memakai TO: got the neighbour to look after.'),
  q(P3, HGB, 'Latihan 3 · No. 4\nWe need to get the car ___ before the trip.', ['washed', 'wash', 'to wash', 'washing'],
    'Mobilnya dicuci (benda) → get + benda + V3: get the car washed.'),
  q(P3, HML, 'Latihan 3 · No. 5\nThe coach made the team ___ for three hours.', ['practise', 'to practise', 'practised', 'practising'],
    'make + orang + V1 (memaksa): made the team practise.'),
  q(P3, HML, "Latihan 3 · No. 6\nMy mother won't let me ___ up late.", ['stay', 'to stay', 'stayed', 'staying'],
    'let + orang + V1 (mengizinkan): let me stay.'),
  q(P3, GWM, 'Latihan 3 · No. 7\nThe students were made ___ their uniforms.', ['to wear', 'wear', 'wore', 'wearing'],
    'Bentuk PASIF dari make memakai to: were made to wear.'),
  q(P3, HGB, 'Latihan 3 · No. 8\nHave you had your hair ___?', ['cut', 'cutting', 'to cut', 'cuts'],
    'Rambutnya dipotong (benda) → V3. V3 dari "cut" adalah "cut".'),
  q(P3, HML, 'Latihan 3 · No. 9\nPerbaiki kalimat ini: "The teacher had us to read the story aloud."',
    ['The teacher had us read the story aloud.', 'The teacher had us reading the story aloud.', 'The teacher had us reads the story aloud.', 'The teacher had us to reading the story aloud.'],
    'have + orang + V1 tanpa "to": had us read.'),
  q(P3, HGB, 'Latihan 3 · No. 10\nPerbaiki kalimat ini: "I got my bike fix at the shop near school."',
    ['I got my bike fixed at the shop near school.', 'I got my bike to fix at the shop near school.', 'I got my bike fixing at the shop near school.', 'I got my bike fixes at the shop near school.'],
    'Sepedanya diperbaiki (benda) → V3: got my bike fixed.'),

  // ===== POLA 4 =====
  q(P4, WSH, 'Latihan 4 · No. 1\nI wish I ___ a bigger room.', ['had', 'have', 'will have', 'would had'],
    'Wish untuk keadaan sekarang → mundur satu waktu: V2 (had).'),
  q(P4, WSH, 'Latihan 4 · No. 2\nHe wishes he ___ so much last night.', ["hadn't eaten", "didn't eat", "doesn't eat", "wouldn't eat"],
    'Penyesalan masa lampau (last night) → had + V3: hadn\'t eaten.'),
  q(P4, WSH, 'Latihan 4 · No. 3\nI wish it ___ the weekend now.', ['were', 'is', 'will be', 'had been'],
    'Keadaan sekarang dengan "be" → were, untuk semua subjek.'),
  q(P4, SBJ, 'Latihan 4 · No. 4\nThe teacher suggested that we ___ a dictionary.', ['bring', 'brought', 'brings', 'bringing'],
    'suggest + that → bentuk dasar: we bring. Walaupun "suggested" lampau, kata kerjanya tetap bentuk dasar.'),
  q(P4, SBJ, 'Latihan 4 · No. 5\nIt is important that she ___ on time.', ['arrive', 'arrives', 'arrived', 'will arrive'],
    'It is important that → bentuk dasar tanpa -s: she arrive.'),
  q(P4, SBJ, 'Latihan 4 · No. 6\nThe principal insisted that every student ___ present.', ['be', 'is', 'was', 'being'],
    'insist + that → bentuk dasar. Bentuk dasar dari is/was adalah "be".'),
  q(P4, WSH, 'Latihan 4 · No. 7\nPerbaiki kalimat ini: "I wish I can speak Japanese."',
    ['I wish I could speak Japanese.', 'I wish I can spoke Japanese.', 'I wish I will speak Japanese.', 'I wish I am speaking Japanese.'],
    'Wish mundur satu waktu: can → could.'),
  q(P4, SBJ, 'Latihan 4 · No. 8\nPerbaiki kalimat ini: "The doctor recommended that she takes a rest."',
    ['The doctor recommended that she take a rest.', 'The doctor recommended that she took a rest.', 'The doctor recommended that she taking a rest.', 'The doctor recommended that she to take a rest.'],
    'recommend + that → bentuk dasar tanpa -s: she take.'),
];

const SEED = 20270710;
const QUESTIONS = RAW.map((x, i) => ({ id: i + 1, ...x }));
const api = { TOPICS: { P1, P2, P3, P4 }, PASSAGES: {}, QUESTIONS, SEED };
if (typeof module !== 'undefined') module.exports = api;
if (typeof window !== 'undefined') window.QBANK7 = api;
})();
