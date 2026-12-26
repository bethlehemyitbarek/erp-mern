// Common code list.
async function validate(doc, frappe) {
  if (!doc.code) frappe.throw('Code is required');
  if (!doc.code_name) frappe.throw('Code Name is required');
}
export default { validate };
