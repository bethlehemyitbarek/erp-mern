// Port of warehouse_type.py core.
async function autoname(doc, frappe) {
  doc.name = doc.name || doc.warehouse_type;
}
async function validate(doc, frappe) {
  if (!doc.name && !doc.warehouse_type) frappe.throw('Warehouse Type required');
}
export default { autoname, validate };
