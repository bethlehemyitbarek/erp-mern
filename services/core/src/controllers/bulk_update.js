// Port of bulk_update.js: applies value to many docs.
async function validate(doc, frappe) {
  if (!doc.document_type) frappe.throw('Document Type is required');
  if (!doc.field) frappe.throw('Field is required');
  if (!doc.doc_names) frappe.throw('Doc Names are required');
}
async function onSubmit(doc, frappe) {
  const names = String(doc.doc_names).split(/[\n,]+/).map((s) => s.trim()).filter(Boolean);
  let updated = 0, failed = 0;
  for (const name of names) {
    const ok = await frappe.services
      .setValue(doc.document_type, name, doc.field, doc.update_value)
      .then(() => true).catch(() => false);
    if (ok) updated++; else failed++;
  }
  doc.status = failed ? `Partial: ${updated} updated, ${failed} failed` : 'Success';
  frappe.msgprint(doc.status);
}
export default { validate, onSubmit };
