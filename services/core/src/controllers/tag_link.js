// Port of tag_link.py: document link + unique tag pair.
async function validate(doc, frappe) {
  if (!doc.document_type || !doc.document_name) {
    frappe.throw('document_type + document_name required');
  }
  if (!doc.tag) frappe.throw('tag is required');
}
export default { validate };
