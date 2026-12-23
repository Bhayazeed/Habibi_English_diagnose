// LEMBAR JAWABAN untuk latihan di potongan PDF Longman Complete Course (hlm. 235–245, 274–281).
// Teks soal TIDAK disalin: Habibi membaca soal di PDF, web hanya memuat nomor, kunci, dan penjelasan buatan Claude.
(function () {
const D1 = 'Hari 1 · will & would (Skill 36)', D2 = 'Hari 2 · Tenses & keterangan waktu (Skill 33–36)',
  D3 = 'Hari 3 · Inversi setelah kata negatif (Skill 17)', D4 = 'Hari 4 · Inversi conditional & kata tanya (Skill 18, 15)',
  D5 = 'Hari 5 · Latihan campuran inversi (Skill 15–19)';

const RAW = [];
// ci: soal "benar (C) atau salah (I)". ok=true → kalimat benar.
function ci(day, ex, page, list) {
  for (const [no, ok, explanation] of list) RAW.push({ topic: day, subtopic: `Exercise ${ex} (hlm. ${page})`,
    prompt: `Exercise ${ex} · No. ${no}`, options: ['Benar', 'Salah'], letters: ['C', 'I'], answer: ok ? 0 : 1, explanation, keepOrder: true });
}
// mc: soal TOEFL pilihan A–D.
function mc(day, ex, page, list) {
  for (const [no, key, explanation] of list) RAW.push({ topic: day, subtopic: `TOEFL Exercise ${ex} (hlm. ${page})`,
    prompt: `TOEFL Exercise ${ex} · No. ${no}`, options: ['A', 'B', 'C', 'D'], answer: 'ABCD'.indexOf(key), explanation, keepOrder: true, row: true });
}

// ===== HARI 1 =====
ci(D1, '36', '278–279', [
  [3, false, 'Kalimat utamanya lampau (did not say), jadi pasangannya "would", bukan "will": when he would finish.'],
  [4, false, '"doubts" adalah present, jadi pasangannya "will": he will have time.'],
  [5, true, '"know" (present) berpasangan dengan "will", dan klausa "if" memakai present (can afford), tanpa will. Ini contoh benar untuk Pola 1.'],
  [6, false, '"indicated ... would write" sudah lampau, jadi klausa "if" juga harus lampau: if he had the time. Sama dengan Pola 1: would berpasangan dengan if + V2.'],
  [7, true, '"will study" di klausa utama, sedangkan setelah "before" memakai present (they go), tanpa will. Benar.'],
  [8, false, '"told" dan "thought" lampau, jadi pasangannya "would get", bukan "will get".'],
  [9, false, '"emphasizes" present, jadi pasangannya "will not change", bukan "would".'],
  [10, true, '"will register" berpasangan dengan present "has" di klausa "who". Benar.'],
]);

// ===== HARI 2 =====
ci(D2, '33', '274–275', [
  [3, false, '"When he was a child" menunjukkan lampau, jadi "always went", bukan "goes".'],
  [4, false, '"Last semester" menunjukkan lampau, jadi "read" (V2), bukan "reads". Kata kerja kedua (wrote) sudah benar.'],
  [5, false, 'Kebiasaan sekarang (wakes up every morning), jadi alasannya juga present: because he goes to work early.'],
  [6, false, '"studied" lampau, jadi "when he was in Washington", bukan "is".'],
  [7, true, 'Sekarang (is telling) menceritakan kejadian lampau (did not have time). Maknanya logis, jadi benar.'],
  [8, false, '"put" di sini lampau, jadi "when he went to the bank". Atau keduanya present: puts ... goes.'],
  [9, false, '"keeps studying" present, jadi alasannya juga present: because he intends.'],
  [10, true, 'Keadaannya sekarang (is) adalah hasil kerja kerasnya di masa lalu (worked, was). Logis, jadi benar.'],
]);
ci(D2, '34', '276', [
  [3, false, 'Mendaftar terjadi SEBELUM semester mulai (lampau sebelum lampau), jadi "had registered".'],
  [4, true, 'Membeli mobil dulu (had purchased), lalu menghubungi agen (contacted). Benar.'],
  [5, false, '"had finished" tidak boleh berpasangan dengan present "finish". Harus "when you finished".'],
  [6, true, 'Pengalaman yang berulang sampai sekarang: has enjoyed ... has gone. Benar.'],
  [7, true, 'Menyiapkan paket dulu (had finished), lalu pergi ke kantor pos (drove). Benar.'],
  [8, false, 'Pemenang diumumkan SETELAH suara dihitung, jadi cukup "it was determined", bukan past perfect.'],
  [9, false, '"Last night" adalah lampau yang pasti, jadi "worked", bukan "have worked".'],
  [10, true, 'Memasang sabuk dulu (had fastened), sebelum pesawat lepas landas (took off). Benar.'],
]);
ci(D2, '35', '277', [
  [3, false, '"in 1620" adalah tahun lampau yang pasti, jadi simple past: arrived.'],
  [4, true, '"Since ..." memakai present perfect (has been). Benar.'],
  [5, true, '"two hours ago" memakai simple past (put). Benar.'],
  [6, false, '"last week" memakai simple past: were counted, bukan "have been counted".'],
  [7, false, '"lately" memakai present perfect: have written, bukan "are writing".'],
  [8, false, '"in 1990" lampau, jadi "voted", bukan "votes".'],
  [9, true, '"By the time" + lampau, jadi past perfect: had arrived. Benar.'],
  [10, false, '"since" memakai present perfect: I have not done, bukan "had not done".'],
]);
ci(D2, '(Skills 33–36)', '279', [
  [1, false, '"two days ago" lampau, jadi "received", bukan "receives".'],
  [2, true, '"will be filled" di klausa utama dan "when the electorate votes" (present, tanpa will). Benar, sama dengan Pola 1.'],
  [3, false, 'Kebiasaan sekarang (fills, show), jadi "it is necessary", bukan "was".'],
  [4, false, '"rang" lampau, jadi "left" atau "had left", bukan "have left".'],
  [5, false, 'Klausa if memakai present (is good), jadi pasangannya "will be launched", bukan "would". Ini Pola 1.'],
  [6, false, '"by noon yesterday" butuh past perfect: had arrived, bukan "has arrived".'],
  [7, true, 'Sekarang (is probable) menilai kejadian kemarin (were tested, were). Logis, jadi benar.'],
  [8, true, 'Mendaftar dulu (had signed up), lalu kelas ditutup (was closed). Benar.'],
  [9, false, '"was inadequate" lampau, jadi "would want", bukan "will want".'],
  [10, true, '"since they left in 1970" memakai present perfect (have not returned). Benar.'],
]);
mc(D2, '(Skills 33–36)', '279–280', [
  [1, 'C', 'Masa mudanya sudah lewat, jadi "spent", bukan "spends".'],
  [2, 'A', 'Tanggal pasti di masa lalu (1845), jadi "became", bukan "has become".'],
  [3, 'C', '"realized" lampau, jadi "would need", bukan "will".'],
  [4, 'B', 'Kejadian awal abad ke-20, jadi "served", bukan "serves".'],
  [5, 'A', 'Bentuk "since" memakai present perfect: has since been reconstructed.'],
  [6, 'C', '"assume" present, jadi "will be used", bukan "would".'],
  [7, 'C', '"became ... yesterday" lampau, jadi "lost", bukan "loses".'],
  [8, 'D', 'Abad ke-19 sudah lampau, jadi "became popular", bukan "become".'],
  [9, 'D', '"is launching" present, jadi "will potentially raise", bukan "would".'],
  [10, 'D', '"calls for" present, jadi "is not always available", bukan "was".'],
]);

// ===== HARI 3 =====
ci(D3, '17', '240', [
  [3, true, '"nor" di tengah kalimat diikuti inversi: nor did he expect. Benar.'],
  [4, false, '"Only once" di awal, jadi harus inversi: Only once ... have I gone.'],
  [5, false, 'Kata negatif "at no time" harus di awal lalu dibalik: At no time did he go out of the house.'],
  [6, false, '"Seldom" di awal, jadi harus inversi: Seldom has their secretary made such mistakes. Sama dengan kesalahan Habibi di Latihan (Rarely).'],
  [7, true, 'No sooner + had + subjek + V3 + than. Benar.'],
  [8, false, '"nor" harus diikuti inversi: nor did she leave early.'],
  [9, true, 'Barely + had + subjek + V3 + when. Benar, polanya sama dengan Hardly.'],
  [10, true, '"neither" diikuti inversi: neither did the paramedics. Benar.'],
]);

// ===== HARI 4 =====
ci(D4, '18', '242', [
  [3, false, 'Hanya had, should, dan were yang bisa menggantikan "if". "Has" tidak bisa, jadi harus "If he has enough vacation days".'],
  [4, true, 'Had we been informed = If we had been informed. Benar.'],
  [5, false, 'Ini bukan conditional, tapi pertanyaan di dalam kalimat. Susunannya normal: if you could help me.'],
  [6, false, '"not" diletakkan setelah subjek: had he not remembered.'],
  [7, true, 'Klausa if memakai present (come), lalu pertanyaan dengan will. Benar, sesuai Pola 1.'],
  [8, true, 'were he = if he were. Benar.'],
  [9, true, 'Should you visit = If you should visit. Benar.'],
  [10, true, 'were she asked = if she were asked. Benar.'],
]);
ci(D4, '15', '236', [
  [3, false, 'Ini kalimat tanya langsung, jadi harus dibalik: How can new students get ...?'],
  [4, true, 'Kalimat tanya langsung dengan inversi (is it). Benar.'],
  [5, false, '"how far" di tengah kalimat berfungsi sebagai penghubung, jadi TIDAK dibalik: how far the plane can go.'],
  [6, true, 'Kalimat tanya langsung dengan "does he prefer". Benar.'],
  [7, true, '"Not even the bank president" adalah subjek, bukan kata negatif pembuka. Tidak ada inversi, jadi benar.'],
  [8, false, 'Kalimat tanya langsung, jadi harus dibalik: How long has it been ...?'],
  [9, true, '"what" sebagai penghubung, jadi tidak dibalik (what the witness said). Benar.'],
  [10, true, '"why" di dalam pertanyaan "Do you know ...", jadi susunannya normal: why he wants. Benar.'],
]);

// ===== HARI 5 =====
ci(D5, '(Skills 15–19)', '244', [
  [1, false, '"why" sebagai penghubung, jadi tidak dibalik: why the land developers have changed their plans.'],
  [2, false, '"Never" di awal, jadi harus inversi: Never in the world did I believe.'],
  [3, true, 'had the sun been = if the sun had been. Benar.'],
  [4, true, 'Only once + did + subjek + V1. Benar.'],
  [5, false, 'Keterangan tempat di depan yang dibutuhkan kalimat, jadi dibalik: to the left are the offices.'],
  [6, true, 'Kalimat tanya biasa, lalu "what he put" sebagai penghubung tanpa inversi. Benar.'],
  [7, false, '"Hardly ever" di awal, jadi harus inversi: Hardly ever does it snow. Sama dengan kesalahan Habibi di Latihan.'],
  [8, true, 'Inversi setelah perbandingan (than had any other player) boleh dan terdengar formal. Benar.'],
  [9, true, 'Keterangan tempat hanya info tambahan (ada koma), jadi tidak dibalik. Benar.'],
  [10, false, '"Should" menggantikan "if" dan harus diletakkan di depan subjek: Should he ever call again.'],
]);
mc(D5, '(Skills 15–19)', '244–245', [
  [1, 'D', '"Rarely" di awal, jadi kata kerja dulu baru subjek: are observatories.'],
  [2, 'A', '"why" sebagai penghubung, jadi susunannya normal: diets differ.'],
  [3, 'A', '"Were" menggantikan "if": Were the Corps not spending = If the Corps were not spending.'],
  [4, 'C', '"Nowhere" di awal (kata negatif), jadi dibalik: are retail trade figures.'],
  [5, 'D', 'Inversi setelah perbandingan: as large as is the second smallest country.'],
  [6, 'B', '"when" sebagai penghubung butuh subjek + kata kerja normal: when it combines.'],
  [7, 'C', '"nor" diikuti inversi: nor will trade unionism be treated.'],
  [8, 'A', '"Should" menggantikan "if": Should milk test positive = If milk should test positive.'],
  [9, 'C', 'Keterangan tempat di depan, jadi dibalik: each eyelid ARE the two lacrimal glands (subjeknya "glands", jamak).'],
  [10, 'B', '"Only for a short period" di awal, jadi inversi: do cheetahs run.'],
]);

const QUESTIONS = RAW.map((q, i) => ({ id: i + 1, ...q }));
const TOPICS = { D1, D2, D3, D4, D5 };
const api = { TOPICS, PASSAGES: {}, QUESTIONS, SEED: 1 };
if (typeof module !== 'undefined') module.exports = api;
if (typeof window !== 'undefined') window.QBANK6 = api;
})();
