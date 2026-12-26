// Port of employee_promotion.py.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!(doc.promotion_details || []).length) frappe.throw('Promotion details required');
}
async function onSubmit(doc, frappe) {
  for (const d of doc.promotion_details) {
    if (d.property && d.current !== d.new) {
      await frappe.db.setValue('Employee', doc.employee, d.property, d.new).catch(() => null);
    }
  }
}
export default { validate, onSubmit };
