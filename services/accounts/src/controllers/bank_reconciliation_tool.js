// Port of bank_reconciliation_tool.py core: exposes unreconciled bank
// transactions + matching vouchers for the reconciliation UI.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.bank_statement_to_date = doc.bank_statement_to_date || new Date();
}

export const methods = {
  'accounts.get_bank_transactions': async (frappe, body) => {
    const { bank_account, from_date, to_date } = body;
    const filters = { bank_account, docstatus: 1 };
    if (from_date || to_date) {
      filters.date = {};
      if (from_date) filters.date.$gte = new Date(from_date);
      if (to_date) filters.date.$lte = new Date(to_date);
    }
    const txns = await frappe.db.getList('Bank Transaction', {
      filters,
      fields: ['name', 'date', 'deposit', 'withdrawal', 'description', 'reference_number', 'status', 'unallocated_amount'],
      orderBy: 'date desc',
    }).catch(() => []);
    return { transactions: txns };
  },
  'accounts.get_linked_payments': async (frappe, body) => {
    const { bank_transaction, party_type, party } = body;
    const txn = await frappe.services.getDoc('Bank Transaction', bank_transaction).catch(() => null);
    if (!txn) return { payments: [] };
    const amount = flt(txn.deposit) || flt(txn.withdrawal);
    const filters = {
      payment_type: txn.deposit ? 'Receive' : 'Pay',
      docstatus: 1,
      clearance_date: null,
      paid_amount: { $gte: flt(amount * 0.9), $lte: flt(amount * 1.1) },
    };
    if (party) filters.party = party;
    const payments = await frappe.services.getList('Payment Entry', {
      filters,
      fields: ['name', 'posting_date', 'paid_amount', 'payment_type', 'party', 'mode_of_payment'],
    }).catch(() => []);
    return { payments };
  },
};

export default { validate, methods };
