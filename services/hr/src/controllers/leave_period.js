// Port of leave_period.py: date window.
async function validate(doc, frappe) {
  if (!doc.from_date || !doc.to_date) frappe.throw('From/To Date required');
  if (new Date(doc.from_date) > new Date(doc.to_date)) frappe.throw('Invalid period');
  doc.is_active = doc.is_active ?? 1;
}
export default { validate };
