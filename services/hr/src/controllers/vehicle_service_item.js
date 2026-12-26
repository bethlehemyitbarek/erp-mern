async function validate(doc, frappe) {
  if (!doc.service_item) frappe.throw('Service Item is required');
}
export default { validate };
