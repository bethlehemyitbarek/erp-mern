// Import Supplier Invoice tool — thin controller.
async function validate(doc, frappe) {
  if (!doc.company) frappe.throw('Company is required');
}
export default { validate };
