// Port of discussion_topic.py.
async function validate(doc, frappe) {
  if (!doc.title) frappe.throw('Title is required');
  doc.reference_doctype = doc.reference_doctype || 'Discussion Topic';
}
export default { validate };
