// Port of product_bundle.py: parent item rules, no recursion, items required.
async function validate(doc, frappe) {
  if (!doc.new_item_code) frappe.throw('Parent Item is required');
  const items = doc.items || [];
  if (!items.length) frappe.throw('Product Bundle requires at least one item');
  for (const it of items) {
    if (!it.item_code) frappe.throw('Product Bundle row missing item_code');
    if (it.item_code === doc.new_item_code) {
      frappe.throw('Product Bundle cannot contain itself');
    }
    if ((it.qty ?? 0) <= 0) frappe.throw(`Qty must be > 0 for ${it.item_code}`);
  }
}
export default { validate };
