// Port of web_template.py: fields + type.
async function validate(doc, frappe) {
  if (!doc.name && !doc.title) frappe.throw('Name required');
  doc.type = doc.type || 'Section';
  for (const f of doc.fields || []) {
    if (!f.fieldname || !f.fieldtype) frappe.throw('Template fields need fieldname + fieldtype');
  }
}
export default { validate };
