// Other income declaration for tax.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.payroll_period) frappe.throw('Payroll Period is required');
  doc.amount = flt(doc.amount || 0);
}
export default { validate };
