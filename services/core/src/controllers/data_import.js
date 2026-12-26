// Port of data_import.py: CSV import — parse, insert rows, log failures.
async function validate(doc, frappe) {
  if (!doc.reference_doctype) frappe.throw('Reference DocType is required');
  doc.import_type = doc.import_type || 'Insert New Records';
}
async function onSubmit(doc, frappe) {
  doc.status = 'Pending';
}
// whitelisted start_import like frappe's
async function startImport(doc, frappe) {
  if (!doc.import_file) frappe.throw('Import File is required');
  const file = await frappe.db.getDoc('File', doc.import_file).catch(() => null);
  if (!file?.content) frappe.throw('Import file has no content');
  const rows = parseCsv(file.content);
  if (rows.length < 2) frappe.throw('File has no data rows');
  const headers = rows[0];
  let success = 0, failed = 0;
  for (const row of rows.slice(1)) {
    const values = {};
    headers.forEach((h, i) => { values[h.trim()] = row[i]; });
    const ok = await frappe.services.insert(doc.reference_doctype, values)
      .then(() => true).catch(() => false);
    if (ok) success++; else failed++;
  }
  doc.status = failed ? `Partial: ${success}/${success + failed}` : 'Success';
  frappe.msgprint(`Imported ${success} record(s), ${failed} failed`);
}
function parseCsv(text) {
  const rows = [];
  let cur = [''], inQ = false, field = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (inQ) {
      if (c === '"' && text[i + 1] === '"') { cur[field] += '"'; i++; }
      else if (c === '"') inQ = false;
      else cur[field] += c;
    } else if (c === '"') inQ = true;
    else if (c === ',') { cur.push(''); field++; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      if (cur.some((v) => v !== '')) rows.push(cur);
      cur = ['']; field = 0;
    } else cur[field] += c;
  }
  if (cur.some((v) => v !== '')) rows.push(cur);
  return rows;
}
export default { validate, onSubmit, methods: { startImport } };
