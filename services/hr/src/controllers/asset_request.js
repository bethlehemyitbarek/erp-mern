async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.asset_type) frappe.throw('Asset Type is required');
}
export default { validate };
