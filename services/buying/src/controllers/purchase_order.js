// Port of purchase_order.py core: totals, receive/bill status.
import { calculateTaxesAndTotals, getPartyDetails, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (doc.supplier && !doc.supplier_name) {
    const d = await getPartyDetails(frappe, {
      partyType: 'Supplier', party: doc.supplier, company: doc.company });
    doc.supplier_name = d.supplier_name;
  }
  if (!(doc.items || []).length) frappe.throw('Purchase Order requires items');
  doc.transaction_date = doc.transaction_date || new Date();
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  calculateTaxesAndTotals(doc);
  for (const item of doc.items || []) {
    item.received_qty = item.received_qty ?? 0;
    item.billed_qty = item.billed_qty ?? 0;
    item.returned_qty = item.returned_qty ?? 0;
  }
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}

async function onSubmit(doc, frappe) {
  doc.status = 'To Receive and Bill';
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
