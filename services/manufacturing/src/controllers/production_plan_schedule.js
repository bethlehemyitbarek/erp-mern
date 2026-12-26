async function validate(doc, frappe) {
  if (!doc.schedule_date) frappe.throw('Schedule Date is required');
}
export default { validate };
