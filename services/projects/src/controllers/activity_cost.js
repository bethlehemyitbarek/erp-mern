// Port of activity_cost.py: employee + activity + rate.
async function validate(doc, frappe) {
  if (!doc.employee || !doc.activity_type) frappe.throw('Employee + Activity Type required');
  if ((doc.costing_rate ?? 0) < 0 || (doc.billing_rate ?? 0) < 0) {
    frappe.throw('Rates cannot be negative');
  }
}
export default { validate };
