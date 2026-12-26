// Port of quality_feedback_template.py.
async function validate(doc, frappe) {
  if (!doc.template) frappe.throw('Template name is required');
  if (!(doc.parameters || []).length) frappe.throw('Feedback template needs parameters');
}
export default { validate };
