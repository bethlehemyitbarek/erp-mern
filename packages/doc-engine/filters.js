// Parses Frappe-style filters into Mongo queries.
// e.g. [["Lead","status","=","Open"],["Lead","creation",">","2024-01-01"]]

const OP_MAP = {
  '=': (v) => v,
  '!=': (v) => ({ $ne: v }),
  '>': (v) => ({ $gt: v }),
  '<': (v) => ({ $lt: v }),
  '>=': (v) => ({ $gte: v }),
  '<=': (v) => ({ $lte: v }),
  like: (v) => ({ $regex: escapeRegex(String(v).replace(/%/g, '')), $options: 'i' }),
  'not like': (v) => ({
    $not: { $regex: escapeRegex(String(v).replace(/%/g, '')), $options: 'i' },
  }),
  in: (v) => ({ $in: asArray(v) }),
  'not in': (v) => ({ $nin: asArray(v) }),
  between: (v) => {
    const [a, b] = asArray(v);
    return { $gte: a, $lte: b };
  },
};

function asArray(v) {
  if (Array.isArray(v)) return v;
  return String(v).split(',').map((s) => s.trim());
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function cast(v) {
  if (v === 'null' || v === null) return null;
  if (typeof v === 'string' && /^\d{4}-\d{2}-\d{2}/.test(v)) {
    const d = new Date(v);
    if (!isNaN(d)) return d;
  }
  return v;
}

export function parseFilters(raw) {
  if (!raw) return {};
  let arr = raw;
  if (typeof raw === 'string') {
    try {
      arr = JSON.parse(raw);
    } catch {
      return {};
    }
  }
  if (!Array.isArray(arr)) return {};
  const query = {};
  for (const f of arr) {
    // [doctype, field, op, value] or [field, op, value]
    const [, field, op, value] = f.length === 4 ? f : [null, ...f];
    if (!field) continue;
    const mongoField = field === 'name' ? '_id' : field;
    const fn = OP_MAP[String(op).toLowerCase()];
    const val = cast(value);
    query[mongoField] = fn ? fn(val) : val;
  }
  return query;
}
