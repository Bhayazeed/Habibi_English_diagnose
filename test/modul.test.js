const test = require('node:test');
const assert = require('node:assert');
const { QUESTIONS, SEED } = require('../src/questions7.js');
const L = require('../src/logic.js');

test('modul: 38 soal sesuai modul (10/10/10/8), nomor urut per latihan', () => {
  assert.strictEqual(QUESTIONS.length, 38);
  const per = {};
  QUESTIONS.forEach(q => { per[q.topic] = (per[q.topic] || 0) + 1; const m = q.prompt.match(/^Latihan (\d) · No\. (\d+)\n/); assert.ok(m, `prompt ${q.id}`); });
  assert.deepStrictEqual(Object.values(per), [10, 10, 10, 8]);
});
test('modul: 4 opsi unik, kunci valid, sub-pola >= 2', () => {
  const sub = {};
  for (const q of QUESTIONS) {
    assert.strictEqual(new Set(q.options).size, 4, `opsi ${q.id}`);
    assert.ok(q.explanation.length > 15);
    sub[q.subtopic] = (sub[q.subtopic] || 0) + 1;
  }
  for (const [k, n] of Object.entries(sub)) assert.ok(n >= 2, `${k}: ${n}`);
});
test('modul: kunci tersebar 8-11 per huruf', () => {
  const c = [0, 0, 0, 0];
  L.shuffleOptions(QUESTIONS, SEED).forEach(q => c[q.answer]++);
  c.forEach((n, i) => assert.ok(n >= 8 && n <= 11, `huruf ${'ABCD'[i]}: ${n}`));
});
