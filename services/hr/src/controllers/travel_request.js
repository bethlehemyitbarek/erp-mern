// Port of travel_request.py.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.travel_from || !doc.travel_to) frappe.throw('Travel dates required');
  if (new Date(doc.travel_to) < new Date(doc.travel_from)) frappe.throw('Invalid travel window');
  doc.status = doc.status || 'Draft';
}
export default { validate };
