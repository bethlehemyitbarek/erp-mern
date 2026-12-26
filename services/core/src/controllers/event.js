// Port of event.py: date range + recurrence sanity.
async function validate(doc, frappe) {
  if (!doc.starts_on) frappe.throw('Starts On is required');
  if (doc.ends_on && new Date(doc.ends_on) < new Date(doc.starts_on)) {
    frappe.throw('Ends On cannot be before Starts On');
  }
  doc.event_type = doc.event_type || 'Private';
  if (doc.repeat_this_event && !doc.repeat_on) frappe.throw('Repeat On is required');
}
export default { validate };
