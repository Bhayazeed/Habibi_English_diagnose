// Logika murni: acak opsi, penilaian, ringkasan.
(function (root) {
  const POINTS = { correct: 4, wrong: -1, blank: 0 };

  function rng(seed) { // mulberry32
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6D2B79F5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffleOptions(questions, seed) {
    const r = rng(seed);
    return questions.map(q => {
      if (q.fixedOrder || q.keepOrder) return { ...q, options: q.options.slice() };
      const idx = [0, 1, 2, 3];
      for (let i = 3; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]]; }
      return { ...q, options: idx.map(k => q.options[k]), answer: idx.indexOf(q.answer) };
    });
  }

  function tally(map, key, status) {
    if (!map.has(key)) map.set(key, { name: key, correct: 0, wrong: 0, blank: 0, n: 0 });
    const t = map.get(key); t[status]++; t.n++;
  }
  const finish = t => ({ ...t, pct: Math.round((t.correct / t.n) * 100) });

  function statusOf(q, answers) {
    const a = answers[q.id];
    if (a === undefined || a === null) return 'blank';
    return a === q.answer ? 'correct' : 'wrong';
  }

  function score(questions, answers) {
    const res = { total: 0, correct: 0, wrong: 0, blank: 0, max: questions.length * POINTS.correct };
    const topics = new Map(), subs = new Map();
    for (const q of questions) {
      const s = statusOf(q, answers);
      res[s]++; res.total += POINTS[s];
      tally(topics, q.topic, s);
      tally(subs, q.subtopic, s);
    }
    res.byTopic = [...topics.values()].map(finish).map(t => ({ ...t, topic: t.name }));
    res.bySubtopic = [...subs.values()].map(finish)
      .sort((a, b) => a.pct - b.pct || b.n - a.n || a.name.localeCompare(b.name));
    return res;
  }

  function waSummary(name, r, testName) {
    const lines = [
      `Hasil ${testName || 'Tes Diagnostik'} Bahasa Inggris — ${name || 'Peserta'}`,
      `Skor: ${r.total} / ${r.max}`,
      `Benar ${r.correct} · Salah ${r.wrong} · Kosong ${r.blank}`,
      '',
      'Per topik:',
      ...r.byTopic.map(t => `- ${t.topic}: ${t.correct}/${t.n} (${t.pct}%)`),
      '',
      'Paling perlu latihan:',
      ...r.bySubtopic.filter(s => s.pct < 100).slice(0, 5).map(s => `- ${s.name}: ${s.correct}/${s.n}`),
    ];
    return lines.join('\n');
  }

  // Percobaan ulang memakai seed lain supaya urutan opsi berubah (percobaan 0 = seed asli).
  function attemptSeed(seed, attempt) { return attempt ? (seed + attempt * 7919) >>> 0 : seed; }

  function summarize(r, st) {
    return { attempt: st.attempt || 0, name: st.name, startedAt: st.startedAt, submittedAt: st.submittedAt, auto: !!st.auto,
      total: r.total, max: r.max, correct: r.correct, wrong: r.wrong, blank: r.blank };
  }

  function remainingMs(startedAt, now, durationMs) {
    return Math.max(0, startedAt + durationMs - now);
  }

  const api = { POINTS, shuffleOptions, score, statusOf, waSummary, remainingMs, attemptSeed, summarize };
  if (typeof module !== 'undefined') module.exports = api;
  if (typeof window !== 'undefined') root.QLOGIC = api;
})(typeof window !== 'undefined' ? window : globalThis);
