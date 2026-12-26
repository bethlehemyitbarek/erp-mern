// Port of training_event.py: schedule + attendees.
async function validate(doc, frappe) {
  if (!doc.event_name) frappe.throw('Event Name is required');
  if (doc.start_time && doc.end_time && new Date(doc.end_time) < new Date(doc.start_time)) {
    frappe.throw('End Time before Start Time');
  }
  doc.event_status = doc.event_status || 'Scheduled';
}
export default { validate };
