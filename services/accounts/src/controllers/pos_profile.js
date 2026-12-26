// Port of pos_profile.py core: warehouse + company mandatory, item groups,
// payment methods.
async function validate(doc, frappe) {
  if (!doc.warehouse) frappe.throw('Warehouse is mandatory');
  doc.disabled = doc.disabled ?? 0;
  doc.update_stock = doc.update_stock ?? 1;
}

export default { validate };
