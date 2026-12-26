// Port of additional_salary.py: one-off component for a payroll period.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee || !doc.salary_component) frappe.throw('Employee + Component required');
  if (!doc.payroll_date) frappe.throw('Payroll Date is required');
  doc.amount = flt(doc.amount || 0);
  if (doc.amount === 0) frappe.throw('Amount cannot be zero');
}
export default { validate };
