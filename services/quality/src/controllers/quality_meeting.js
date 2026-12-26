// Port of quality_meeting.py.
async function validate(doc, frappe) {
  if (!doc.agenda) frappe.throw('Agenda is required');
  doc.date = doc.date || new Date();
  doc.status = doc.status || 'Open';
}
export default { validate };
