// Port of list_view_settings.py: per-doctype list view prefs.
async function validate(doc, frappe) {
  if (!doc.doctype) frappe.throw('DocType is required');
  doc.disable_comment_count = doc.disable_comment_count ?? 0;
  doc.disable_assign = doc.disable_assign ?? 0;
}
export default { validate };
