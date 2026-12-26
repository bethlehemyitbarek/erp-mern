// Port of expense_claim.py: expense rows, totals, GL on submit.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  const exps = doc.expenses || [];
  if (!exps.length) frappe.throw('Expense Claim requires expense rows');
  let total = 0, sanctioned = 0;
  for (const e of exps) {
    e.amount = flt(e.amount || 0);
    e.sanctioned_amount = flt(e.sanctioned_amount ?? e.amount);
    total += e.amount; sanctioned += e.sanctioned_amount;
  }
  doc.total_claimed_amount = flt(total);
  doc.total_sanctioned_amount = flt(sanctioned);
  doc.posting_date = doc.posting_date || new Date();
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}
async function onSubmit(doc, frappe) {
  doc.status = 'Unpaid';
  // Book payable to employee
  const company = await frappe.services.getDoc('Company', doc.company).catch(() => null);
  const payable = doc.payable_account || company?.default_payable_account;
  if (payable && doc.total_sanctioned_amount > 0) {
    await frappe.insert('GL Entry', {
      posting_date: doc.posting_date, account: doc.expense_account || company?.default_expense_account,
      debit: doc.total_sanctioned_amount, credit: 0, party_type: 'Employee', party: doc.employee,
      voucher_type: 'Expense Claim', voucher_no: doc.name, company: doc.company, docstatus: 1,
    }).catch(() => null);
    await frappe.insert('GL Entry', {
      posting_date: doc.posting_date, account: payable,
      debit: 0, credit: doc.total_sanctioned_amount, party_type: 'Employee', party: doc.employee,
      voucher_type: 'Expense Claim', voucher_no: doc.name, company: doc.company, docstatus: 1,
    }).catch(() => null);
  }
}
function onCancel(doc) { doc.status = 'Cancelled'; }
export default { validate, onSubmit, onCancel };
