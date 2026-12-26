// Port of dashboard_chart.py: source + aggregate sanity.
async function validate(doc, frappe) {
  if (!doc.chart_name) frappe.throw('Chart Name is required');
  doc.chart_type = doc.chart_type || 'Count';
  if (doc.chart_type === 'Custom' && !doc.source) frappe.throw('Custom charts need a source');
  if (!doc.document_type && !doc.source) frappe.throw('Document Type or Source is required');
}
export default { validate };
