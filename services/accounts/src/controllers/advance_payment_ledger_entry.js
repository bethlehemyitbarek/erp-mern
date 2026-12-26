// Port of advance_payment_ledger_entry.py core.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.amount = flt(doc.amount);
  doc.event = doc.event || 'Submit';
  doc.delinked = doc.delinked ?? 0;
}

export default { validate };
