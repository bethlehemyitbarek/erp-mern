// Port of uom.py: name = uom_name, must be enabled on create.
function autoname(doc) { doc.name = doc.uom_name; }
async function validate(doc, frappe) {
  if (!doc.uom_name) frappe.throw('UOM Name is required');
  doc.enabled = doc.enabled ?? 1;
}
export default { autoname, validate };
