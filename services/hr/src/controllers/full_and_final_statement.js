// Port of full_and_final_statement.py: payable/receivable rollup.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  let payable = 0, receivable = 0;
  for (const p of doc.payables || []) payable += p.amount || 0;
  for (const r of doc.receivables || []) receivable += r.amount || 0;
  doc.total_payable_amount = flt(payable);
  doc.total_receivable_amount = flt(receivable);
  doc.difference = flt(payable - receivable);
}
export default { validate };
