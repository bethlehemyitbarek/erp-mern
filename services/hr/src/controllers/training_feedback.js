async function validate(doc, frappe) {
  if (!doc.employee || !doc.event_name) frappe.throw('Employee + Event required');
}
export default { validate };
