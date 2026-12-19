const test = require('node:test');
const assert = require('node:assert');
const { QUESTIONS, PASSAGES, TOPICS } = require('../src/questions.js');

test('ada 60 soal dengan id 1..60 berurutan', () => {
  assert.strictEqual(QUESTIONS.length, 60);
  QUESTIONS.forEach((q, i) => assert.strictEqual(q.id, i + 1));
});

test('distribusi topik sesuai kisi-kisi', () => {
  const count = {};
  QUESTIONS.forEach(q => { count[q.topic] = (count[q.topic] || 0) + 1; });
  assert.deepStrictEqual(count, {
    [TOPICS.GRAMMAR]: 20,
    [TOPICS.ERROR]: 15,
    [TOPICS.VOCAB]: 12,
    [TOPICS.READING]: 13,
  });
});

test('setiap soal punya 4 opsi unik, kunci valid, subtopik dan pembahasan', () => {
  for (const q of QUESTIONS) {
    assert.strictEqual(q.options.length, 4, `soal ${q.id}`);
    assert.strictEqual(new Set(q.options).size, 4, `opsi duplikat soal ${q.id}`);
    assert.ok(Number.isInteger(q.answer) && q.answer >= 0 && q.answer <= 3, `kunci soal ${q.id}`);
    assert.ok(q.subtopic && q.subtopic.length > 2, `subtopik soal ${q.id}`);
    assert.ok(q.explanation && q.explanation.length > 20, `pembahasan soal ${q.id}`);
    assert.ok(q.prompt && q.prompt.length > 5, `prompt soal ${q.id}`);
  }
});

test('soal reading merujuk ke teks yang ada, 3 teks', () => {
  const used = new Set();
  for (const q of QUESTIONS.filter(q => q.topic === TOPICS.READING)) {
    assert.ok(PASSAGES[q.passage], `teks soal ${q.id}`);
    used.add(q.passage);
  }
  assert.strictEqual(used.size, 3);
});

test('soal error recognition (bergaris bawah) punya tag A-D dan urutan tetap', () => {
  const er = QUESTIONS.filter(q => q.topic === TOPICS.ERROR && !q.prompt.startsWith('Arrange'));
  assert.ok(er.length >= 10);
  for (const q of er) {
    for (const L of ['A', 'B', 'C', 'D']) {
      assert.ok(q.prompt.includes(`[${L}]`) && q.prompt.includes(`[/${L}]`), `tag ${L} soal ${q.id}`);
    }
    assert.strictEqual(q.fixedOrder, true, `fixedOrder soal ${q.id}`);
    assert.deepStrictEqual(q.options, ['A', 'B', 'C', 'D']);
  }
});

test('setiap materi (subtopik) minimal 2 soal agar status tidak menyesatkan', () => {
  const c = {};
  QUESTIONS.forEach(q => { c[q.subtopic] = (c[q.subtopic] || 0) + 1; });
  for (const [k, n] of Object.entries(c)) assert.ok(n >= 2, `${k}: ${n}`);
});
