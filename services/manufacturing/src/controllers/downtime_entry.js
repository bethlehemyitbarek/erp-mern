// Port of downtime_entry.py: time window + operator.
async function validate(doc, frappe) {
  if (!doc.from_time || !doc.to_time) frappe.throw('From/To Time are required');
  if (new Date(doc.to_time) < new Date(doc.from_time)) {
    frappe.throw('To Time cannot be before From Time');
  }
}
export default { validate };
