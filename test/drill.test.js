const test = require('node:test');
const assert = require('node:assert');
const { QUESTIONS, TOPICS } = require('../src/questions3.js');
const L = require('../src/logic.js');

test('latihan: 50 soal, id 1..50', () => {
  assert.strictEqual(QUESTIONS.length, 50);
  QUESTIONS.forEach((q, i) => assert.strictEqual(q.id, i + 1));
});

test('latihan: 5 materi x 10 soal, berurutan per materi', () => {
  const names = Object.values(TOPICS);
  assert.strictEqual(names.length, 5);
  names.forEach((t, k) => {
    const qs = QUESTIONS.filter(q => q.topic === t);
    assert.strictEqual(qs.length, 10, t);
    assert.deepStrictEqual(qs.map(q => q.id), Array.from({ length: 10 }, (_, i) => k * 10 + i + 1), t);
  });
});

test('latihan: 4 opsi unik, kunci valid, pembahasan, sub-materi >= 2 soal', () => {
  const sub = {};
  for (const q of QUESTIONS) {
    assert.strictEqual(q.options.length, 4, `soal ${q.id}`);
    assert.strictEqual(new Set(q.options).size, 4, `opsi duplikat soal ${q.id}`);
    assert.ok(q.answer >= 0 && q.answer <= 3, `kunci ${q.id}`);
    assert.ok(q.explanation.length > 20, `pembahasan ${q.id}`);
    sub[q.subtopic] = (sub[q.subtopic] || 0) + 1;
    if (q.fixedOrder) {
      for (const l of 'ABCD') assert.ok(q.prompt.includes(`[${l}]`) && q.prompt.includes(`[/${l}]`), `tag ${l} soal ${q.id}`);
      assert.deepStrictEqual(q.options, ['A', 'B', 'C', 'D']);
    }
  }
  for (const [k, n] of Object.entries(sub)) assert.ok(n >= 2, `${k}: ${n}`);
});

test('latihan: kunci tersebar 10-15 per huruf', () => {
  const c = [0, 0, 0, 0];
  L.shuffleOptions(QUESTIONS, require('../src/questions3.js').SEED).forEach(q => c[q.answer]++);
  c.forEach((n, i) => assert.ok(n >= 10 && n <= 15, `huruf ${'ABCD'[i]}: ${n}`));
});
