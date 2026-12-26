// Port of supplier_scorecard_period.py: date range + score sanity.
async function validate(doc, frappe) {
  if (!doc.period_name) frappe.throw('Period Name is required');
  if (!doc.start_date || !doc.end_date) frappe.throw('Start and End Date are required');
  if (new Date(doc.start_date) > new Date(doc.end_date)) {
    frappe.throw('Start Date cannot be after End Date');
  }
  if (doc.total_score != null && (doc.total_score < 0 || doc.total_score > 100)) {
    frappe.throw('Total Score must be between 0 and 100');
  }
}
export default { validate };
