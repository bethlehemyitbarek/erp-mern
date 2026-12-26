// Port of number_card.py: function + document_type.
async function validate(doc, frappe) {
  if (!doc.label) frappe.throw('Label is required');
  doc.function = doc.function || 'Count';
  if (doc.function !== 'Count' && !doc.aggregate_function_based_on) {
    frappe.throw('aggregate_function_based_on is required for non-Count functions');
  }
  if (!doc.document_type) frappe.throw('Document Type is required');
}
export default { validate };
