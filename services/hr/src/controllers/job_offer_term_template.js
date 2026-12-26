async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is required');
  for (const t of doc.offer_terms || []) {
    if (!t.offer_term) frappe.throw('Rows need offer_term');
  }
}
export default { validate };
