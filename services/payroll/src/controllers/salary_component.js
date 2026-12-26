// Port of salary_component.py: type + account mapping.
function autoname(doc) { doc.name = doc.salary_component; }
async function validate(doc, frappe) {
  if (!doc.salary_component) frappe.throw('Salary Component name is required');
  doc.type = doc.type || 'Earning';
  if (!['Earning','Deduction'].includes(doc.type)) frappe.throw('Type must be Earning or Deduction');
  doc.is_tax_applicable = doc.is_tax_applicable ?? 1;
  doc.depends_on_payment_days = doc.depends_on_payment_days ?? 1;
}
export default { autoname, validate };
