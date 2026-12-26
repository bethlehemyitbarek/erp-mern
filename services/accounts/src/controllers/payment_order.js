// Port of payment_order.py core: bulk payment summary, totals.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.posting_date = doc.posting_date || new Date();
  doc.total_amount = flt(
    (doc.references || []).reduce((s, r) => s + flt(r.amount), 0));
  doc.status = doc.status || 'Draft';
}

async function onSubmit(doc, frappe) {
  doc.status = 'Approved';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
