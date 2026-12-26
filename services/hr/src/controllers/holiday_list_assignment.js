async function validate(doc, frappe) {
  if (!doc.employee || !doc.holiday_list) frappe.throw('Employee + Holiday List required');
}
export default { validate };
