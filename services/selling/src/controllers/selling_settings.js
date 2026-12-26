// Port of selling_settings.py: single-doc defaults + sanity checks.
async function validate(doc, frappe) {
  doc.selling_price_list = doc.selling_price_list || 'Standard Selling';
  doc.so_required = doc.so_required || 'No';
  doc.dn_required = doc.dn_required || 'No';
  if (doc.default_reserve_stock_duration != null && doc.default_reserve_stock_duration < 0) {
    frappe.throw('Reserve stock duration cannot be negative');
  }
  if (doc.allow_multiple_items && doc.allow_item_to_be_added_multiple_times_in_a_transaction) {
    frappe.throw('Duplicate item settings conflict');
  }
}
export default { validate };
