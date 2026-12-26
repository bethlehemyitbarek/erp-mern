// Port of sales_order.py core: totals, delivery status, reserved stock.
import { calculateTaxesAndTotals, getPartyDetails, flt } from '@erp/erp-lib';

async function validate(doc, frappe) {
  if (doc.customer && !doc.customer_name) {
    const d = await getPartyDetails(frappe, {
      partyType: 'Customer', party: doc.customer, company: doc.company });
    doc.customer_name = d.customer_name;
    doc.currency = doc.currency || d.currency;
  }
  if (!(doc.items || []).length) frappe.throw('Sales Order requires items');
  doc.transaction_date = doc.transaction_date || new Date();
  doc.conversion_rate = flt(doc.conversion_rate || 1);
  calculateTaxesAndTotals(doc);
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
  for (const item of doc.items || []) {
    item.delivered_qty = item.delivered_qty ?? 0;
    item.billed_qty = item.billed_qty ?? 0;
    item.returned_qty = item.returned_qty ?? 0;
  }
}

async function onSubmit(doc, frappe) {
  doc.status = 'To Deliver and Bill';
  doc.per_delivered = doc.per_delivered ?? 0;
  doc.per_billed = doc.per_billed ?? 0;
}

async function onCancel(doc, frappe) {
  doc.status = 'Cancelled';
}

export default { validate, onSubmit, onCancel };
