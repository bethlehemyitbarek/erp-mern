// Port of rename_tool.py: bulk merge/rename via doc_names.
async function validate(doc, frappe) {
  if (!doc.select_doctype) frappe.throw('Select DocType is required');
}
async function renameDocuments(doc, frappe) {
  const rows = doc.rows || [];
  let renamed = 0;
  for (const r of rows) {
    // no rename API — update name via service setValue on key field
    const ok = await frappe.services.setValue(doc.select_doctype, r.old_name, 'name', r.new_name)
      .then(() => true).catch(() => false);
    if (ok) renamed++;
  }
  frappe.msgprint(`Renamed ${renamed}/${rows.length}`);
}
export default { validate, methods: { renameDocuments } };
