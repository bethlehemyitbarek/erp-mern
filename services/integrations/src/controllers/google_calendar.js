// Port of google_calendar.py: account + sync settings.
async function validate(doc, frappe) {
  if (!doc.user) frappe.throw('User is required');
  if (!doc.google_calendar_id) frappe.throw('Google Calendar Id is required');
  doc.pull_from_google_calendar = doc.pull_from_google_calendar ?? 1;
  doc.push_to_google_calendar = doc.push_to_google_calendar ?? 1;
}
export default { validate };
