// Port of supplier_scorecard_variable.py: variable + path sanity.
async function validate(doc, frappe) {
  if (!doc.variable_name) frappe.throw('Variable Name is required');
  if (!doc.param_name) frappe.throw('Param Name is required');
  if (!doc.path) frappe.throw('Path is required');
}
export default { validate };
