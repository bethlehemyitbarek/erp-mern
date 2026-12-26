async function autoname(doc, frappe) {
  doc.name = doc.short_name || doc.full_name;
}
async function validate(doc, frappe) {
  if (!doc.short_name && !doc.full_name) {
    frappe.throw('Manufacturer name required');
  }
}
export default { autoname, validate };
