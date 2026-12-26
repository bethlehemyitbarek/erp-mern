// Port of quality_review.py: reviews goals + action items.
async function validate(doc, frappe) {
  if (!doc.goal) frappe.throw('Goal is required');
  doc.date = doc.date || new Date();
  doc.status = doc.status || 'Open';
}
export default { validate };
