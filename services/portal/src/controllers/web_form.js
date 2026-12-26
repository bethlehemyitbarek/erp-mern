// Port of web_form.py: doctype + fields + route.
async function validate(doc, frappe) {
  if (!doc.doc_type) frappe.throw('DocType is required');
  if (!doc.title) frappe.throw('Title is required');
  if (!doc.route) {
    doc.route = doc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }
  for (const f of doc.web_form_fields || []) {
    if (!f.fieldname) frappe.throw('Web form field rows need fieldname');
  }
  doc.published = doc.published ?? 0;
  doc.login_required = doc.login_required ?? 1;
}
export default { validate };
