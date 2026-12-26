async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!(doc.bonus_amount > 0)) frappe.throw('Bonus Amount must be > 0');
}
export default { validate };
