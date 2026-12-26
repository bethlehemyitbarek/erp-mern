// Port of stock_settings.py core: single settings — defaults.
async function validate(doc, frappe) {
  doc.valuation_method = doc.valuation_method || 'FIFO';
  doc.allow_negative_stock = doc.allow_negative_stock ?? 0;
  doc.auto_insert_item_price = doc.auto_insert_item_price ?? 1;
  doc.batch_naming_series = doc.batch_naming_series || 'BATCH-.#####';
  doc.default_warehouse = doc.default_warehouse;
}
export default { validate };
