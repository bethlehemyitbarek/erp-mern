async function validate(doc, frappe) {
  if (!doc.email_id || !doc.first_name) frappe.throw('Candidate name + email required');
  doc.status = doc.status || 'Pending';
}
export default { validate };
