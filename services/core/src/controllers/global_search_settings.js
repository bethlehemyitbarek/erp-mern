async function validate(doc, frappe) {
  for (const d of doc.allowed_in_global_search || []) {
    if (!d.document_type) frappe.throw('Search rows need document_type');
  }
}
export default { validate };
