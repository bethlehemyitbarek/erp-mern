// Port of payment_reconciliation.py core: reconcile payments (Payment Entry /
// Journal Entry advances) against outstanding invoices; creates a Payment
// Entry for the allocations or marks reconciliation directly.
import { makeGLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!doc.party || !doc.party_type) {
    frappe.throw('Party and Party Type are mandatory');
  }
  // compute difference amounts per allocation row
  for (const row of doc.allocation || []) {
    row.difference_amount = flt(
      flt(row.amount) - flt(row.allocated_amount));
  }
}

async function onSubmit(doc, frappe) {
  // For each allocation row: reduce invoice outstanding via a Payment Entry
  // GL (simplified direct reconcile — real ERPNext builds one PE doc).
  for (const row of doc.allocation || []) {
    if (!row.reference_name || !flt(row.allocated_amount)) continue;
    const invDt = row.reference_doctype;
    const inv = await frappe.services.getDoc(invDt, row.reference_name).catch(() => null);
    if (!inv) continue;
    const amount = flt(row.allocated_amount);
    const newOut = flt(inv.outstanding_amount - amount);
    const status = newOut <= 0 ? 'Paid'
      : newOut >= flt(inv.grand_total) ? 'Unpaid' : 'Partly Paid';
    await frappe.services.setValue(invDt, row.reference_name, {
      outstanding_amount: newOut, status,
    });
  }
}

export const methods = {
  // mirror of PaymentReconciliation.get_unreconciled_entries
  'accounts.get_unreconciled_entries': async (frappe, body) => {
    const { party_type, party, receivable_payable_account } = body;
    const invoices = await frappe.services.getList(
      party_type === 'Customer' ? 'Sales Invoice' : 'Purchase Invoice',
      {
        filters: {
          [party_type === 'Customer' ? 'customer' : 'supplier']: party,
          outstanding_amount: { $gt: 0 },
          docstatus: 1,
        },
        fields: ['name', 'posting_date', 'grand_total', 'outstanding_amount'],
      });
    return { invoices };
  },
};

export default { validate, onSubmit, methods };
