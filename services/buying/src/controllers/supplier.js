// Port of supplier.py core: name from supplier_name, defaults.
async function validate(doc, frappe) {
  if (!doc.supplier_name) frappe.throw('Supplier Name is mandatory');
  doc.supplier_name = doc.supplier_name.trim();
  doc.disabled = doc.disabled ?? 0;
  doc.is_internal_supplier = doc.is_internal_supplier ?? 0;
}

export default { validate };
