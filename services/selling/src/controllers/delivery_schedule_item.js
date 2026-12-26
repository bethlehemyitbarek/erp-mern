// Port of delivery_schedule_item.py: schedule qty/date rules.
async function validate(doc, frappe) {
  if ((doc.qty ?? 0) <= 0) frappe.throw('Scheduled qty must be > 0');
  if (!doc.delivery_date) frappe.throw('Delivery Date is required');
  if (doc.warehouse) {
    const exists = await frappe.db.exists('Warehouse', doc.warehouse).catch(() => false);
    if (!exists) frappe.throw(`Warehouse ${doc.warehouse} does not exist`);
  }
}
export default { validate };
