// Tool doc — thin validator.
async function validate(doc, frappe) {
  if (!doc.transaction) frappe.throw('Transaction is required');
}
export default { validate };
