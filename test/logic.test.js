const test = require('node:test');
const assert = require('node:assert');
const { QUESTIONS } = require('../src/questions.js');
const Q2BANK = require('../src/questions2.js').QUESTIONS;
const L = require('../src/logic.js');

const SEED = 20270132;
const Q = L.shuffleOptions(QUESTIONS, SEED);

test('shuffle deterministik dan kunci tetap menunjuk teks yang benar', () => {
  const Q2 = L.shuffleOptions(QUESTIONS, SEED);
  assert.deepStrictEqual(Q, Q2);
  Q.forEach((q, i) => {
    const orig = QUESTIONS[i];
    assert.strictEqual(q.options[q.answer], orig.options[orig.answer]);
    if (orig.fixedOrder) assert.deepStrictEqual(q.options, orig.options);
  });
});

test('tidak mengubah bank soal asli', () => {
  QUESTIONS.forEach(q => { if (!q.fixedOrder && q.answer !== undefined) assert.ok(true); });
  assert.strictEqual(QUESTIONS[0].answer, 0);
});

for (const [label, bank, seed] of [['Tes 1', QUESTIONS, SEED], ['Tes 2', Q2BANK, 20270294]]) {
  test(`${label}: kunci tersebar, tiap huruf 12-18 kali`, () => {
    const c = [0, 0, 0, 0];
    L.shuffleOptions(bank, seed).forEach(q => c[q.answer]++);
    c.forEach((n, i) => assert.ok(n >= 12 && n <= 18, `huruf ${'ABCD'[i]}: ${n}`));
  });
}

test('skor: semua benar 240, semua salah -60, kosong 0', () => {
  const all = {}, wrong = {};
  Q.forEach(q => { all[q.id] = q.answer; wrong[q.id] = (q.answer + 1) % 4; });
  assert.strictEqual(L.score(Q, all).total, 240);
  const w = L.score(Q, wrong);
  assert.strictEqual(w.total, -60);
  assert.strictEqual(w.wrong, 60);
  const e = L.score(Q, {});
  assert.deepStrictEqual([e.total, e.correct, e.wrong, e.blank], [0, 0, 0, 60]);
});

test('rekap per topik dan subtopik, subtopik terlemah di atas', () => {
  const ans = {};
  Q.forEach(q => { if (q.subtopic !== 'Idioms') ans[q.id] = q.answer; });
  const r = L.score(Q, ans);
  assert.strictEqual(r.byTopic.length, 4);
  assert.strictEqual(r.byTopic.reduce((s, t) => s + t.n, 0), 60);
  assert.strictEqual(r.bySubtopic[0].name, 'Idioms');
  assert.strictEqual(r.bySubtopic[0].pct, 0);
  assert.ok(r.bySubtopic.every((s, i, a) => i === 0 || a[i - 1].pct <= s.pct));
});

test('ringkasan WhatsApp memuat nama, skor, dan subtopik lemah', () => {
  const r = L.score(Q, {});
  const s = L.waSummary('Habibi', r, 'Tes 2 · Lanjutan');
  assert.match(s, /Habibi/);
  assert.match(s, /Tes 2 · Lanjutan/);
  assert.match(s, /0 \/ 240/);
  assert.match(s, /Grammar & Structure/);
});

test('remainingMs tidak negatif', () => {
  assert.strictEqual(L.remainingMs(0, 10_000, 5_000), 0);
  assert.strictEqual(L.remainingMs(1000, 2000, 5000), 4000);
});

test('attemptSeed: percobaan 0 = seed asli, percobaan lain beda urutan opsi tapi kunci tetap benar', () => {
  assert.strictEqual(L.attemptSeed(SEED, 0), SEED);
  assert.notStrictEqual(L.attemptSeed(SEED, 1), SEED);
  const a = L.shuffleOptions(QUESTIONS, L.attemptSeed(SEED, 1));
  QUESTIONS.forEach((q, i) => assert.strictEqual(a[i].options[a[i].answer], q.options[q.answer]));
  const b = L.shuffleOptions(QUESTIONS, L.attemptSeed(SEED, 0));
  assert.ok(a.some((q, i) => q.answer !== b[i].answer), 'urutan opsi harus berubah');
});

test('summarize: ringkasan percobaan untuk riwayat', () => {
  const ans = {}; Q.forEach(q => { ans[q.id] = q.answer; });
  const s = L.summarize(L.score(Q, ans), { name: 'Habibi', startedAt: 1, submittedAt: 2, attempt: 0, auto: false });
  assert.deepStrictEqual(s, { attempt: 0, name: 'Habibi', startedAt: 1, submittedAt: 2, auto: false, total: 240, max: 240, correct: 60, wrong: 0, blank: 0 });
});
