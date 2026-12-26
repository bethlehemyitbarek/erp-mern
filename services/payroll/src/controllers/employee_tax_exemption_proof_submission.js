// Port of employee_tax_exemption_proof_submission.py.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.payroll_period) frappe.throw('Payroll Period is required');
  let total = 0;
  for (const d of doc.tax_exemption_proofs || []) {
    total += flt(d.amount || 0);
  }
  doc.total_actual_amount = flt(total);
}
export default { validate };
