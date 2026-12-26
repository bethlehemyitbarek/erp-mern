// Converts a single markdown file → .docx (for the preprint upload).
// Usage: node tools/md-to-docx-paper.js <in.md> <out.docx>
import fs from 'node:fs';
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
} from 'docx';

const [inFile, outFile] = process.argv.slice(2);
if (!inFile || !outFile) { console.error('usage: node md-to-docx-paper.js <in.md> <out.docx>'); process.exit(1); }

function runs(text, base = {}) {
  const out = [];
  const re = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(`([^`]+)`)/g;
  let last = 0, m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    if (m[2] !== undefined) out.push(new TextRun({ text: m[2], bold: true, ...base }));
    else if (m[4] !== undefined) out.push(new TextRun({ text: m[4], italics: true, ...base }));
    else out.push(new TextRun({ text: m[5], font: 'Consolas', ...base }));
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  return out.length ? out : [new TextRun({ text: '', ...base })];
}

const lines = fs.readFileSync(inFile, 'utf8').split(/\r?\n/);
const children = [];
let table = [];

const flushTable = () => {
  if (!table.length) return;
  const rows = table.filter(r => !/^\s*\|?[\s:-]+\|[\s:|-]*$/.test(r));
  children.push(new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: rows.map((r, i) => new TableRow({
      children: r.split('|').slice(1, -1).map(c => new TableCell({
        shading: i === 0 ? { type: ShadingType.CLEAR, fill: 'EDEDED' } : undefined,
        children: [new Paragraph({ children: runs(c.trim(), i === 0 ? { bold: true } : {}) })],
      })),
    })),
  }));
  table = [];
};

for (const line of lines) {
  if (/^\s*\|.*\|\s*$/.test(line)) { table.push(line); continue; }
  flushTable();
  const h = line.match(/^(#{1,4})\s+(.*)/);
  if (h) {
    const lvl = [HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3, HeadingLevel.HEADING_4][h[1].length - 1];
    children.push(new Paragraph({ heading: lvl, children: runs(h[2]) }));
  } else if (/^-{3,}\s*$/.test(line)) {
    children.push(new Paragraph({ children: [new TextRun({ text: '—'.repeat(30), color: 'BBBBBB' })], alignment: AlignmentType.CENTER }));
  } else if (/^\s*-\s+/.test(line)) {
    children.push(new Paragraph({ bullet: { level: 0 }, children: runs(line.replace(/^\s*-\s+/, '')) }));
  } else if (/^\s*\d+\.\s+/.test(line)) {
    children.push(new Paragraph({ children: runs(line.trim()) }));
  } else if (line.trim() === '') {
    children.push(new Paragraph({ children: [] }));
  } else {
    children.push(new Paragraph({ children: runs(line.trim()) }));
  }
}
flushTable();

const doc = new Document({ sections: [{ children }] });
fs.writeFileSync(outFile, await Packer.toBuffer(doc));
console.log('wrote', outFile);
