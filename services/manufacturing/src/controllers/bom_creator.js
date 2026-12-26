// Port of bom_creator.py: nested BOM tree builder.
async function validate(doc, frappe) {
  if (!doc.item_code) frappe.throw('Item Code is required');
  doc.qty = doc.qty ?? 1;
  for (const it of doc.items || []) {
    if (!it.item_code) frappe.throw('BOM Creator rows need item_code');
    if ((it.qty ?? 0) <= 0) frappe.throw(`Qty must be > 0 for ${it.item_code}`);
  }
}
export default { validate };
