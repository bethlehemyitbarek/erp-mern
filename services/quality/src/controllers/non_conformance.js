// Port of non_conformance.py.
async function validate(doc, frappe) {
  if (!doc.procedure) frappe.throw('Procedure is required');
  doc.status = doc.status || 'Open';
  doc.date = doc.date || new Date();
}
export default { validate };
