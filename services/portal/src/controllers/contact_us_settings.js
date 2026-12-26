// Contact Us page single doc.
async function validate(doc, frappe) {
  doc.query_options = doc.query_options || 'Sales\nSupport\nFeedback';
}
export default { validate };
