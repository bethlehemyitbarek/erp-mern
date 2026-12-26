// Port of gratuity.py: employee + rule → computed amount.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.gratuity_rule) frappe.throw('Gratuity Rule is required');
  if (doc.payable_amount != null && doc.payable_amount < 0) {
    frappe.throw('Payable amount cannot be negative');
  }
  doc.status = doc.docstatus === 0 ? 'Draft' : doc.status;
}
function onSubmit(doc) { doc.status = doc.status === 'Paid' ? 'Paid' : 'Unpaid'; }
export default { validate, onSubmit };
