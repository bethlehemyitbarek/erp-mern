// Port of transaction_deletion_record.py: deletes docs of a doctype.
async function validate(doc, frappe) {
  if (!doc.doctype_name) frappe.throw('DocType Name is required');
}
async function onSubmit(doc, frappe) {
  for (const d of doc.docnames || []) {
    if (d.docname) await frappe.services.delete(doc.doctype_name, d.docname).catch(() => null);
  }
  doc.status = 'Completed';
}
export default { validate, onSubmit };
