// Port of account_closing_balance.py core: debit/credit normalization.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.debit = flt(doc.debit);
  doc.credit = flt(doc.credit);
  if (doc.debit && doc.credit) {
    frappe.throw('Closing Balance cannot have both Debit and Credit');
  }
  doc.closing_amount = flt(doc.debit - doc.credit);
}

export default { validate };
