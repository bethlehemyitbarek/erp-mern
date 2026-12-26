// Port of exporter.py: exports doctype rows as CSV via whitelisted method.
async function exportData(doc, frappe) {
  const doctype = doc.reference_doctype || doc.doctype;
  if (!doctype) frappe.throw('reference_doctype is required');
  const rows = await frappe.services.getList(doctype, { limit: 10000 });
  if (!rows.length) return { data: '' };
  const fields = doc.select_columns ? JSON.parse(doc.select_columns) : Object.keys(rows[0]);
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = [fields.map(esc).join(',')]
    .concat(rows.map((r) => fields.map((f) => esc(r[f])).join(','))).join('\n');
  return { data: csv };
}
export default { methods: { exportData } };
