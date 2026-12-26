// Port of payment_request.py core: gateway/payment channel details,
// amount math, status lifecycle, link to invoice/order.
import { makeGLEntries, cancelGLEntries, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  doc.payment_request_type = doc.payment_request_type || 'Inward';
  doc.status = doc.status || 'Draft';
  const ref = doc.reference_doctype && doc.reference_name
    ? await frappe.services.getDoc(doc.reference_doctype, doc.reference_name).catch(() => null)
    : null;
  if (ref) {
    doc.party = doc.party || ref.customer || ref.supplier;
    doc.currency = doc.currency || ref.currency;
    doc.grand_total = doc.grand_total ?? flt(ref.grand_total);
    doc.company = doc.company || ref.company;
  }
  doc.grand_total = flt(doc.grand_total);
  if (doc.grand_total <= 0) frappe.throw('Amount must be positive');
}

async function onSubmit(doc, frappe) {
  doc.status = 'Requested';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export const methods = {
  'accounts.make_payment_entry': async (frappe, body) => {
    const { payment_request } = body;
    const pr = await frappe.services.getDoc('Payment Request', payment_request).catch(() => null);
    if (!pr) frappe.throw('Payment Request not found');
    const ref = await frappe.services.getDoc(pr.reference_doctype, pr.reference_name).catch(() => null);
    const pe = await frappe.services.insert('Payment Entry', {
      payment_type: pr.payment_request_type === 'Inward' ? 'Receive' : 'Pay',
      party_type: pr.party_type || (pr.payment_request_type === 'Inward' ? 'Customer' : 'Supplier'),
      party: pr.party,
      company: pr.company,
      paid_amount: pr.grand_total,
      received_amount: pr.grand_total,
      references: ref ? [{
        reference_doctype: pr.reference_doctype,
        reference_name: pr.reference_name,
        allocated_amount: Math.min(pr.grand_total, ref.outstanding_amount ?? pr.grand_total),
      }] : [],
    });
    await frappe.db.setValue('Payment Request', pr.name, { status: 'Payment Entry Created' });
    return pe;
  },
};

export default { validate, onSubmit, onCancel, methods };
