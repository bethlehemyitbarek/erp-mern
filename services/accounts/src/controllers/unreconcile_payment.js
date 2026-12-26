// Port of unreconcile_payment.py: strips allocation between a voucher and
// its referenced invoices, restores outstanding amounts.
import { flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (!(doc.allocations || []).length) {
    frappe.throw('Nothing to unreconcile — no allocations listed');
  }
}

async function onSubmit(doc, frappe) {
  for (const alloc of doc.allocations || []) {
    if (!alloc.reference_doctype || !alloc.reference_name) continue;
    const inv = await frappe.services
      .getDoc(alloc.reference_doctype, alloc.reference_name).catch(() => null);
    if (!inv) continue;
    const restored = flt(flt(inv.outstanding_amount) + flt(alloc.allocated_amount));
    const status = restored >= flt(inv.grand_total) ? 'Unpaid' : 'Partly Paid';
    await frappe.services.setValue(alloc.reference_doctype, alloc.reference_name, {
      outstanding_amount: restored, status,
    });
  }
}

export default { validate, onSubmit };
