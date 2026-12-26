// Bulk assign structures to employees.
async function validate(doc, frappe) {
  if (!doc.salary_structure) frappe.throw('Salary Structure is required');
  if (!(doc.employees || []).length) frappe.throw('Select employees');
}
async function onSubmit(doc, frappe) {
  for (const e of doc.employees) {
    await frappe.db.insert('Salary Structure Assignment', {
      employee: e.employee, salary_structure: doc.salary_structure,
      from_date: doc.from_date || new Date(), base: e.base || doc.base || 0,
      company: doc.company, docstatus: 1,
    }).catch(() => null);
  }
}
export default { validate, onSubmit };
