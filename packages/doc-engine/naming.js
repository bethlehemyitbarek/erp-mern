// Frappe autoname port: naming_series, field:, hash, autoincrement, format:, prompt.
import mongoose from 'mongoose';

const counterSchema = new mongoose.Schema({
  _id: String, // series prefix, e.g. "SINV-.YYYY.-"
  current: { type: Number, default: 0 },
});

export function getCounterModel(connection) {
  return (
    connection.models.SeriesCounter ||
    connection.model('SeriesCounter', counterSchema, 'tabSeriesCounter')
  );
}

const YEAR_TOKENS = {
  '.YYYY.': (d) => String(d.getFullYear()),
  '.YY.': (d) => String(d.getFullYear()).slice(-2),
  '.MM.': (d) => String(d.getMonth() + 1).padStart(2, '0'),
  '.DD.': (d) => String(d.getDate()).padStart(2, '0'),
  '.FY.': (d) => {
    const fy = d.getMonth() + 1 >= 4 ? d.getFullYear() : d.getFullYear() - 1;
    return `${fy}-${String(fy + 1).slice(-2)}`;
  },
};

function expandDateTokens(pattern, date = new Date()) {
  let out = pattern;
  for (const [tok, fn] of Object.entries(YEAR_TOKENS)) {
    out = out.split(tok).join(fn(date));
  }
  return out;
}

/**
 * Compute a document name from a DocType's `autoname` rule.
 * `doc` is a plain object of field values; `counter` for series increments.
 */
export async function makeName(doctypeMeta, doc, connection) {
  const rule = doctypeMeta.autoname || 'hash';
  const Counter = getCounterModel(connection);

  if (rule === 'hash') return randomHash(10);

  if (rule === 'autoincrement') {
    const c = await Counter.findByIdAndUpdate(
      `autoincrement:${doctypeMeta.name}`,
      { $inc: { current: 1 } },
      { upsert: true, new: true }
    );
    return String(c.current);
  }

  if (rule.startsWith('field:')) {
    const fname = rule.slice(6);
    if (doc[fname]) return String(doc[fname]);
    return randomHash(10);
  }

  if (rule.startsWith('format:')) {
    // format:{field}-{#####} style patterns
    return renderFormat(rule.slice(7), doc, Counter, doctypeMeta);
  }

  if (rule === 'prompt') return doc.name || randomHash(10);

  // naming_series: "SINV-.YYYY.-" or "naming_series:"
  const seriesField = (doctypeMeta.fields || []).find(
    (f) => f.fieldname === 'naming_series'
  );
  let pattern =
    doc.naming_series ||
    (seriesField?.options || '').split('\n').filter(Boolean)[0] ||
    rule.replace('naming_series:', '') ||
    `${abbr(doctypeMeta.name)}-.#####`;

  pattern = expandDateTokens(pattern.trim());
  // If the pattern has ##### it is a counter series
  const hashMatch = pattern.match(/#+/);
  if (hashMatch) {
    const prefix = pattern.slice(0, hashMatch.index);
    const suffix = pattern.slice(hashMatch.index + hashMatch[0].length);
    const key = `${prefix}${suffix}`;
    const c = await Counter.findByIdAndUpdate(
      key,
      { $inc: { current: 1 } },
      { upsert: true, new: true }
    );
    return (
      prefix + String(c.current).padStart(hashMatch[0].length, '0') + suffix
    );
  }
  // Prefix series like "LEAD-" → LEAD-00001
  const c = await Counter.findByIdAndUpdate(
    pattern,
    { $inc: { current: 1 } },
    { upsert: true, new: true }
  );
  return pattern + String(c.current).padStart(5, '0');
}

async function renderFormat(fmt, doc, Counter, doctypeMeta) {
  let out = expandDateTokens(fmt);
  const counterMatch = out.match(/#+/);
  for (const m of out.matchAll(/\{([^}]+)\}/g)) {
    out = out.replace(m[0], doc[m[1]] ?? '');
  }
  if (counterMatch) {
    const prefix = out.slice(0, counterMatch.index);
    const c = await Counter.findByIdAndUpdate(
      `fmt:${doctypeMeta.name}:${out.replace(/#+/g, '')}`,
      { $inc: { current: 1 } },
      { upsert: true, new: true }
    );
    out = out.replace(
      /#+/,
      String(c.current).padStart(counterMatch[0].length, '0')
    );
  }
  return out;
}

function abbr(doctype) {
  return doctype
    .split(/\s+/)
    .map((w) => w[0])
    .join('')
    .toUpperCase();
}

export function randomHash(len = 10) {
  return Math.random().toString(36).slice(2, 2 + len);
}
