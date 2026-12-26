// Tool doc: bulk mark attendance.
async function validate(doc, frappe) {
  if (!doc.date) frappe.throw('Date is required');
}
export default { validate };
