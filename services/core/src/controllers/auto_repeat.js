// Port of auto_repeat.py: schedule window + frequency math.
async function validate(doc, frappe) {
  if (!doc.reference_doctype || !doc.reference_document) {
    frappe.throw('Reference DocType + Document are required');
  }
  doc.frequency = doc.frequency || 'Daily';
  if (!doc.start_date) doc.start_date = new Date();
  if (doc.end_date && new Date(doc.end_date) < new Date(doc.start_date)) {
    frappe.throw('End Date cannot be before Start Date');
  }
  // compute next_schedule_date like get_next_schedule_date
  const d = new Date(doc.start_date);
  const f = doc.frequency;
  if (f === 'Daily') d.setDate(d.getDate() + 1);
  else if (f === 'Weekly') d.setDate(d.getDate() + 7);
  else if (f === 'Monthly') d.setMonth(d.getMonth() + 1);
  else if (f === 'Quarterly') d.setMonth(d.getMonth() + 3);
  else if (f === 'Half-yearly') d.setMonth(d.getMonth() + 6);
  else if (f === 'Yearly') d.setFullYear(d.getFullYear() + 1);
  doc.next_schedule_date = doc.next_schedule_date || d;
  doc.status = doc.status || 'Active';
}
export default { validate };
