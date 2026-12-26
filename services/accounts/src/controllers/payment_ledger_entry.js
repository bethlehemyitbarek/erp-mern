// Port of payment_ledger_entry.py core: amount normalization, delinked flag.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.amount = flt(doc.amount);
  doc.amount_in_account_currency = flt(
    doc.amount_in_account_currency ?? doc.amount);
  doc.delinked = doc.delinked ?? 0;
}

export default { validate };
