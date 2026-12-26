// Port of bank_clearance.py core: clears payment entries by setting
// clearance_date from the statement, within date range.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (new Date(doc.to_date) < new Date(doc.from_date)) {
    frappe.throw('To Date cannot be before From Date');
  }
  doc.total_amount = flt(
    (doc.payment_entries || []).reduce((s, p) => s + flt(p.amount), 0));
}

export const methods = {
  'accounts.get_payment_entries': async (frappe, body) => {
    const { from_date, to_date, account } = body;
    const entries = await frappe.services.getList('Payment Entry', {
      filters: {
        posting_date: { $gte: new Date(from_date), $lte: new Date(to_date) },
        docstatus: 1,
        clearance_date: null,
      },
      fields: ['name', 'posting_date', 'paid_amount', 'payment_type', 'party'],
    });
    return { entries };
  },
};

export default { validate, methods };
