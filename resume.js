// Builds a one-column, selectable-text résumé PDF from data.js. The front page loads this only when someone asks for the file.
async function buildResume() {
  if (!window.jspdf) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js'; s.onload = ok; s.onerror = no; document.head.append(s); });
  const d = new jspdf.jsPDF({ unit: 'pt', format: 'a4' }), L = 48, W = 595 - 96, END = 842 - 46; let y = 58;
  const type = (size, bold, ink = '#1b2430') => { d.setFont('helvetica', bold ? 'bold' : 'normal'); d.setFontSize(size); d.setTextColor(ink); };
  const room = h => { if (y + h > END) { d.addPage(); y = 54; } };
  const para = (t, size = 10, bold = 0, x = L, w = W, gap = 3.6) => { type(size, bold); for (const l of d.splitTextToSize(t, w)) { room(size); d.text(l, x, y); y += size + gap; } };
  const head = t => { room(46); y += 11; type(11.5, 1, '#8a1c45'); d.text(t, L, y); d.setDrawColor('#d9c3cc'); d.setLineWidth(.8); d.line(L, y + 5, L + W, y + 5); y += 20; };
  const pair = (a, b) => { room(34); type(11, 1); d.text(a, L, y); if (b) { type(9.5, 0, '#4c5866'); d.text(b, L + W, y, { align: 'right' }); } y += 14; };
  const list = a => { for (const [t] of a) { type(10, 0); const ls = d.splitTextToSize(t, W - 14); room(ls.length * 13); d.setFillColor('#8a1c45'); d.circle(L + 3, y - 3.2, 1.5, 'F'); for (const l of ls) { d.text(l, L + 14, y); y += 13.2; } y += 1.5; } y += 5; };
  type(25, 1); d.text(ME.name, L, y); y += 19; para(ME.role + ', ' + ME.focus, 11.5); y += 1;
  let x = L; type(9.5, 0, '#8a1c45'); for (const [t, u] of [[ME.email, 'mailto:' + ME.email], ['LinkedIn', ME.linkedin], ['GitHub', ME.github]]) { d.textWithLink(t, x, y, { url: u }); x += d.getTextWidth(t) + 18; } type(9.5, 0, '#4c5866'); d.text(ME.city, x, y); y += 14;
  para('Open to ' + ME.open.join(', '), 9.5);
  head('Summary'); para(ME.about);
  head('Skills'); for (const [a, s] of ME.skills) { type(10, 1); const w = d.getTextWidth(a + ':  '); const ls = d.splitTextToSize(s.join(', '), W - 118); room(ls.length * 13); d.text(a, L, y); type(10, 0); for (const l of ls) { d.text(l, L + 118, y); y += 13.4; } }
  head('Experience'); for (const j of ME.jobs) { pair(j.co, j.when); para(j.title + (j.client ? ', client: ' + j.client : ''), 10); list(j.work); }
  head('Projects'); for (const p of ME.projects) { pair(p.name, p.kind); para(p.what + '. ' + p.stack.join(', ') + '.', 10); list(p.work); }
  head('Education'); pair(ME.edu.deg, ME.edu.when); para(ME.edu.at + '. ' + ME.edu.grade + '.'); para('Certifications: ' + ME.certs.join(', '));
  d.setProperties({ title: ME.name + ' - Résumé', author: ME.name });
  return d.output('blob');
}
