// Port of employee_advance.py: advance + repayment tracking.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  doc.advance_amount = flt(doc.advance_amount || 0);
  if (doc.advance_amount <= 0) frappe.throw('Advance Amount must be > 0');
  doc.paid_amount = flt(doc.paid_amount || 0);
  doc.claimed_amount = flt(doc.claimed_amount || 0);
  doc.return_amount = flt(doc.return_amount || 0);
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}
function onSubmit(doc) { doc.status = doc.paid_amount >= doc.advance_amount ? 'Paid' : 'Unpaid'; }
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
