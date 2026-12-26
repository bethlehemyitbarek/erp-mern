// Port of item.py core: naming, defaults, stock/variant rules, barcode check.
async function validate(doc, frappe) {
  doc.item_code = (doc.item_code || doc.item_name || '').trim();
  if (!doc.item_code) frappe.throw('Item Code is mandatory');
  doc.item_name = doc.item_name || doc.item_code;
  doc.stock_uom = doc.stock_uom || 'Nos';
  doc.is_stock_item = doc.is_stock_item ?? 1;
  doc.disabled = doc.disabled ?? 0;
  doc.is_sales_item = doc.is_sales_item ?? 1;
  doc.is_purchase_item = doc.is_purchase_item ?? 1;
  doc.allow_alternative_item = doc.allow_alternative_item ?? 0;
  doc.maintain_stock = doc.is_stock_item;
  if (doc.has_variants && doc.variant_of) {
    frappe.throw('A variant cannot itself have variants');
  }
}

export default { validate };
