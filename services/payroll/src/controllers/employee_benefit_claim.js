// Port of employee_benefit_claim.py.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.earning_component) frappe.throw('Earning Component is required');
  doc.claimed_amount = flt(doc.claimed_amount || 0);
  if (doc.claimed_amount <= 0) frappe.throw('Claimed Amount must be > 0');
  if (doc.claim_date && doc.payroll_date && new Date(doc.claim_date) > new Date(doc.payroll_date)) {
    frappe.throw('Claim Date after Payroll Date');
  }
}
export default { validate };
