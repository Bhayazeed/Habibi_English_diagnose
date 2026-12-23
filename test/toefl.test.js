const test = require('node:test');
const assert = require('node:assert');
const { QUESTIONS, TOPICS, SEED } = require('../src/questions5.js');
const L = require('../src/logic.js');

test('toefl: 40 soal, id 1..40', () => {
  assert.strictEqual(QUESTIONS.length, 40);
  QUESTIONS.forEach((q, i) => assert.strictEqual(q.id, i + 1));
});

test('toefl: Part A = soal 1-15 melengkapi kalimat, Part B = soal 16-40 mencari kesalahan', () => {
  QUESTIONS.forEach(q => {
    if (q.id <= 15) { assert.strictEqual(q.topic, TOPICS.A, `topik ${q.id}`); assert.ok(!q.fixedOrder, `A ${q.id}`); assert.ok(q.prompt.includes('___'), `blank ${q.id}`); }
    else {
      assert.strictEqual(q.topic, TOPICS.B, `topik ${q.id}`);
      assert.strictEqual(q.fixedOrder, true, `B ${q.id}`);
      for (const l of 'ABCD') assert.ok(q.prompt.includes(`[${l}]`) && q.prompt.includes(`[/${l}]`), `tag ${l} soal ${q.id}`);
    }
  });
});

test('toefl: opsi unik, kunci valid, pembahasan menyebut Longman, materi >= 2 soal', () => {
  const sub = {};
  for (const q of QUESTIONS) {
    assert.strictEqual(q.options.length, 4);
    assert.strictEqual(new Set(q.options).size, 4, `opsi duplikat ${q.id}`);
    assert.ok(q.answer >= 0 && q.answer <= 3);
    assert.ok(/Longman/.test(q.explanation), `rujukan Longman ${q.id}`);
    sub[q.subtopic] = (sub[q.subtopic] || 0) + 1;
  }
  for (const [k, n] of Object.entries(sub)) assert.ok(n >= 2, `${k}: ${n}`);
});

test('toefl: minimal separuh soal menyasar pola kelemahan Habibi', () => {
  const target = ['Conditionals (if / unless / as soon as)', 'Inversion', 'Causatives', 'Wish & subjunctive'];
  const n = QUESTIONS.filter(q => target.includes(q.subtopic)).length;
  assert.ok(n >= 18, `target: ${n}`);
});

test('toefl: kunci tersebar 8-12 per huruf', () => {
  const c = [0, 0, 0, 0];
  L.shuffleOptions(QUESTIONS, SEED).forEach(q => c[q.answer]++);
  c.forEach((n, i) => assert.ok(n >= 8 && n <= 12, `huruf ${'ABCD'[i]}: ${n}`));
});

test('toefl: kunci Part B (tidak diacak) tersebar 5-8 per huruf', () => {
  const c = [0, 0, 0, 0];
  QUESTIONS.filter(q => q.fixedOrder).forEach(q => c[q.answer]++);
  c.forEach((n, i) => assert.ok(n >= 5 && n <= 8, `Part B huruf ${'ABCD'[i]}: ${n}`));
});
