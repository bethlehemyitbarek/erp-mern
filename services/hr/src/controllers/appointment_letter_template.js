async function validate(doc, frappe) {
  if (!doc.appointment_letter_template) frappe.throw('Template name is required');
}
export default { validate };
