// Port of staffing_plan.py: headcount plan by designation.
async function validate(doc, frappe) {
  if (!doc.from_date || !doc.to_date) frappe.throw('From/To Date required');
  for (const d of doc.staffing_details || []) {
    if (!d.designation) frappe.throw('Staffing rows need designation');
    if ((d.number_of_positions ?? 0) < 0) frappe.throw('Positions cannot be negative');
  }
}
export default { validate };
