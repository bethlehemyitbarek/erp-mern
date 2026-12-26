// Port of workstation.py: name, costs, working hours sanity.
function autoname(doc) { doc.name = doc.workstation_name; }
async function validate(doc, frappe) {
  if (!doc.workstation_name) frappe.throw('Workstation Name is required');
  doc.hour_rate = doc.hour_rate ?? 0;
  for (const h of doc.working_hours || []) {
    if (h.start_time && h.end_time && h.start_time >= h.end_time) {
      frappe.throw(`Invalid working hours row ${h.idx || ''}`);
    }
  }
}
export default { autoname, validate };
