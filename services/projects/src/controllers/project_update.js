// Port of project_update.py.
async function validate(doc, frappe) {
  if (!doc.project) frappe.throw('Project is required');
  if (!doc.date) doc.date = new Date();
  doc.sent = doc.sent ?? 0;
}
async function onSubmit(doc, frappe) {
  doc.sent = 1;
}
export default { validate, onSubmit };
