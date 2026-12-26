async function validate(doc, frappe) {
  if (!doc.email_id) frappe.throw('Email Id is required');
}
export default { validate };
