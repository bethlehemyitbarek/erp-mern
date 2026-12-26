// Port of deleted_document.py: keeps deleted doc JSON for restore.
async function validate(doc, frappe) {
  if (!doc.deleted_doctype || !doc.deleted_name) {
    frappe.throw('deleted_doctype + deleted_name are required');
  }
}
async function restore(doc, frappe) {
  if (!doc.data) frappe.throw('No data to restore');
  const values = JSON.parse(doc.data);
  delete values.name;
  return frappe.services.insert(doc.deleted_doctype, values);
}
export default { validate, methods: { restore } };
