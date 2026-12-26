// Port of property_setter.py: target doctype/property, unique.
async function validate(doc, frappe) {
  if (!doc.doctype_or_field) frappe.throw('doctype_or_field is required');
  if (!doc.doc_type) frappe.throw('doc_type is required');
  if (!doc.property) frappe.throw('property is required');
}
function autoname(doc) {
  doc.name = [doc.doc_type, doc.field_name, doc.property].filter(Boolean).join('-');
}
export default { autoname, validate };
