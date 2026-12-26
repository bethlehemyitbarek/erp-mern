// Port of dashboard.py: charts + cards refs.
async function validate(doc, frappe) {
  if (!doc.dashboard_name) frappe.throw('Dashboard Name is required');
}
export default { validate };
