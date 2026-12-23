const test = require('node:test');
const assert = require('node:assert');
const { QUESTIONS } = require('../src/questions6.js');
const L = require('../src/logic.js');

test('lembar jawaban: 96 nomor, id berurutan', () => {
  assert.strictEqual(QUESTIONS.length, 96);
  QUESTIONS.forEach((q, i) => assert.strictEqual(q.id, i + 1));
});

test('lembar jawaban: tidak memuat teks soal buku (prompt hanya rujukan nomor)', () => {
  for (const q of QUESTIONS) {
    assert.match(q.prompt, /^(TOEFL )?Exercise .+ · No\. \d+$/, `prompt ${q.id}: ${q.prompt}`);
    assert.ok(q.prompt.length <= 40, `prompt ${q.id} terlalu panjang`);
  }
});

test('lembar jawaban: format C/I atau A-D, kunci valid, urutan tidak diacak', () => {
  for (const q of QUESTIONS) {
    assert.strictEqual(q.keepOrder, true, `keepOrder ${q.id}`);
    if (q.letters) {
      assert.deepStrictEqual(q.letters, ['C', 'I']);
      assert.deepStrictEqual(q.options, ['Benar', 'Salah']);
    } else {
      assert.deepStrictEqual(q.options, ['A', 'B', 'C', 'D']);
      assert.strictEqual(q.row, true);
    }
    assert.ok(q.answer >= 0 && q.answer < q.options.length, `kunci ${q.id}`);
    assert.ok(q.explanation.length > 15, `penjelasan ${q.id}`);
  }
});

test('lembar jawaban: 5 hari, tiap exercise punya halaman buku', () => {
  assert.strictEqual(new Set(QUESTIONS.map(q => q.topic)).size, 5);
  QUESTIONS.forEach(q => assert.match(q.subtopic, /hlm\. \d+/, `halaman ${q.id}`));
});

test('keepOrder: shuffleOptions tidak mengubah urutan', () => {
  const s = L.shuffleOptions(QUESTIONS, 12345);
  s.forEach((q, i) => {
    assert.deepStrictEqual(q.options, QUESTIONS[i].options);
    assert.strictEqual(q.answer, QUESTIONS[i].answer);
  });
});
