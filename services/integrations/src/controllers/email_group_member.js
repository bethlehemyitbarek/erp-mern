async function validate(doc, frappe) {
  if (!doc.email || !doc.email_group) frappe.throw('Email + Group required');
}
export default { validate };
