// Maps Frappe DocField types to Mongoose schema types.
// Frappe stores Check as 0/1 and Currency/Float/Percent as floats — we keep
// those conventions so ported business logic behaves identically.
import mongoose from 'mongoose';

const STRING_TYPES = new Set([
  'Data', 'Small Text', 'Text', 'Long Text', 'Markdown Editor',
  'Text Editor', 'HTML Editor', 'HTML', 'Code', 'Read Only',
  'Password', 'Barcode', 'Color', 'Signature', 'Phone',
  'Attach', 'Attach Image', 'Icon', 'Link', 'Dynamic Link',
  'Autocomplete', 'Time',
]);

const NUMBER_TYPES = new Set([
  'Int', 'Check', 'Float', 'Currency', 'Percent', 'Rating',
]);

const DATE_TYPES = new Set(['Datetime']);
const DATE_ONLY = new Set(['Date']);
const MIXED_TYPES = new Set(['JSON', 'Geolocation']);
const CHILD_TYPES = new Set(['Table', 'Table MultiSelect']);

// Layout/non-persisted fieldtypes Frappe renders but never stores.
const LAYOUT_TYPES = new Set([
  'Column Break', 'Section Break', 'Tab Break', 'Fold', 'Heading',
  'Button', 'HTML',
]);

export function isLayoutField(fieldtype) {
  return LAYOUT_TYPES.has(fieldtype);
}

export function isChildTable(fieldtype) {
  return CHILD_TYPES.has(fieldtype);
}

export function mapField(field) {
  const t = field.fieldtype;
  if (STRING_TYPES.has(t)) return { type: String };
  if (NUMBER_TYPES.has(t)) {
    if (t === 'Int' || t === 'Check') return { type: Number, default: 0 };
    return { type: Number };
  }
  if (DATE_TYPES.has(t)) return { type: Date };
  if (DATE_ONLY.has(t)) return { type: Date };
  if (t === 'Select') {
    const opts = (field.options || '')
      .split('\n')
      .map((o) => o.trim())
      .filter(Boolean);
    return { type: String, enum: opts.length ? [null, '', ...opts] : undefined };
  }
  if (t === 'Duration') return { type: Number };
  if (MIXED_TYPES.has(t)) return { type: mongoose.Schema.Types.Mixed };
  // Unknown fieldtypes are stored as strings so nothing is silently dropped.
  return { type: String };
}
