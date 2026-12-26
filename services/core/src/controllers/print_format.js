// Port of print_format.py: doc_type + format rules.
function autoname(doc) { doc.name = doc.name || undefined; }
async function validate(doc, frappe) {
  if (!doc.doc_type) frappe.throw('DocType is required');
  doc.print_format_type = doc.print_format_type || 'Jinja';
  if (doc.custom_format && !doc.html) frappe.msgprint('Custom format without HTML');
  doc.disabled = doc.disabled ?? 0;
}
export default { autoname, validate };
