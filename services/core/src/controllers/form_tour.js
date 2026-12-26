// Port of form_tour.py.
async function validate(doc, frappe) {
  if (!doc.reference_doctype) frappe.throw('Reference DocType is required');
  if (!(doc.steps || []).length) frappe.throw('Form Tour needs steps');
}
export default { validate };
