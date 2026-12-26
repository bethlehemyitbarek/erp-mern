// Port of cashier_closing.py core: sums payments captured in the shift,
// computes expected vs counted.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.date = doc.date || new Date();
  doc.user = doc.user || frappe.user;
  const payments = await frappe.db.getList('Payment Entry', {
    filters: {
      posting_date: doc.date,
      owner: doc.user,
      docstatus: 1,
    },
    fields: ['name', 'paid_amount', 'mode_of_payment'],
  }).catch(() => []);
  doc.payments = payments.map((p) => ({
    payment_entry: p.name, amount: p.paid_amount, mode_of_payment: p.mode_of_payment,
  }));
  doc.expected_amount = flt(payments.reduce((s, p) => s + flt(p.paid_amount), 0));
  doc.outstanding_amount = flt(doc.expected_amount - flt(doc.counted_amount || 0));
}

export default { validate };
