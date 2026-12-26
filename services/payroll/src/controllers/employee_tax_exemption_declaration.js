// Port of employee_tax_exemption_declaration.py.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.payroll_period) frappe.throw('Payroll Period is required');
  let total = 0;
  for (const d of doc.declarations || []) {
    total += flt(d.amount || 0);
    if (d.max_amount != null && d.amount > d.max_amount) {
      frappe.throw(`${d.exemption_sub_category} exceeds max ${d.max_amount}`);
    }
  }
  doc.total_declared_amount = flt(total);
}
export default { validate };
