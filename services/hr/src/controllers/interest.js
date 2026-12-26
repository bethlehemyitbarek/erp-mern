async function validate(doc, frappe) {
  if (doc.interest_rate != null && doc.interest_rate < 0) frappe.throw('Rate cannot be negative');
}
export default { validate };
