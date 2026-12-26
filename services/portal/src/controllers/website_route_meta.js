// Route metadata mapping.
async function validate(doc, frappe) {
  if (!doc.name && !doc.route) frappe.throw('Route required');
  doc.name = doc.name || doc.route;
}
export default { validate };
