// Port of version.py: stores doc snapshots — light validation.
async function validate(doc, frappe) {
  if (!doc.ref_doctype || !doc.docname) frappe.throw('ref_doctype + docname are required');
}
export default { validate };
