// Port of salary_structure_assignment.py: employee + structure + period.
async function validate(doc, frappe) {
  if (!doc.employee || !doc.salary_structure) frappe.throw('Employee + Salary Structure required');
  if (!doc.from_date) frappe.throw('From Date is required');
  doc.base = doc.base ?? 0;
}
export default { validate };
