// Port of document_follow.py: user follows doc.
async function validate(doc, frappe) {
  if (!doc.ref_doctype || !doc.ref_docname) frappe.throw('ref_doctype + ref_docname required');
  doc.following = doc.following ?? 1;
}
export default { validate };
