async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!(doc.incentive_amount > 0)) frappe.throw('Incentive Amount must be > 0');
}
export default { validate };
