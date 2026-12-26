// Port of email_template.py: subject + response.
async function validate(doc, frappe) {
  if (!doc.name && !doc.subject) frappe.throw('Name required');
  doc.use_html = doc.use_html ?? 0;
  if (!doc.response && !doc.response_html) frappe.throw('Response body required');
}
export default { validate };
