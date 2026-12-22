const test = require('node:test');
const assert = require('node:assert');
const { jsPDF } = require('../vendor/jspdf.umd.min.js');
const L = require('../src/logic.js');
const P = require('../src/pdf.js');
const B2 = require('../src/questions2.js');

const Q = L.shuffleOptions(B2.QUESTIONS, 20270294);
const answers = {};
Q.forEach((q, i) => { if (i % 9 !== 0) answers[q.id] = i % 7 === 0 ? (q.answer + 1) % 4 : q.answer; });
const result = L.score(Q, answers);
const base = { testLabel: 'Tes 2 · Lanjutan (setara TOEFL)', name: 'Habibi', dateText: '22 Desember 2026',
  result, questions: Q, answers, passages: B2.PASSAGES };

test('clean mengganti karakter di luar Latin-1', () => {
  assert.strictEqual(P.clean('benar +4, salah −1 → “ok” – ’s'), 'benar +4, salah -1 -> "ok" - \'s');
});

test('errorPrompt menandai bagian A-D dengan huruf', () => {
  assert.strictEqual(P.errorPrompt('I [A]am[/A] here [B]now[/B].'), 'I [A: am] here [B: now].');
});

test('PDF semua soal: banyak halaman, memuat nama, skor, kunci', () => {
  const doc = P.buildResultPdf(jsPDF, { ...base, filter: 'all', filterLabel: 'Semua soal' });
  assert.ok(doc.getNumberOfPages() >= 4, `halaman: ${doc.getNumberOfPages()}`);
  const raw = doc.output();
  for (const s of ['Habibi', `(${result.total})`, '/ 240 poin', 'Kunci', 'Not until']) assert.ok(raw.includes(s), s);
});

test('PDF filter salah hanya memuat soal salah', () => {
  const doc = P.buildResultPdf(jsPDF, { ...base, filter: 'wrong', filterLabel: 'Soal yang salah' });
  const raw = doc.output();
  const blocks = (raw.match(/\[Salah\]/g) || []).length;
  assert.strictEqual(blocks, result.wrong);
  assert.ok(!raw.includes('[Benar]'));
});

test('nama file aman', () => {
  assert.strictEqual(P.fileName('Tes 2 · Lanjutan', 'habibi/eng?'), 'Hasil Tes 2 - habibi eng.pdf');
});
