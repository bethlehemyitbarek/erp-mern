// Port of appointment_booking_settings.py: availability windows.
async function validate(doc, frappe) {
  for (const a of doc.availability_of_slots || []) {
    if (!a.day_of_week) frappe.throw('Availability rows need day_of_week');
    if (a.from_time && a.to_time && a.from_time >= a.to_time) {
      frappe.throw(`Invalid time window for ${a.day_of_week}`);
    }
  }
  doc.number_of_agents = doc.number_of_agents ?? 1;
}
export default { validate };
