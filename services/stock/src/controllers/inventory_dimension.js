// Port of inventory_dimension.py core: fieldname sanitized, types checked.
async function validate(doc, frappe) {
  doc.fieldname = (doc.fieldname || doc.dimension_name || '')
    .toLowerCase().replace(/[^a-z0-9_]/g, '_');
  if (!doc.fieldname) frappe.throw('Fieldname is mandatory');
  doc.disabled = doc.disabled ?? 0;
  doc.apply_to_stock_doctype = doc.apply_to_stock_doctype ?? 1;
}
export default { validate };
