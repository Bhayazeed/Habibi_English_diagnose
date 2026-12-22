const test = require('node:test');
const assert = require('node:assert');
const { QUESTIONS, PASSAGES, TOPICS, SEED } = require('../src/questions4.js');
const L = require('../src/logic.js');

test('reading: 24 soal, id 1..24', () => {
  assert.strictEqual(QUESTIONS.length, 24);
  QUESTIONS.forEach((q, i) => assert.strictEqual(q.id, i + 1));
});

test('reading: 4 teks panjang (>= 330 kata), 6 soal per teks, berurutan', () => {
  const keys = Object.keys(PASSAGES);
  assert.strictEqual(keys.length, 4);
  keys.forEach((k, n) => {
    const words = PASSAGES[k].text.split(/\s+/).filter(Boolean).length;
    assert.ok(words >= 330, `${k}: ${words} kata`);
    const ids = QUESTIONS.filter(q => q.passage === k).map(q => q.id);
    assert.deepStrictEqual(ids, Array.from({ length: 6 }, (_, i) => n * 6 + i + 1), k);
  });
});

test('reading: topik = jenis teks (4), tiap soal valid, jenis soal >= 2', () => {
  assert.strictEqual(new Set(QUESTIONS.map(q => q.topic)).size, 4);
  QUESTIONS.forEach(q => assert.ok(Object.values(TOPICS).includes(q.topic), `topik ${q.id}`));
  const sub = {};
  for (const q of QUESTIONS) {
    assert.strictEqual(q.options.length, 4, `soal ${q.id}`);
    assert.strictEqual(new Set(q.options).size, 4, `opsi duplikat ${q.id}`);
    assert.ok(q.answer >= 0 && q.answer <= 3);
    assert.ok(q.explanation.length > 20, `pembahasan ${q.id}`);
    sub[q.subtopic] = (sub[q.subtopic] || 0) + 1;
  }
  for (const [k, n] of Object.entries(sub)) assert.ok(n >= 2, `${k}: ${n}`);
});

test('reading: kunci tersebar 5-7 per huruf', () => {
  const c = [0, 0, 0, 0];
  L.shuffleOptions(QUESTIONS, SEED).forEach(q => c[q.answer]++);
  c.forEach((n, i) => assert.ok(n >= 5 && n <= 7, `huruf ${'ABCD'[i]}: ${n}`));
});
