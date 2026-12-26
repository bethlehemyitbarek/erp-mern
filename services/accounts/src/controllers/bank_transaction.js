// Port of bank_transaction.py core: debit/credit normalization, balance
// fields, allocated vs unallocated amounts.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.deposit = flt(doc.deposit);
  doc.withdrawal = flt(doc.withdrawal);
  if (doc.deposit && doc.withdrawal) {
    frappe.throw('Transaction cannot be both a deposit and a withdrawal');
  }
  doc.transaction_type = doc.transaction_type ||
    (doc.deposit ? 'Deposit' : 'Withdrawal');
  doc.unallocated_amount = flt(
    Math.abs(flt(doc.deposit) - flt(doc.withdrawal)));
  doc.allocated_amount = flt(
    (doc.payment_entries || []).reduce((s, p) => s + flt(p.allocated_amount), 0));
  doc.unallocated_amount = flt(doc.unallocated_amount - doc.allocated_amount);
  doc.status = doc.allocated_amount
    ? (doc.unallocated_amount <= 0 ? 'Reconciled' : 'Partially Reconciled')
    : 'Unreconciled';
}

async function onSubmit(doc, frappe) {
  // mark allocated payment entries as cleared
  for (const pe of doc.payment_entries || []) {
    if (pe.payment_document && pe.payment_entry) {
      await frappe.services.setValue(pe.payment_document, pe.payment_entry, {
        clearance_date: doc.date,
      }).catch(() => {});
    }
  }
}

async function onCancel(doc, frappe) {
  for (const pe of doc.payment_entries || []) {
    if (pe.payment_document && pe.payment_entry) {
      await frappe.services.setValue(pe.payment_document, pe.payment_entry, {
        clearance_date: null,
      }).catch(() => {});
    }
  }
  doc.status = 'Unreconciled';
}

export default { validate, onSubmit, onCancel };
