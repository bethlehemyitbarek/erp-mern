// Port of address_template.py: template required.
async function validate(doc, frappe) {
  if (!doc.country) frappe.throw('Country is required');
  if (!doc.template) frappe.throw('Template is required');
  doc.is_default = doc.is_default ?? 0;
}
export default { validate };
