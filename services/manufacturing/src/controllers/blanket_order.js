// Port of blanket_order.py: items, validity, ordering rules.
import { flt } from '@erp/erp-lib';
async function validate(doc, frappe) {
  if (!doc.blanket_order_type) frappe.throw('Blanket Order Type is required');
  if (!doc.from_date || !doc.to_date) frappe.throw('From/To Date required');
  if (new Date(doc.to_date) < new Date(doc.from_date)) {
    frappe.throw('To Date cannot be before From Date');
  }
  const items = doc.items || [];
  if (!items.length) frappe.throw('Blanket Order requires items');
  for (const it of items) {
    if (!it.item_code) frappe.throw('Row missing item_code');
    it.ordered_qty = flt(it.ordered_qty ?? 0);
  }
}
export default { validate };
