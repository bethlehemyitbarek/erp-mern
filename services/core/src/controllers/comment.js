// Port of comment.py: content + reference rules.
async function validate(doc, frappe) {
  doc.comment_type = doc.comment_type || 'Comment';
  if (['Comment', 'Like', 'Assignment', 'Attachment'].includes(doc.comment_type)) {
    if (!doc.reference_doctype || !doc.reference_name) {
      frappe.throw('Reference DocType + Name are required');
    }
  }
  if (doc.comment_type === 'Comment' && !doc.content) frappe.throw('Comment content is required');
}
export default { validate };
