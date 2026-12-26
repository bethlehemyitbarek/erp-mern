// Port of arrear.py: arrears for a salary period.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  doc.earning_amount = flt(doc.earning_amount || 0);
  doc.deduction_amount = flt(doc.deduction_amount || 0);
}
export default { validate };
