// Port of contract_template.py.
async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is required');
  if (!doc.contract_terms) frappe.throw('Contract Terms required');
}
export default { validate };
