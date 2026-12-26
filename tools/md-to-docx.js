// Converts docs/**/*.md → docs/word/**/*.docx (lossless: every line/word kept).
// Handles: #..#### headings, > blockquote, | tables |, - bullets, --- hr,
// inline **bold** and `code`, <br> line breaks inside cells.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType,
  Table, TableRow, TableCell, WidthType, BorderStyle, ShadingType,
} from 'docx';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'docs');
const OUT = path.join(ROOT, 'docs', 'word');
const SETS = ['functional-requirements', 'data-model', 'modules'];

// ---- inline runs: **bold**, `code`, plain ----
function runs(text, base = {}) {
  const out = [];
  // split on **bold** and `code` — order: bold first may nest code inside
  const re = /(\*\*([^*]+)\*\*)|(`([^`]+)`)/g;
  let last = 0, m;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) out.push(new TextRun({ text: text.slice(last, m.index), ...base }));
    if (m[2] !== undefined) out.push(new TextRun({ text: m[2], bold: true, ...base }));
    else out.push(new TextRun({ text: m[3], font: 'Consolas', shading: { type: ShadingType.CLEAR, fill: 'F1F1F1' }, ...base }));
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(new TextRun({ text: text.slice(last), ...base }));
  if (!out.length) out.push(new TextRun({ text: '', ...base }));
  return out;
}

const cellParagraphs = (text, header) => {
  const paras = [];
  for (const part of String(text).split(/<br\s*\/?>/i)) {
    paras.push(new Paragraph({
      children: runs(part, header ? { bold: true } : {}),
      spacing: { after: 40 },
    }));
  }
  if (!paras.length) paras.push(new Paragraph({ children: [new TextRun('')] }));
  return paras;
};

function mdTable(lines) {
  const rows = lines.map((l) => {
    const inner = l.trim().replace(/^\||\|$/g, '');
    const cells = [];
    let cur = '', esc = false;
    for (const ch of inner) {
      if (esc) { cur += ch; esc = false; continue; }
      if (ch === '\\') { esc = true; continue; }
      if (ch === '|') { cells.push(cur.trim()); cur = ''; continue; }
      cur += ch;
    }
    cells.push(cur.trim());
    return cells;
  }).filter((r) => !r.every((c) => /^:?-{3,}:?$/.test(c) || c === ''));
  if (!rows.length) return null;
  return new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    borders: Object.fromEntries(['top', 'bottom', 'left', 'right', 'insideHorizontal', 'insideVertical']
      .map((k) => [k, { style: BorderStyle.SINGLE, size: 4, color: 'B0B0B0' }])),
    rows: rows.map((r, ri) => new TableRow({
      tableHeader: ri === 0,
      children: r.map((c) => new TableCell({
        shading: ri === 0 ? { type: ShadingType.CLEAR, fill: 'E8EEF7' } : undefined,
        children: cellParagraphs(c, ri === 0),
        margins: { top: 40, bottom: 40, left: 80, right: 80 },
      })),
    })),
  });
}

function mdToDocx(md) {
  const children = [];
  const lines = md.split(/\r?\n/);
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    // table block
    if (line.trim().startsWith('|')) {
      const tbl = [];
      while (i < lines.length && lines[i].trim().startsWith('|')) tbl.push(lines[i++]);
      const t = mdTable(tbl);
      if (t) children.push(t, new Paragraph({ children: [new TextRun('')] }));
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      const lvl = [HeadingLevel.HEADING_1, HeadingLevel.HEADING_2, HeadingLevel.HEADING_3, HeadingLevel.HEADING_4][h[1].length - 1];
      children.push(new Paragraph({ heading: lvl, children: runs(h[2]) }));
      i++; continue;
    }
    if (/^---+\s*$/.test(line.trim())) {
      children.push(new Paragraph({ children: [new TextRun({ text: '─'.repeat(50), color: 'B0B0B0' })], spacing: { before: 120, after: 120 } }));
      i++; continue;
    }
    if (line.trim().startsWith('> ')) {
      children.push(new Paragraph({
        children: runs(line.trim().slice(2), { italics: true, color: '555555' }),
        indent: { left: 360 }, spacing: { after: 80 },
      }));
      i++; continue;
    }
    if (/^\s*-\s+/.test(line)) {
      children.push(new Paragraph({
        children: runs(line.replace(/^\s*-\s+/, '')),
        bullet: { level: Math.min(2, Math.floor((line.match(/^\s*/)[0].length) / 2)) },
        spacing: { after: 40 },
      }));
      i++; continue;
    }
    if (line.trim() === '') { children.push(new Paragraph({ children: [new TextRun('')] })); i++; continue; }
    children.push(new Paragraph({ children: runs(line), spacing: { after: 80 } }));
    i++;
  }
  return new Document({
    styles: { default: { document: { run: { font: 'Calibri', size: 21 } } } },
    sections: [{ children }],
  });
}

let count = 0, words = 0;
const locked = [];
for (const set of SETS) {
  const srcDir = path.join(SRC, set);
  if (!fs.existsSync(srcDir)) continue;
  const outDir = path.join(OUT, set);
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of fs.readdirSync(srcDir).filter((f) => f.endsWith('.md'))) {
    const md = fs.readFileSync(path.join(srcDir, f), 'utf8');
    const doc = mdToDocx(md);
    const buf = await Packer.toBuffer(doc);
    const target = path.join(outDir, f.replace(/\.md$/, '.docx'));
    try {
      fs.writeFileSync(target, buf);
      count++;
    } catch {
      locked.push(`${set}/${f}`);
    }
    words += md.split(/\s+/).length;
  }
}
console.log(`Wrote ${count} .docx files → docs/word/ (${words.toLocaleString()} words preserved)`);
if (locked.length) {
  console.log(`⚠ ${locked.length} file(s) locked (open in Word?) — close them and re-run:`);
  for (const f of locked) console.log(`   ${f}`);
}
