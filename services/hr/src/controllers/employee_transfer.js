// Port of employee_transfer.py.
async function validate(doc, frappe) {
  if (!doc.employee) frappe.throw('Employee is required');
  if (!doc.transfer_date) frappe.throw('Transfer Date is required');
}
async function onSubmit(doc, frappe) {
  for (const d of doc.transfer_details || []) {
    if (d.property && d.new != null) {
      await frappe.db.setValue('Employee', doc.employee, d.property, d.new).catch(() => null);
    }
  }
}
export default { validate, onSubmit };
