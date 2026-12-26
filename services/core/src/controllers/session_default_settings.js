async function validate(doc, frappe) {
  for (const s of doc.session_defaults || []) {
    if (!s.ref_doctype) frappe.throw('Session default rows need ref_doctype');
  }
}
export default { validate };
