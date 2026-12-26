// Port of subcontracting_bom.py: FG + service item + raw materials.
async function validate(doc, frappe) {
  if (!doc.finished_good) frappe.throw('Finished Good is required');
  if (!doc.service_item) frappe.throw('Service Item is required');
  if ((doc.service_item_qty ?? 0) <= 0) frappe.throw('Service Item Qty must be > 0');
  const items = doc.items || [];
  if (!items.length) frappe.throw('Subcontracting BOM requires raw material items');
  for (const it of items) {
    if (!it.rm_item_code) frappe.throw('Row missing rm_item_code');
    if ((it.qty ?? 0) <= 0) frappe.throw(`Qty must be > 0 for ${it.rm_item_code}`);
  }
  doc.finished_good_bom_qty = doc.finished_good_bom_qty || 1;
}
export default { validate };
