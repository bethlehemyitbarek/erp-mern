// Port: scheduled event registry.
async function validate(doc, frappe) {
  if (!doc.scheduled_against) frappe.throw('scheduled_against is required');
}
export default { validate };
