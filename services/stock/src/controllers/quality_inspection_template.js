// Port of quality_inspection_template.py core.
async function autoname(doc, frappe) {
  doc.name = doc.quality_inspection_template_name || doc.name;
}
async function validate(doc, frappe) {
  if (!(doc.item_quality_inspection_parameter || []).length &&
      !(doc.quality_inspection_parameter || []).length) {
    frappe.throw('Template needs at least one parameter');
  }
}
export default { autoname, validate };
