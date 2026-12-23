// Membuat PDF hasil tes dengan jsPDF (tanpa print dialog browser).
(function (root) {
  const LET = ['A', 'B', 'C', 'D'];
  const COLORS = { ink: [27, 36, 38], muted: [93, 107, 110], accent: [20, 53, 58], ok: [31, 122, 74], bad: [179, 38, 30], blank: [138, 109, 29] };
  const STATUS = { correct: ['Benar', COLORS.ok], wrong: ['Salah', COLORS.bad], blank: ['Kosong', COLORS.blank] };

  // Font standar PDF hanya mendukung Latin-1: ganti karakter lain.
  function clean(s) {
    return String(s)
      .replace(/[−–—]/g, '-').replace(/→/g, '->').replace(/[“”]/g, '"').replace(/[‘’]/g, "'")
      .replace(/…/g, '...').replace(/[^\x09\x0A\x0D\x20-\x7E\xA0-\xFF]/g, '');
  }
  const errorPrompt = s => String(s).replace(/\[([ABCD])\]([\s\S]*?)\[\/\1\]/g, (m, l, t) => `[${l}: ${t}]`);
  const fileName = (testLabel, name) =>
    `Hasil ${String(testLabel).split(' · ')[0]} - ${String(name).replace(/[^A-Za-z0-9 _.-]+/g, ' ').replace(/\s+/g, ' ').trim() || 'peserta'}.pdf`;

  function buildResultPdf(jsPDF, d) {
    const doc = new jsPDF({ unit: 'mm', format: 'a4' });
    const M = 16, W = 210 - 2 * M, BOTTOM = 297 - 16;
    let y = M;

    const lh = size => size * 0.42;
    function style(size, bold, color) { doc.setFont('helvetica', bold ? 'bold' : 'normal'); doc.setFontSize(size); doc.setTextColor(...(color || COLORS.ink)); }
    function ensure(h) { if (y + h > BOTTOM) { doc.addPage(); y = M; } }
    function lines(text, size, width) { style(size); return doc.splitTextToSize(clean(text), width); }
    function write(text, { size = 10, bold = false, color, indent = 0, after = 1.5 } = {}) {
      style(size, bold, color);
      const ls = doc.splitTextToSize(clean(text), W - indent);
      for (const l of ls) { ensure(lh(size) + 0.5); doc.text(l, M + indent, y + lh(size)); y += lh(size) + 0.6; }
      y += after;
    }
    function rule() { ensure(3); doc.setDrawColor(223, 229, 227); doc.line(M, y, M + W, y); y += 3; }
    function row(cols, { size = 9.5, bold = false } = {}) {
      ensure(lh(size) + 2);
      for (const c of cols) { style(size, bold || c.bold, c.color); doc.text(clean(c.text), c.right ? M + c.x : M + c.x, y + lh(size), c.right ? { align: 'right' } : undefined); }
      y += lh(size) + 2.2;
    }

    // ----- ringkasan -----
    const r = d.result;
    write(`HASIL ${String(d.testLabel).toUpperCase()}`, { size: 8.5, bold: true, color: COLORS.accent, after: 0.5 });
    write(d.name, { size: 18, bold: true, after: 0.5 });
    write(`Dikerjakan ${d.dateText}`, { size: 9, color: COLORS.muted, after: 3 });
    style(30, true, COLORS.accent); doc.text(String(r.total), M, y + 11);
    const sw = doc.getTextWidth(String(r.total));
    style(12, false, COLORS.muted); doc.text(`/ ${r.max} poin`, M + sw + 3, y + 11);
    y += 15;
    write(`Benar ${r.correct}   ·   Salah ${r.wrong}   ·   Kosong ${r.blank}`, { size: 10.5, bold: true, after: 2 });
    write('Skor: benar +4, salah -1, kosong 0.', { size: 8.5, color: COLORS.muted, after: 4 });

    write(d.topicHeading || 'Per topik', { size: 12, bold: true, color: COLORS.accent, after: 1 });
    rule();
    for (const t of r.byTopic) row([{ x: 0, text: t.topic }, { x: W - 22, text: `${t.correct}/${t.n}`, right: true }, { x: W, text: `${t.pct}%`, right: true, bold: true }]);
    y += 4;

    write(d.subHeading || 'Rincian per materi (terlemah di atas)', { size: 12, bold: true, color: COLORS.accent, after: 1 });
    rule();
    for (const s of r.bySubtopic) {
      const [lbl, col] = s.pct >= 80 ? ['Kuat', COLORS.ok] : s.pct >= 50 ? ['Cukup', COLORS.blank] : ['Perlu latihan', COLORS.bad];
      row([{ x: 0, text: s.name }, { x: W - 32, text: `${s.correct}/${s.n}`, right: true }, { x: W, text: lbl, right: true, color: col, bold: true }]);
    }

    // ----- pembahasan -----
    doc.addPage(); y = M;
    write(`Pembahasan & kunci jawaban - ${d.filterLabel}`, { size: 12, bold: true, color: COLORS.accent, after: 3 });
    let count = 0;
    for (const q of d.questions) {
      const picked = d.answers[q.id];
      const st = picked === undefined || picked === null ? 'blank' : picked === q.answer ? 'correct' : 'wrong';
      if (d.filter !== 'all' && st !== d.filter) continue;
      count++;
      const prompt = q.fixedOrder ? errorPrompt(q.prompt) + '\n(Pilih bagian yang salah.)' : q.prompt;
      const L4 = q.letters || LET, rowQ = q.fixedOrder || q.row;
      const optLines = rowQ ? [] : q.options.map((o, i) => lines(`${L4[i]}. ${o}`, 9.5, W - 34));
      const head = lines(prompt, 10, W - 6), expl = lines(q.explanation, 9, W - 6);
      const est = 6 + head.length * 4.8 + optLines.reduce((a, l) => a + l.length * 4.6, 0) + 6 + expl.length * 4.4 + 6;
      ensure(Math.min(est, BOTTOM - M));

      const [stLbl, stCol] = STATUS[st];
      style(10, true, COLORS.accent); doc.text(`${q.id}.`, M, y + lh(10));
      style(9, true, stCol); doc.text(`[${stLbl}]`, M + 9, y + lh(10));
      style(8.5, false, COLORS.muted); doc.text(clean(q.subtopic + (q.passage ? ` - ${d.passages[q.passage].title}` : '')), M + 9 + doc.getTextWidth(`[${stLbl}]`) + 3, y + lh(10));
      y += lh(10) + 2;
      write(prompt, { size: 10, indent: 3, after: 1 });
      q.options.forEach((o, i) => {
        if (rowQ) return;
        const isKey = i === q.answer, isPick = i === picked;
        const tag = isKey ? '  <- kunci' : isPick ? '  <- jawaban (salah)' : '';
        const col = isKey ? COLORS.ok : isPick ? COLORS.bad : COLORS.ink;
        write(`${L4[i]}. ${o}${tag}`, { size: 9.5, indent: 6, color: col, bold: isKey || isPick, after: 0.3 });
      });
      const ans = `Kunci: ${L4[q.answer]}` + (st === 'wrong' ? `   ·   Jawaban ${d.name}: ${L4[picked]}` : st === 'blank' ? '   ·   Tidak dijawab' : '');
      y += 1;
      write(ans, { size: 9.5, bold: true, color: COLORS.accent, indent: 3, after: 0.5 });
      write(q.explanation, { size: 9, color: COLORS.muted, indent: 3, after: 2 });
      rule();
    }
    if (!count) write('Tidak ada soal di kategori ini.', { size: 10, color: COLORS.muted });

    const n = doc.getNumberOfPages();
    for (let i = 1; i <= n; i++) {
      doc.setPage(i); style(8, false, COLORS.muted);
      doc.text(clean(`${d.testLabel} - ${d.name}`), M, 297 - 8);
      doc.text(`Halaman ${i} / ${n}`, 210 - M, 297 - 8, { align: 'right' });
    }
    return doc;
  }

  const api = { clean, errorPrompt, fileName, buildResultPdf };
  if (typeof module !== 'undefined') module.exports = api;
  if (typeof window !== 'undefined') root.QPDF = api;
})(typeof window !== 'undefined' ? window : globalThis);
