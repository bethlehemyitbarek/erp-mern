// Port of training_result.py.
async function validate(doc, frappe) {
  if (!doc.training_event) frappe.throw('Training Event is required');
  for (const e of doc.employees || []) {
    if (!e.employee) frappe.throw('Result rows need employee');
  }
}
export default { validate };
